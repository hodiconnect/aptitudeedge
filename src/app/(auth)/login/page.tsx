import { redirect } from "next/navigation";
import { getCurrentUser, ROLE_HOME } from "@/lib/auth";
import { getSettings } from "@/lib/settings";
import { AuthCard } from "../AuthCard";
import { LoginForm } from "../forms";

export const metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: PageProps<"/login">) {
  const user = await getCurrentUser();
  if (user) redirect(user.mustChangePassword ? "/change-password" : ROLE_HOME[user.role]);
  const s = await getSettings();
  const sp = await searchParams;
  return (
    <AuthCard title="Sign in">
      <p className="mt-2 text-sm text-slate-600">{s.loginWelcome}</p>
      <LoginForm notice={sp.reset ? "Password updated. Sign in with your new password." : undefined} />
    </AuthCard>
  );
}
