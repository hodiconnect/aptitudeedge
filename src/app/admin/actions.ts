"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import ExcelJS from "exceljs";
import { z } from "zod";
import { db } from "@/lib/db";
import { hashPassword, logActivity } from "@/lib/auth";
import { requireAdmin, requireSuper, tempPassword } from "@/lib/guards";
import type { Role } from "@/generated/prisma/enums";

export type ActionState = { error?: string; ok?: string; credentials?: { name: string; email: string; password: string }[]; skipped?: string[] } | undefined;

const str = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const optStr = (fd: FormData, k: string) => str(fd, k) || null;
const optInt = (fd: FormData, k: string) => (str(fd, k) ? Number.parseInt(str(fd, k), 10) : null);
const optDate = (fd: FormData, k: string) => (str(fd, k) ? new Date(str(fd, k)) : null);

const emailSchema = z.string().trim().toLowerCase().email();

// ---------------- Students ----------------

async function batchHasRoom(batchId: string, adding = 1) {
  const b = await db.batch.findUnique({ where: { id: batchId }, include: { _count: { select: { students: true } } } });
  if (!b) return "Batch not found.";
  if (b.archived) return "Batch is archived.";
  if (b._count.students + adding > b.maxStrength) return `Batch "${b.name}" is full (max ${b.maxStrength}).`;
  return null;
}

export async function createStudentAction(_: ActionState, fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const email = emailSchema.safeParse(str(fd, "email"));
  const name = str(fd, "name");
  if (!name || !email.success) return { error: "Enter a name and a valid email." };
  if (await db.user.findUnique({ where: { email: email.data } })) return { error: "A user with this email already exists." };
  const registerNo = optStr(fd, "registerNo");
  if (registerNo && (await db.user.findUnique({ where: { registerNo } }))) return { error: "Register number already in use." };
  const batchId = optStr(fd, "batchId");
  if (batchId) {
    const err = await batchHasRoom(batchId);
    if (err) return { error: err };
  }
  const pw = tempPassword();
  await db.user.create({
    data: {
      name, email: email.data, role: "STUDENT", registerNo,
      department: optStr(fd, "department"), semester: optInt(fd, "semester"), phone: optStr(fd, "phone"),
      batchId, passwordHash: await hashPassword(pw), mustChangePassword: true,
    },
  });
  await logActivity(admin.id, "student.created", { email: email.data });
  revalidatePath("/admin/students");
  return { ok: `Student added.`, credentials: [{ name, email: email.data, password: pw }] };
}

type ImportRow = { name: string; email: string; registerNo?: string; department?: string; semester?: number; phone?: string; batch?: string };

async function parseUpload(file: File): Promise<Record<string, string>[]> {
  const buf = Buffer.from(await file.arrayBuffer());
  const rows: string[][] = [];
  if (file.name.toLowerCase().endsWith(".xlsx")) {
    const wb = new ExcelJS.Workbook();
    await wb.xlsx.load(buf as unknown as ArrayBuffer);
    const ws = wb.worksheets[0];
    ws?.eachRow((row) => {
      const vals = (row.values as unknown[]).slice(1).map((v) => {
        if (v && typeof v === "object" && "text" in (v as object)) return String((v as { text: string }).text);
        return v == null ? "" : String(v);
      });
      rows.push(vals);
    });
  } else {
    for (const line of buf.toString("utf8").replace(/^﻿/, "").split(/\r?\n/)) {
      if (!line.trim()) continue;
      const cells: string[] = [];
      let cur = "", q = false;
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (q) {
          if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
          else if (ch === '"') q = false;
          else cur += ch;
        } else if (ch === '"') q = true;
        else if (ch === ",") { cells.push(cur); cur = ""; }
        else cur += ch;
      }
      cells.push(cur);
      rows.push(cells);
    }
  }
  if (rows.length < 2) return [];
  const head = rows[0].map((h) => h.trim().toLowerCase().replace(/[^a-z]/g, ""));
  return rows.slice(1).map((r) => Object.fromEntries(head.map((h, i) => [h, (r[i] ?? "").trim()])));
}

