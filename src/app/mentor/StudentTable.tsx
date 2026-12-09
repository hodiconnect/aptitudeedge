import Link from "next/link";
import { Badge, fmtDate } from "@/components/ui";
import { STATUS_COLOR, type StudentRow } from "@/lib/cohort";

export function StudentTable({ rows, base, ranked = false }: { rows: StudentRow[]; base: string; ranked?: boolean }) {
  return (
    <div className="overflow-x-auto">
      <table className="table">
        <thead><tr>{ranked && <th>Rank</th>}<th>Student</th><th>Batch / Group</th><th>Qualified</th><th>Avg score</th><th>E / I / H avg</th><th>Fails</th><th>Certificates</th><th>Last active</th><th>Status</th></tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.id}>
              {ranked && <td className="font-semibold">{i + 1}</td>}
              <td><Link href={`${base}/${r.id}`} className="font-medium text-brand hover:underline">{r.name}</Link><div className="text-xs text-slate-500">{r.registerNo ?? r.email}</div></td>
              <td className="text-sm">{r.batch ?? "—"}{r.group && <div className="text-xs text-slate-500">{r.group}</div>}</td>
              <td>{r.qualified}/{r.assigned}</td>
              <td>{r.avgScore != null ? `${r.avgScore}%` : "—"}</td>
              <td className="whitespace-nowrap text-sm">{[r.easyAvg, r.intermediateAvg, r.hardAvg].map((x) => (x == null ? "–" : x)).join(" / ")}</td>
              <td className={r.failed >= 3 ? "font-semibold text-red-600" : ""}>{r.failed}</td>
              <td>{r.certificates}</td>
              <td className="whitespace-nowrap text-sm">{fmtDate(r.lastActivity)}</td>
              <td><Badge color={STATUS_COLOR[r.status]}>{r.status}</Badge></td>
            </tr>
          ))}
          {rows.length === 0 && <tr><td colSpan={10} className="text-slate-500">No students.</td></tr>}
        </tbody>
      </table>
    </div>
  );
}

/** Ranking: qualified chapters first, then average score. */
export const rank = (rows: StudentRow[]) => [...rows].sort((a, b) => b.qualified - a.qualified || (b.avgScore ?? -1) - (a.avgScore ?? -1));
