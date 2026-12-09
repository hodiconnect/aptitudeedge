import { Logo } from "@/components/Logo";
import { getSettings } from "@/lib/settings";

export async function AuthCard({ title, children }: { title: string; children: React.ReactNode }) {
  const s = await getSettings();
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <section className="relative hidden overflow-hidden bg-gradient-to-br from-navy via-brand to-brand-2 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <Logo name={s.appName} subtitle={s.subtitle} logoUrl={s.logoUrl} light />
        <div>
          <h2 className="text-4xl font-extrabold leading-tight">{s.tagline}</h2>
          <p className="mt-4 max-w-md text-blue-100">
            Chapter-wise training, three-level assessments and placement readiness tracking for {s.institutionName}.
          </p>
          <ul className="mt-8 grid max-w-md grid-cols-2 gap-3 text-sm">
            {["7 training phases", "3-level assessments", "Mentor tracking", "Certificates"].map((x) => (
              <li key={x} className="rounded-xl bg-white/10 px-4 py-3 backdrop-blur">{x}</li>
            ))}
          </ul>
        </div>
        <p className="text-xs text-blue-200">{s.institutionName}, {s.institutionAddress}</p>
      </section>
      <section className="flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden"><Logo name={s.appName} subtitle={s.subtitle} logoUrl={s.logoUrl} /></div>
          <h1 className="h1">{title}</h1>
          {children}
          <p className="mt-10 text-center text-xs text-slate-400">{s.footerText}</p>
        </div>
      </section>
    </main>
  );
}
