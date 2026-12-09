import { requireSuper } from "@/lib/guards";
import { getSettings } from "@/lib/settings";
import { PageHeader } from "@/components/ui";
import { Logo } from "@/components/Logo";
import { ActionForm } from "@/components/ActionForm";
import { saveBrandingAction } from "../actions";

export const metadata = { title: "Branding" };

export default async function BrandingPage() {
  await requireSuper();
  const s = await getSettings();
  const f = (name: keyof typeof s, label: string, wide = false) => (
    <div className={wide ? "sm:col-span-2" : ""}><label className="label">{label}</label><input name={name} defaultValue={String(s[name] ?? "")} className="input" /></div>
  );
  return (
    <>
      <PageHeader title="Branding & Institution" />
      <div className="card mb-6"><Logo name={s.appName} subtitle={s.subtitle} logoUrl={s.logoUrl} /></div>
      <div className="card">
        <ActionForm action={saveBrandingAction} submit="Save branding" className="grid gap-4 sm:grid-cols-2">
          {f("appName", "Application name")}
          {f("subtitle", "Subtitle")}
          {f("tagline", "Tagline", true)}
          {f("institutionName", "Institution name")}
          {f("institutionAddress", "Institution address")}
          {f("contactEmail", "Contact email")}
          {f("footerText", "Footer text")}
          {f("loginWelcome", "Login page welcome message", true)}
          <div><label className="label">Primary colour</label><input type="color" name="primaryColor" defaultValue={s.primaryColor} className="h-10 w-20" /></div>
          <div><label className="label">Secondary colour</label><input type="color" name="secondaryColor" defaultValue={s.secondaryColor} className="h-10 w-20" /></div>
          <div><label className="label">Logo (PNG/JPG/SVG/WebP, under 500 KB)</label><input type="file" name="logo" accept="image/png,image/jpeg,image/svg+xml,image/webp" className="input" />
            {s.logoUrl && <label className="mt-1 flex items-center gap-2 text-xs"><input type="checkbox" name="logoRemove" /> Use the built-in AptitudeEdge logo</label>}</div>
          <div />
          <h3 className="h2 sm:col-span-2">Certificate signature</h3>
          {f("signatoryName", "Signatory name")}
          {f("signatoryTitle", "Signatory designation")}
          <div><label className="label">Signature image</label><input type="file" name="signature" accept="image/png,image/jpeg,image/svg+xml,image/webp" className="input" />
            {s.signatureImageUrl && <label className="mt-1 flex items-center gap-2 text-xs"><input type="checkbox" name="signatureRemove" /> Remove signature image</label>}</div>
        </ActionForm>
      </div>
    </>
  );
}
