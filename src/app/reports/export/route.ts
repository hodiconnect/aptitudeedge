import { getCurrentUser, isAdmin, logActivity } from "@/lib/auth";
import { mentorBatchIds } from "@/lib/mentor";
import { buildReport, parseFilters, REPORT_TYPES, type ReportType } from "@/lib/reports";
import { toPdf, toXlsx } from "@/lib/export";
import { getSettings } from "@/lib/settings";

export async function GET(req: Request) {
  const user = await getCurrentUser();
  if (!user || user.mustChangePassword || !(isAdmin(user.role) || user.role === "MENTOR")) return new Response("Not allowed", { status: 403 });
  const sp = new URL(req.url).searchParams;
  const type = sp.get("type") as ReportType;
  if (!(type in REPORT_TYPES)) return new Response("Unknown report", { status: 400 });
  const scope = user.role === "MENTOR" ? await mentorBatchIds(user.id) : undefined;
  const report = await buildReport(type, parseFilters(sp), scope);
  const s = await getSettings();
  const inst = `${s.appName} – ${s.institutionName}`;
  const name = `${type}-report-${new Date().toISOString().slice(0, 10)}`;
  await logActivity(user.id, "report.exported", { type, format: sp.get("format") });
  if (sp.get("format") === "pdf") {
    return new Response(new Uint8Array(await toPdf(report, inst)), { headers: { "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="${name}.pdf"` } });
  }
  return new Response(new Uint8Array(await toXlsx(report, inst)), {
    headers: { "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "Content-Disposition": `attachment; filename="${name}.xlsx"` },
  });
}
