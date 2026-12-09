"use client";
import { useActionState } from "react";
import type { ActionState } from "@/app/admin/actions";

function csv(rows: { name: string; email: string; password: string }[]) {
  const esc = (s: string) => `"${s.replace(/"/g, '""')}"`;
  return "data:text/csv;charset=utf-8," + encodeURIComponent(["Name,Email,Temporary password", ...rows.map((r) => [r.name, r.email, r.password].map(esc).join(","))].join("\n"));
}

export function ActionForm({
  action, children, submit = "Save", className = "space-y-3", resetOnSuccess = false,
}: {
  action: (s: ActionState, fd: FormData) => Promise<ActionState>;
  children: React.ReactNode;
  submit?: string;
  className?: string;
  resetOnSuccess?: boolean;
}) {
  const [s, act, pending] = useActionState(action, undefined);
  return (
    <form action={act} className={className} key={resetOnSuccess && s?.ok ? JSON.stringify(s) : undefined}>
      {children}
      <button className="btn-primary" disabled={pending}>{pending ? "Working…" : submit}</button>
      {s?.error && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{s.error}</p>}
      {s?.ok && <p className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700">{s.ok}</p>}
      {s?.credentials && s.credentials.length > 0 && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm">
          <p className="mb-2 font-semibold text-amber-900">Temporary passwords (shown only once). Users must change them at first sign-in.</p>
          <div className="max-h-60 overflow-auto">
            <table className="table"><tbody>
              {s.credentials.map((c) => <tr key={c.email}><td>{c.name}</td><td>{c.email}</td><td className="font-mono">{c.password}</td></tr>)}
            </tbody></table>
          </div>
          <a className="btn-secondary mt-2" download="aptitudeedge-credentials.csv" href={csv(s.credentials)}>Download as CSV</a>
        </div>
      )}
      {s?.skipped && s.skipped.length > 0 && (
        <details className="text-sm text-slate-600"><summary className="cursor-pointer">Skipped rows ({s.skipped.length})</summary>
          <ul className="mt-1 list-disc pl-5">{s.skipped.map((x) => <li key={x}>{x}</li>)}</ul>
        </details>
      )}
    </form>
  );
}
