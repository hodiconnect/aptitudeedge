import { AppShell } from "@/components/AppShell";
import { requireUser } from "@/lib/auth";
import { NoCopy } from "@/components/NoCopy";

export default async function StudentLayout({ children }: LayoutProps<"/student">) {
  const user = await requireUser(["STUDENT"]);
  return <AppShell user={user}><NoCopy>{children}</NoCopy></AppShell>;
}