export async function importStudentsAction(_: ActionState, fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const file = fd.get("file");
  if (!(file instanceof File) || file.size === 0) return { error: "Choose a .csv or .xlsx file." };
  if (file.size > 2_000_000) return { error: "File is larger than 2 MB." };
  const defaultBatch = optStr(fd, "batchId");
  let raw: Record<string, string>[];
  try {
    raw = await parseUpload(file);
  } catch {
    return { error: "Could not read the file. Use the template columns." };
  }
  if (!raw.length) return { error: "The file has no data rows." };
  if (raw.length > 2000) return { error: "Import at most 2,000 students at a time." };

  const batches = await db.batch.findMany({ where: { archived: false }, include: { _count: { select: { students: true } } } });
  const byName = new Map(batches.map((b) => [b.name.toLowerCase(), b]));
  const room = new Map(batches.map((b) => [b.id, b.maxStrength - b._count.students]));
  const credentials: NonNullable<ActionState>["credentials"] = [];
  const skipped: string[] = [];

  for (const [i, r] of raw.entries()) {
    const line = i + 2;
    const row: ImportRow = {
      name: r.name || r.studentname || r.fullname || "",
      email: (r.email || r.emailid || "").toLowerCase(),
      registerNo: r.registerno || r.regno || r.registernumber || r.rollno || undefined,
      department: r.department || r.dept || undefined,
      semester: r.semester || r.sem ? Number.parseInt(r.semester || r.sem, 10) : undefined,
      phone: r.phone || r.mobile || undefined,
      batch: r.batch || undefined,
    };
    if (!row.name || !emailSchema.safeParse(row.email).success) { skipped.push(`Row ${line}: missing name or invalid email`); continue; }
    if (await db.user.findUnique({ where: { email: row.email } })) { skipped.push(`Row ${line}: ${row.email} already exists`); continue; }
    if (row.registerNo && (await db.user.findUnique({ where: { registerNo: row.registerNo } }))) { skipped.push(`Row ${line}: register no. ${row.registerNo} already exists`); continue; }
    let batchId: string | null = defaultBatch;
    if (row.batch) {
      const b = byName.get(row.batch.toLowerCase());
      if (!b) { skipped.push(`Row ${line}: batch "${row.batch}" not found`); continue; }
      batchId = b.id;
    }
    if (batchId) {
      const left = room.get(batchId) ?? 0;
      if (left <= 0) { skipped.push(`Row ${line}: batch is full`); continue; }
      room.set(batchId, left - 1);
    }
    const pw = tempPassword();
    await db.user.create({
      data: {
        name: row.name, email: row.email, role: "STUDENT", registerNo: row.registerNo ?? null,
        department: row.department ?? null, semester: Number.isFinite(row.semester) ? row.semester! : null, phone: row.phone ?? null,
        batchId, passwordHash: await hashPassword(pw), mustChangePassword: true,
      },
    });
    credentials.push({ name: row.name, email: row.email, password: pw });
  }
  await logActivity(admin.id, "student.imported", { created: credentials.length, skipped: skipped.length });
  revalidatePath("/admin/students");
  return { ok: `Imported ${credentials.length} student(s). ${skipped.length} row(s) skipped.`, credentials, skipped };
}

export async function updateStudentAction(_: ActionState, fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const id = str(fd, "id");
  const s = await db.user.findUnique({ where: { id } });
  if (!s || s.role !== "STUDENT") return { error: "Student not found." };
  const email = emailSchema.safeParse(str(fd, "email"));
  if (!email.success || !str(fd, "name")) return { error: "Enter a name and a valid email." };
  const batchId = optStr(fd, "batchId");
  let groupId = optStr(fd, "groupId");
  if (batchId && batchId !== s.batchId) {
    const err = await batchHasRoom(batchId);
    if (err) return { error: err };
  }
  if (groupId) {
    const g = await db.group.findUnique({ where: { id: groupId }, include: { _count: { select: { students: true } } } });
    if (!g || g.batchId !== batchId) groupId = null;
    else if (groupId !== s.groupId && g._count.students >= g.maxSize) return { error: `Group "${g.name}" is full.` };
  }
  try {
    await db.user.update({
      where: { id },
      data: {
        name: str(fd, "name"), email: email.data, registerNo: optStr(fd, "registerNo"), department: optStr(fd, "department"),
        semester: optInt(fd, "semester"), phone: optStr(fd, "phone"), batchId, groupId: batchId ? groupId : null,
      },
    });
  } catch {
    return { error: "Email or register number is already used by another account." };
  }
  if (batchId !== s.batchId) await logActivity(admin.id, "student.transferred", { studentId: id, from: s.batchId, to: batchId });
  await logActivity(admin.id, "student.updated", { studentId: id });
  revalidatePath(`/admin/students/${id}`);
  return { ok: "Saved." };
}

