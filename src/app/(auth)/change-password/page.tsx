import { requireUser } from "@/lib/auth";
import { AuthCard } from "../AuthCard";
import { ChangePasswordForm } from "../forms";

export const metadata = { title: "Change password" };

export default async function ChangePasswordPage() {
  const user = await requireUser(undefined, { allowPendingPasswordChange: true });
  return (
    <AuthCard title="Change password">
      <p className="mt-2 text-sm text-slate-600">Signed in as {user.email}</p>
      <ChangePasswordForm forced={user.mustChangePassword} />
    </AuthCard>
  );
}
