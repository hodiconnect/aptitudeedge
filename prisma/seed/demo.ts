/**
 * Optional demo data for local testing / training sessions. NOT for production.
 * Creates one batch with the default programme, one mentor and three students.
 * Passwords are random and printed once; all must be changed at first sign-in.
 */
import "dotenv/config";
import bcrypt from "bcryptjs";
import { randomBytes } from "node:crypto";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../src/generated/prisma/client";
import { PROGRAMME_NAME } from "./structure";

if (process.env.NODE_ENV === "production") throw new Error("Demo seed is disabled in production.");
const db = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }) });
const pw = () => randomBytes(6).toString("base64url") + "7";

async function main() {
  const programme = await db.programme.findFirstOrThrow({ where: { name: PROGRAMME_NAME } });
  const year = await db.academicYear.findFirst({ where: { isCurrent: true } });
  let batch = await db.batch.findFirst({ where: { name: "Demo Batch – CSE 2027" } });
  if (!batch) {
    batch = await db.batch.create({
      data: { name: "Demo Batch – CSE 2027", department: "CSE", semester: 7, maxStrength: 60, academicYearId: year?.id, startDate: new Date() },
    });
    await db.batchProgramme.create({ data: { batchId: batch.id, programmeId: programme.id } });
  }
  const out: string[] = [];
  const mk = async (email: string, name: string, role: "MENTOR" | "STUDENT", extra: object = {}) => {
    if (await db.user.findUnique({ where: { email } })) return null;
    const p = pw();
    const u = await db.user.create({ data: { email, name, role, passwordHash: await bcrypt.hash(p, 12), mustChangePassword: true, ...extra } });
    out.push(`${role.padEnd(8)} ${email.padEnd(28)} ${p}`);
    return u;
  };
  const mentor = await mk("mentor.demo@example.com", "Demo Mentor", "MENTOR", { department: "CSE" });
  if (mentor) await db.batchMentor.create({ data: { batchId: batch.id, mentorId: mentor.id } });
  for (const [i, n] of ["Arjun Menon", "Fathima Rahim", "Gokul Krishnan"].entries()) {
    await mk(`student${i + 1}.demo@example.com`, n, "STUDENT", { batchId: batch.id, department: "CSE", semester: 7, registerNo: `DEMO27CS00${i + 1}` });
  }
  console.log(out.length ? "Demo accounts (change password at first sign-in):\n" + out.join("\n") : "Demo data already present.");
}
main().finally(() => db.$disconnect());