// ---------------- Any user: activate / reset ----------------

async function canManage(actorRole: Role, target: { role: Role }) {
  if (actorRole === "SUPER_ADMIN") return true;
  return target.role === "STUDENT" || target.role === "MENTOR";
}

export async function toggleActiveAction(fd: FormData) {
  const admin = await requireAdmin();
  const u = await db.user.findUnique({ where: { id: str(fd, "id") } });
  if (!u || u.id === admin.id || !(await canManage(admin.role, u))) return;
  await db.user.update({ where: { id: u.id }, data: { isActive: !u.isActive } });
  if (u.isActive) await db.session.deleteMany({ where: { userId: u.id } });
  await logActivity(admin.id, u.isActive ? "user.deactivated" : "user.activated", { userId: u.id });
  revalidatePath("/admin", "layout");
}

export async function resetPasswordAction(_: ActionState, fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const u = await db.user.findUnique({ where: { id: str(fd, "id") } });
  if (!u || !(await canManage(admin.role, u))) return { error: "Not allowed." };
  const pw = tempPassword();
  await db.user.update({ where: { id: u.id }, data: { passwordHash: await hashPassword(pw), mustChangePassword: true, failedLogins: 0, lockedUntil: null } });
  await db.session.deleteMany({ where: { userId: u.id } });
  await logActivity(admin.id, "user.password_reset", { userId: u.id });
  return { ok: "Temporary password created. Share it privately; the user must change it at next sign-in.", credentials: [{ name: u.name, email: u.email, password: pw }] };
}

// ---------------- Staff ----------------

export async function createStaffAction(_: ActionState, fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const role = str(fd, "role") as Role;
  const allowed: Role[] = admin.role === "SUPER_ADMIN" ? ["MENTOR", "PLACEMENT_ADMIN", "SUPER_ADMIN"] : ["MENTOR"];
  if (!allowed.includes(role)) return { error: "You cannot create this role." };
  const email = emailSchema.safeParse(str(fd, "email"));
  const name = str(fd, "name");
  if (!name || !email.success) return { error: "Enter a name and a valid email." };
  if (await db.user.findUnique({ where: { email: email.data } })) return { error: "A user with this email already exists." };
  const pw = tempPassword();
  await db.user.create({
    data: { name, email: email.data, role, department: optStr(fd, "department"), phone: optStr(fd, "phone"), passwordHash: await hashPassword(pw), mustChangePassword: true },
  });
  await logActivity(admin.id, "staff.created", { email: email.data, role });
  revalidatePath("/admin/users");
  return { ok: "Account created.", credentials: [{ name, email: email.data, password: pw }] };
}

export async function changeRoleAction(fd: FormData) {
  const admin = await requireSuper();
  const id = str(fd, "id");
  const role = str(fd, "role") as Role;
  if (id === admin.id || !["MENTOR", "PLACEMENT_ADMIN", "SUPER_ADMIN"].includes(role)) return;
  const u = await db.user.findUnique({ where: { id } });
  if (!u || u.role === "STUDENT") return;
  await db.user.update({ where: { id }, data: { role } });
  await db.session.deleteMany({ where: { userId: id } });
  await logActivity(admin.id, "staff.role_changed", { userId: id, from: u.role, to: role });
  revalidatePath("/admin/users");
}

// ---------------- Batches & groups ----------------

