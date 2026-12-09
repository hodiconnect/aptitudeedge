import { AppShell } from "@/components/AppShell";
import { requireUser } from "@/lib/auth";

export default async function MentorLayout({ children }: LayoutProps<"/mentor">) {
  const user = await requireUser(["MENTOR"]);
  return <AppShell user={user}>{children}</AppShell>;
}
