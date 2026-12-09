import { requireAdmin } from "@/lib/guards";
import { PageHeader } from "@/components/ui";
import { AnnouncementsPanel } from "@/components/Announcements";

export const metadata = { title: "Announcements" };

export default async function AdminAnnouncements() {
  const me = await requireAdmin();
  return (<><PageHeader title="Announcements" />
    <AnnouncementsPanel batchIds={null} allowAll userId={me.id} canDeleteAny /></>);
}
