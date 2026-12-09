import { AppShell } from "@/components/AppShell";
import { requireAdmin } from "@/lib/guards";

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  const user = await requireAdmin();
  return <AppShell user={user}>{children}</AppShell>;
}
