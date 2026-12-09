"use server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import {
  login, destroySession, getCurrentUser, hashPassword, verifyPassword, passwordProblem,
  logActivity, ROLE_HOME, newToken, sha256, createSession,
} from "@/lib/auth";
import { sendMail } from "@/lib/mail";

export type FormState = { error?: string; ok?: string } | undefined;

export async function loginAction(_: FormState, fd: FormData): Promise<FormState> {
  const email = String(fd.get("email") ?? "");
  const password = String(fd.get("password") ?? "");
  if (!email || !password) return { error: "Enter your email and password." };
  const r = await login(email, password);
  if (!r.ok) return { error: r.error };
  redirect(r.mustChangePassword ? "/change-password" : ROLE_HOME[r.role]);
}

export async function logoutAction() {
  const u = await getCurrentUser();
  await destroySession();
  if (u) await logActivity(u.id, "logout");
  redirect("/login");
}

export async function changePasswordAction(_: FormState, fd: FormData): Promise<FormState> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  const current = String(fd.get("current") ?? "");
  const next = String(fd.get("next") ?? "");
  const confirm = String(fd.get("confirm") ?? "");
  const full = await db.user.findUniqueOrThrow({ where: { id: user.id } });
  if (!(await verifyPassword(current, full.passwordHash))) return { error: "Current password is incorrect." };
  if (next !== confirm) return { error: "New passwords do not match." };
  const problem = passwordProblem(next);
  if (problem) return { error: problem };
  if (await verifyPassword(next, full.passwordHash)) return { error: "Choose a password different from the current one." };
  await db.user.update({ where: { id: user.id }, data: { passwordHash: await hashPassword(next), mustChangePassword: false } });
  // Sign out every other session, keep this browser signed in with a fresh session.
  await db.session.deleteMany({ where: { userId: user.id } });
  await createSession(user.id);
  await logActivity(user.id, "password.changed");
  redirect(ROLE_HOME[user.role]);
}

export async function forgotPasswordAction(_: FormState, fd: FormData): Promise<FormState> {
  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  const done = { ok: "If an active account exists for that email, a reset link has been sent. It is valid for 30 minutes." };
  if (!email) return { error: "Enter your email." };
  const user = await db.user.findUnique({ where: { email } });
  if (!user || !user.isActive) return done;
  const token = newToken();
  await db.passwordResetToken.create({
    data: { id: sha256(token), userId: user.id, expiresAt: new Date(Date.now() + 30 * 60_000) },
  });
  const url = `${process.env.APP_URL ?? ""}/reset-password/${token}`;
  await sendMail(user.email, "Reset your AptitudeEdge password", `Hello ${user.name},\n\nUse this link within 30 minutes to set a new password:\n${url}\n\nIf you did not request this, ignore this email.`);
  await logActivity(user.id, "password.reset_requested");
  return done;
}

export async function resetPasswordAction(_: FormState, fd: FormData): Promise<FormState> {
  const token = String(fd.get("token") ?? "");
  const next = String(fd.get("next") ?? "");
  if (next !== String(fd.get("confirm") ?? "")) return { error: "Passwords do not match." };
  const problem = passwordProblem(next);
  if (problem) return { error: problem };
  const rec = await db.passwordResetToken.findUnique({ where: { id: sha256(token) } });
  if (!rec || rec.usedAt || rec.expiresAt < new Date()) return { error: "This reset link is invalid or has expired." };
  await db.$transaction([
    db.passwordResetToken.update({ where: { id: rec.id }, data: { usedAt: new Date() } }),
    db.user.update({ where: { id: rec.userId }, data: { passwordHash: await hashPassword(next), mustChangePassword: false, failedLogins: 0, lockedUntil: null } }),
    db.session.deleteMany({ where: { userId: rec.userId } }),
  ]);
  await logActivity(rec.userId, "password.reset_completed");
  redirect("/login?reset=1");
}
