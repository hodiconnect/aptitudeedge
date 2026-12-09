import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { Badge, PageHeader, Empty, fmtDate } from "@/components/ui";

export const metadata = { title: "Certificates" };
const TYPE = { CHAPTER: "Chapter", PHASE: "Phase", PROGRAMME: "Programme" } as const;

export default async function Certificates() {
  const user = await requireUser(["STUDENT"]);
  const certs = await db.certificate.findMany({ where: { studentId: user.id }, orderBy: { issuedAt: "desc" } });
  return (
    <>
      <PageHeader title="Certificates" subtitle="Issued automatically when you qualify a chapter, a full phase or the whole programme." />
      {certs.length === 0 ? <Empty>No certificates yet. Pass an Intermediate assessment to earn your first one.</Empty> : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certs.map((c) => (
            <div key={c.id} className="card">
              <Badge color={c.type === "PROGRAMME" ? "green" : c.type === "PHASE" ? "blue" : "slate"}>{TYPE[c.type]}</Badge>
              <div className="mt-2 font-semibold text-navy">{c.title}</div>
              <div className="text-xs text-slate-500">Issued {fmtDate(c.issuedAt)} · {c.serial}</div>
              <Link href={`/student/certificates/${c.id}`} className="btn-primary mt-4 w-full">View / Download</Link>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