export async function saveBatchAction(_: ActionState, fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const id = optStr(fd, "id");
  const name = str(fd, "name");
  if (!name) return { error: "Batch name is required." };
  const data = {
    name,
    academicYearId: optStr(fd, "academicYearId"),
    department: optStr(fd, "department"),
    semester: optInt(fd, "semester"),
    maxStrength: optInt(fd, "maxStrength") ?? 60,
    startDate: optDate(fd, "startDate"),
    endDate: optDate(fd, "endDate"),
  };
  if (data.startDate && data.endDate && data.endDate < data.startDate) return { error: "End date is before start date." };
  if (id) {
    await db.batch.update({ where: { id }, data });
    await logActivity(admin.id, "batch.updated", { batchId: id });
    revalidatePath(`/admin/batches/${id}`);
    return { ok: "Saved." };
  }
  const b = await db.batch.create({ data });
  await logActivity(admin.id, "batch.created", { batchId: b.id });
  redirect(`/admin/batches/${b.id}`);
}

export async function archiveBatchAction(fd: FormData) {
  const admin = await requireAdmin();
  const b = await db.batch.findUnique({ where: { id: str(fd, "id") } });
  if (!b) return;
  await db.batch.update({ where: { id: b.id }, data: { archived: !b.archived } });
  await logActivity(admin.id, b.archived ? "batch.restored" : "batch.archived", { batchId: b.id });
  revalidatePath(`/admin/batches/${b.id}`);
}

export async function setBatchMentorsAction(fd: FormData) {
  const admin = await requireAdmin();
  const batchId = str(fd, "batchId");
  const ids = fd.getAll("mentorIds").map(String);
  const valid = await db.user.findMany({ where: { id: { in: ids }, role: "MENTOR" }, select: { id: true } });
  await db.$transaction([
    db.batchMentor.deleteMany({ where: { batchId } }),
    db.batchMentor.createMany({ data: valid.map((m) => ({ batchId, mentorId: m.id })) }),
  ]);
  await logActivity(admin.id, "batch.mentors_set", { batchId, mentors: valid.length });
  revalidatePath(`/admin/batches/${batchId}`);
}

export async function assignProgrammeAction(fd: FormData) {
  const admin = await requireAdmin();
  const batchId = str(fd, "batchId"), programmeId = str(fd, "programmeId");
  if (!programmeId) return;
  const deadline = optDate(fd, "deadline");
  await db.batchProgramme.upsert({
    where: { batchId_programmeId: { batchId, programmeId } },
    create: { batchId, programmeId, deadline },
    update: { deadline },
  });
  await logActivity(admin.id, "batch.programme_assigned", { batchId, programmeId });
  revalidatePath(`/admin/batches/${batchId}`);
}

export async function unassignProgrammeAction(fd: FormData) {
  const admin = await requireAdmin();
  const batchId = str(fd, "batchId"), programmeId = str(fd, "programmeId");
  await db.batchProgramme.deleteMany({ where: { batchId, programmeId } });
  await logActivity(admin.id, "batch.programme_removed", { batchId, programmeId });
  revalidatePath(`/admin/batches/${batchId}`);
}

export async function saveGroupAction(_: ActionState, fd: FormData): Promise<ActionState> {
  const admin = await requireAdmin();
  const batchId = str(fd, "batchId");
  const id = optStr(fd, "id");
  const name = str(fd, "name");
  if (!name) return { error: "Group name is required." };
  const mentorId = optStr(fd, "mentorId");
  if (mentorId && !(await db.user.findFirst({ where: { id: mentorId, role: "MENTOR" } }))) return { error: "Invalid mentor." };
  const data = { name, maxSize: optInt(fd, "maxSize") ?? 20, mentorId };
  if (id) await db.group.update({ where: { id }, data });
  else await db.group.create({ data: { ...data, batchId } });
  // A group mentor must also be able to see the batch.
  if (mentorId) await db.batchMentor.upsert({ where: { batchId_mentorId: { batchId, mentorId } }, create: { batchId, mentorId }, update: {} });
  await logActivity(admin.id, id ? "group.updated" : "group.created", { batchId, name });
  revalidatePath(`/admin/batches/${batchId}`);
  return { ok: "Group saved." };
}

export async function deleteGroupAction(fd: FormData) {
  const admin = await requireAdmin();
  const g = await db.group.findUnique({ where: { id: str(fd, "id") } });
  if (!g) return;
  await db.group.delete({ where: { id: g.id } });
  await logActivity(admin.id, "group.deleted", { groupId: g.id });
  revalidatePath(`/admin/batches/${g.batchId}`);
}

