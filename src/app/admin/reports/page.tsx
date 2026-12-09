import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/guards";
import { buildReport, parseFilters, REPORT_TYPES, type ReportType } from "@/lib/reports";
import { PageHeader } from "@/components/ui";

export const metadata = { title: "Reports" };

export default async function ReportsPage({ searchParams }: PageProps<"/admin/reports">) {
  await requireAdmin();
  const sp = await searchParams;
  const type = (typeof sp.type === "string" && sp.type in REPORT_TYPES ? sp.type : "students") as ReportType;
  const f = parseFilters(sp);
  const [batches, depts, companies, report] = await Promise.all([
    db.batch.findMany({ orderBy: { name: "asc" } }),
    db.user.findMany({ where: { role: "STUDENT", department: { not: null } }, distinct: ["department"], select: { department: true } }),
    db.company.findMany({ orderBy: { name: "asc" } }),
    buildReport(type, f),
  ]);
  const raw = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : "");
  const qs = new URLSearchParams(Object.fromEntries(["type", "from", "to", "batch", "department", "semester", "company"].map((k) => [k, k === "type" ? type : raw(k)]).filter(([, v]) => v)));
  const PREVIEW = 200;

  return (
    <>
      <PageHeader title="Reports" subtitle="Preview below, then download as Excel or PDF."
        actions={<>
          <a className="btn-primary" href={`/reports/export?${qs}&format=xlsx`}>Download Excel</a>
          <a className="btn-secondary" href={`/reports/export?${qs}&format=pdf`}>Download PDF</a>
        </>} />
      <form className="card mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2"><label className="label">Report</label>
          <select name="type" defaultValue={type} className="input">{Object.entries(REPORT_TYPES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></div>
        <div><label className="label">From</label><input type="date" name="from" defaultValue={raw("from")} className="input" /></div>
        <div><label className="label">To</label><input type="date" name="to" defaultValue={raw("to")} className="input" /></div>
        <div><label className="label">Batch</label><select name="batch" defaultValue={raw("batch")} className="input"><option value="">All batches</option>{batches.map((b) => <option key={b.id} value={b.id}>{b.name}{b.archived ? " (archived)" : ""}</option>)}</select></div>
        <div><label className="label">Department</label><select name="department" defaultValue={raw("department")} className="input"><option value="">All</option>{depts.map((d) => <option key={d.department}>{d.department}</option>)}</select></div>
        <div><label className="label">Semester</label><select name="semester" defaultValue={raw("semester")} className="input"><option value="">All</option>{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>S{n}</option>)}</select></div>
        <div><label className="label">Company (company report)</label><select name="company" defaultValue={raw("company")} className="input"><option value="">All</option>{companies.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
        <div className="sm:col-span-2 lg:col-span-4"><button className="btn-secondary">Apply filters</button>
          <span className="ml-3 text-xs text-slate-500">Date filters apply to assessment attempts and certificate issue dates.</span></div>
      </form>
      <div className="card overflow-x-auto p-0">
        <div className="border-b border-slate-200 p-4"><h2 className="h2">{report.title}</h2><p className="text-xs text-slate-500">{report.subtitle} · {report.rows.length} row(s)</p></div>
        <table className="table">
          <thead><tr>{report.columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>
            {report.rows.slice(0, PREVIEW).map((r, i) => <tr key={i}>{r.map((v, j) => <td key={j} className="whitespace-nowrap">{v ?? "—"}</td>)}</tr>)}
            {report.rows.length === 0 && <tr><td colSpan={report.columns.length} className="text-slate-500">No data for these filters.</td></tr>}
          </tbody>
        </table>
        {report.rows.length > PREVIEW && <p className="p-3 text-xs text-slate-500">Showing {PREVIEW} of {report.rows.length} rows. Download for the full report.</p>}
      </div>
    </>
  );
}
