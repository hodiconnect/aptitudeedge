"use client";
import { useActionState } from "react";
import Link from "next/link";
import { loginAction, changePasswordAction, forgotPasswordAction, resetPasswordAction, type FormState } from "./actions";

function Msg({ s }: { s: FormState }) {
  if (s?.error) return <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{s.error}</p>;
  if (s?.ok) return <p className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700">{s.ok}</p>;
  return null;
}

export function LoginForm({ notice }: { notice?: string }) {
  const [s, act, pending] = useActionState(loginAction, undefined);
  return (
    <form action={act} className="mt-6 space-y-4">
      {notice && <p className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700">{notice}</p>}
      <Msg s={s} />
      <div><label className="label" htmlFor="email">Email</label><input className="input" id="email" name="email" type="email" autoComplete="username" required /></div>
      <div><label className="label" htmlFor="password">Password</label><input className="input" id="password" name="password" type="password" autoComplete="current-password" required /></div>
      <button className="btn-primary w-full" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
      <p className="text-center text-sm"><Link className="text-brand hover:underline" href="/forgot-password">Forgot password?</Link></p>
    </form>
  );
}

export function ChangePasswordForm({ forced }: { forced: boolean }) {
  const [s, act, pending] = useActionState(changePasswordAction, undefined);
  return (
    <form action={act} className="mt-6 space-y-4">
      {forced && <p className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-800">For your security, set a new password before continuing.</p>}
      <Msg s={s} />
      <div><label className="label" htmlFor="current">Current password</label><input className="input" id="current" name="current" type="password" autoComplete="current-password" required /></div>
      <div><label className="label" htmlFor="next">New password</label><input className="input" id="next" name="next" type="password" autoComplete="new-password" minLength={8} required /></div>
      <div><label className="label" htmlFor="confirm">Confirm new password</label><input className="input" id="confirm" name="confirm" type="password" autoComplete="new-password" minLength={8} required /></div>
      <p className="text-xs text-slate-500">At least 8 characters, with letters and numbers.</p>
      <button className="btn-primary w-full" disabled={pending}>{pending ? "Saving…" : "Update password"}</button>
    </form>
  );
}

export function ForgotForm() {
  const [s, act, pending] = useActionState(forgotPasswordAction, undefined);
  return (
    <form action={act} className="mt-6 space-y-4">
      <Msg s={s} />
      <div><label className="label" htmlFor="email">Registered email</label><input className="input" id="email" name="email" type="email" required /></div>
      <button className="btn-primary w-full" disabled={pending}>Send reset link</button>
      <p className="text-center text-sm text-slate-500">Students can also ask their mentor or the placement cell to reset their password.</p>
      <p className="text-center text-sm"><Link className="text-brand hover:underline" href="/login">Back to sign in</Link></p>
    </form>
  );
}

export function ResetForm({ token }: { token: string }) {
  const [s, act, pending] = useActionState(resetPasswordAction, undefined);
  return (
    <form action={act} className="mt-6 space-y-4">
      <Msg s={s} />
      <input type="hidden" name="token" value={token} />
      <div><label className="label" htmlFor="next">New password</label><input className="input" id="next" name="next" type="password" minLength={8} required /></div>
      <div><label className="label" htmlFor="confirm">Confirm password</label><input className="input" id="confirm" name="confirm" type="password" minLength={8} required /></div>
      <button className="btn-primary w-full" disabled={pending}>Set new password</button>
    </form>
  );
}
