/** AptitudeEdge mark: an upward "edge" (ascending steps / chart) inside a hexagon (structure, logic),
 *  with a spark node at the peak (insight, achievement). */
export function LogoMark({ size = 40, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="ae-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1e3a8a" />
          <stop offset="1" stopColor="#0ea5e9" />
        </linearGradient>
      </defs>
      <path d="M32 3 57 17.5v29L32 61 7 46.5v-29Z" fill="url(#ae-g)" />
      <path d="M17 44h8v-8h8v-8h8v-8" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="44.5" cy="17" r="5" fill="#fbbf24" stroke="#fff" strokeWidth="2" />
    </svg>
  );
}

export function Logo({
  name = "AptitudeEdge",
  subtitle,
  logoUrl,
  light = false,
}: {
  name?: string;
  subtitle?: string;
  logoUrl?: string | null;
  light?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      {logoUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={logoUrl} alt="" className="h-10 w-10 rounded-lg object-contain" />
      ) : (
        <LogoMark />
      )}
      <div className="leading-tight">
        <div className={`text-lg font-extrabold tracking-tight ${light ? "text-white" : "text-navy"}`}>{name}</div>
        {subtitle && <div className={`text-xs ${light ? "text-blue-100" : "text-slate-500"}`}>{subtitle}</div>}
      </div>
    </div>
  );
}
