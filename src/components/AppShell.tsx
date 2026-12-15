import { Logo } from "./Logo";
import { NavLink } from "./NavLink";
import { getSettings } from "@/lib/settings";
import { ROLE_LABEL, type CurrentUser } from "@/lib/auth";
import { logoutAction } from "@/app/(auth)/actions";

type Item = { href: string; label: string; exact?: boolean; superOnly?: boolean };

const NAV: Record<string, Item[]> = {
  STUDENT: [
    { href: "/student", label: "Dashboard", exact: true },
    { href: "/student/learn", label: "My Training" },
    { href: "/student/solutions", label: "Answers & Solutions" },
    { href: "/student/history", label: "Assessment History" },
    { href: "/student/certificates", label: "Certificates" },
    { href: "/student/announcements", label: "Announcements" },
  ],
  MENTOR: [
    { href: "/mentor", label: "Dashboard", exact: true },
    { href: "/mentor/students", label: "My Students" },
    { href: "/mentor/announcements", label: "Announcements" },
  ],
  ADMIN: [
    { href: "/admin", label: "Dashboard", exact: true },
    { href: "/admin/students", label: "Students" },
    { href: "/admin/batches", label: "Batches & Groups" },
    { href: "/admin/programmes", label: "Training Programmes" },
    { href: "/admin/questions", label: "Question Bank" },
    { href: "/admin/reports", label: "Reports" },
    { href: "/admin/announcements", label: "Announcements" },
    { href: "/admin/users", label: "Staff & Admins" },
    { href: "/admin/settings", label: "Assessment Rules", superOnly: true },
    { href: "/admin/branding", label: "Branding", superOnly: true },
    { href: "/admin/activity", label: "Activity Log", superOnly: true },
  ],
};

export async function AppShell({ user, children }: { user: CurrentUser; children: React.ReactNode }) {
  const s = await getSettings();
  const key = user.role === "SUPER_ADMIN" || user.role === "PLACEMENT_ADMIN" ? "ADMIN" : user.role;
  const items = NAV[key].filter((i) => !i.superOnly || user.role === "SUPER_ADMIN");

  const nav = (
    <nav className="space-y-1">
      {items.map((i) => (
        <NavLink key={i.href} href={i.href} exact={i.exact}>{i.label}</NavLink>
      ))}
      <NavLink href="/change-password">Change Password</NavLink>
      <form action={logoutAction}>
        <button className="block w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-blue-100 hover:bg-white/10 hover:text-white">Sign out</button>
      </form>
    </nav>
  );

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <aside className="no-print hidden w-64 shrink-0 flex-col bg-gradient-to-b from-navy to-brand p-4 lg:flex">
        <div className="mb-6 px-1"><Logo name={s.appName} subtitle={s.subtitle} logoUrl={s.logoUrl} light /></div>
        {nav}
        <div className="mt-auto rounded-xl bg-white/10 p-3 text-xs text-blue-100">
          <div className="font-semibold text-white">{user.name}</div>
          <div>{ROLE_LABEL[user.role]}</div>
        </div>
      </aside>
      <details className="no-print group bg-navy text-white lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between p-4">
          <Logo name={s.appName} light />
          <span className="rounded-md border border-white/30 px-3 py-1 text-sm">Menu</span>
        </summary>
        <div className="px-4 pb-4">{nav}</div>
      </details>
      <div className="flex min-w-0 flex-1 flex-col">
        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
        <footer className="no-print border-t border-slate-200 px-6 py-4 text-center text-xs text-slate-500">{s.footerText}</footer>
      </div>
    </div>
  );
}