export async function setStudentGroupAction(fd: FormData) {
  const admin = await requireAdmin();
  const studentId = str(fd, "studentId");
  const groupId = optStr(fd, "groupId");
  const s = await db.user.findUnique({ where: { id: studentId } });
  if (!s || s.role !== "STUDENT" || !s.batchId) return;
  if (groupId) {
    const g = await db.group.findUnique({ where: { id: groupId }, include: { _count: { select: { students: true } } } });
    if (!g || g.batchId !== s.batchId || g._count.students >= g.maxSize) return;
  }
  await db.user.update({ where: { id: studentId }, data: { groupId } });
  await logActivity(admin.id, "student.group_set", { studentId, groupId });
  revalidatePath(`/admin/batches/${s.batchId}`);
}

// ---------------- Super Admin settings ----------------

export async function saveAssessmentRulesAction(_: ActionState, fd: FormData): Promise<ActionState> {
  const admin = await requireSuper();
  const num = (k: string, lo: number, hi: number) => {
    const v = Number.parseInt(str(fd, k), 10);
    if (!Number.isFinite(v) || v < lo || v > hi) throw new Error(k);
    return v;
  };
  try {
    for (const level of ["EASY", "INTERMEDIATE", "HARD"] as const) {
      await db.assessmentConfig.update({
        where: { level },
        data: {
          passMark: num(`${level}.passMark`, 1, 100),
          questionCount: num(`${level}.questionCount`, 1, 200),
          durationMinutes: num(`${level}.durationMinutes`, 1, 300),
          maxAttempts: num(`${level}.maxAttempts`, 0, 100),
        },
      });
    }
  } catch {
    return { error: "Check the values: pass mark 1–100, questions 1–200, minutes 1–300, attempts 0–100 (0 = unlimited)." };
  }
  const qualifyingLevel = str(fd, "qualifyingLevel") === "HARD" ? "HARD" : "INTERMEDIATE";
  await db.appSettings.update({ where: { id: 1 }, data: { qualifyingLevel, requireAllSections: fd.get("requireAllSections") === "on" } });
  await logActivity(admin.id, "settings.assessment_rules_changed");
  revalidatePath("/", "layout");
  return { ok: "Assessment rules saved." };
}

export async function saveBrandingAction(_: ActionState, fd: FormData): Promise<ActionState> {
  const admin = await requireSuper();
  const color = (k: string) => (/^#[0-9a-fA-F]{6}$/.test(str(fd, k)) ? str(fd, k) : undefined);
  const img = async (k: string): Promise<string | undefined | null> => {
    if (fd.get(`${k}Remove`) === "on") return null;
    const f = fd.get(k);
    if (!(f instanceof File) || f.size === 0) return undefined;
    if (f.size > 500_000) throw new Error("Image must be under 500 KB.");
    if (!["image/png", "image/jpeg", "image/svg+xml", "image/webp"].includes(f.type)) throw new Error("Use PNG, JPG, SVG or WebP.");
    if (f.type === "image/svg+xml") {
      const t = await f.text();
      if (/<script|on\w+=|javascript:/i.test(t)) throw new Error("SVG contains scripts.");
    }
    return `data:${f.type};base64,${Buffer.from(await f.arrayBuffer()).toString("base64")}`;
  };
  try {
    const logoUrl = await img("logo");
    const signatureImageUrl = await img("signature");
    await db.appSettings.update({
      where: { id: 1 },
      data: {
        appName: str(fd, "appName") || "AptitudeEdge",
        subtitle: str(fd, "subtitle"),
        tagline: str(fd, "tagline"),
        institutionName: str(fd, "institutionName"),
        institutionAddress: str(fd, "institutionAddress"),
        contactEmail: str(fd, "contactEmail"),
        footerText: str(fd, "footerText"),
        loginWelcome: str(fd, "loginWelcome"),
        signatoryName: str(fd, "signatoryName"),
        signatoryTitle: str(fd, "signatoryTitle"),
        primaryColor: color("primaryColor"),
        secondaryColor: color("secondaryColor"),
        ...(logoUrl !== undefined ? { logoUrl } : {}),
        ...(signatureImageUrl !== undefined ? { signatureImageUrl } : {}),
      },
    });
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Could not save." };
  }
  await logActivity(admin.id, "settings.branding_changed");
  revalidatePath("/", "layout");
  return { ok: "Branding saved." };
}
