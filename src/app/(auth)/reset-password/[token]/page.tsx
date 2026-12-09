import { AuthCard } from "../../AuthCard";
import { ResetForm } from "../../forms";

export const metadata = { title: "Set new password" };

export default async function ResetPage({ params }: PageProps<"/reset-password/[token]">) {
  const { token } = await params;
  return (
    <AuthCard title="Set a new password">
      <ResetForm token={token} />
    </AuthCard>
  );
}
