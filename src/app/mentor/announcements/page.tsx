import { requireUser } from "@/lib/auth";
import { mentorBatchIds } from "@/lib/mentor";
import { PageHeader } from "@/components/ui";
import { AnnouncementsPanel } from "@/components/Announcements";

export const metadata = { title: "Announcements" };

export default async function MentorAnnouncements() {
  const me = await requireUser(["MENTOR"]);
  return (<><PageHeader title="Announcements" subtitle="Send announcements and academic instructions to your batches and groups." />
    <AnnouncementsPanel batchIds={await mentorBatchIds(me.id)} allowAll={false} userId={me.id} canDeleteAny={false} /></>);
}
