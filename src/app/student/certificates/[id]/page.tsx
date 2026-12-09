import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { getSettings } from "@/lib/settings";
import { LogoMark } from "@/components/Logo";
import { fmtDate } from "@/components/ui";
import { PrintButton } from "./PrintButton";

const TYPE = { CHAPTER: "chapter", PHASE: "training phase", PROGRAMME: "complete training programme" } as const;

export default async function CertificatePage({ params }: PageProps<"/student/certificates/[id]">) {
  const user = await requireUser(["STUDENT"]);
  const { id } = await params;
  const c = await db.certificate.findUnique({ where: { id }, include: { student: true } });
  if (!c || c.studentId !== user.id) notFound();
  const s = await getSettings();
  return (
    <div className="mx-auto max-w-4xl">
      <div className="no-print mb-4 flex justify-end"><PrintButton /></div>
      <div className="aspect-[1.414] w-full rounded-xl border-[10px] border-double border-navy bg-white p-10 text-center shadow-lg print:shadow-none">
        <div className="flex flex-col items-center">
          {s.logoUrl ? <img src={s.logoUrl} alt="" className="h-16" /> : <LogoMark size={64} />}
          <div className="mt-2 text-sm font-semibold uppercase tracking-[0.3em] text-brand">{s.appName}</div>
          <div className="text-xs text-slate-500">{s.institutionName}, {s.institutionAddress}</div>
        </div>
        <h1 className="mt-8 font-serif text-4xl font-bold text-navy">Certificate of Achievement</h1>
        <p className="mt-6 text-slate-600">This is to certify that</p>
        <p className="mt-2 font-serif text-3xl font-semibold text-slate-900">{c.student.name}</p>
        {c.student.registerNo && <p className="text-sm text-slate-500">Register No. {c.student.registerNo}{c.student.department ? ` · ${c.student.department}` : ""}</p>}
        <p className="mt-6 text-slate-600">has successfully qualified the {TYPE[c.type]}</p>
        <p className="mt-2 text-2xl font-bold text-brand">{c.title}</p>
        <p className="mt-2 text-sm text-slate-600">of the {s.subtitle}</p>
        <div className="mt-12 flex items-end justify-between px-6 text-sm">
          <div className="text-left">
            <div className="text-slate-500">Date of issue</div>
            <div className="font-semibold">{fmtDate(c.issuedAt)}</div>
            <div className="mt-2 text-xs text-slate-400">Certificate No. {c.serial}</div>
          </div>
          <div className="text-center">
            {s.signatureImageUrl && <img src={s.signatureImageUrl} alt="" className="mx-auto h-12" />}
            <div className="mt-1 border-t border-slate-400 pt-1 font-semibold">{s.signatoryName}</div>
            <div className="text-xs text-slate-500">{s.signatoryTitle}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
