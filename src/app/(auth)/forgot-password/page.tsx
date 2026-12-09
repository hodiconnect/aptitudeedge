import { AuthCard } from "../AuthCard";
import { ForgotForm } from "../forms";

export const metadata = { title: "Forgot password" };

export default function ForgotPage() {
  return (
    <AuthCard title="Reset your password">
      <ForgotForm />
    </AuthCard>
  );
}
