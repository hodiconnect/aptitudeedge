import "server-only";
import nodemailer from "nodemailer";

/** Sends mail when SMTP_URL is configured. Returns false when mail is not set up. */
export async function sendMail(to: string, subject: string, text: string) {
  if (!process.env.SMTP_URL) {
    if (process.env.NODE_ENV !== "production") console.log(`[mail disabled] To: ${to}\nSubject: ${subject}\n${text}`);
    return false;
  }
  const t = nodemailer.createTransport(process.env.SMTP_URL);
  await t.sendMail({ from: process.env.MAIL_FROM || process.env.SMTP_URL, to, subject, text });
  return true;
}
