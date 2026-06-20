import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff, UtensilsCrossed } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../components/ui/Button";
import { demoUsers, useAppStore } from "../store/useAppStore";
const field = "auth-field";
export function Login() {
  const login = useAppStore((s) => s.login),
    nav = useNavigate(),
    [show, setShow] = useState(false);
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const ok = login(String(f.get("email")), String(f.get("password")));
    if (!ok) return toast.error("Use one of the demo credentials shown below");
    toast.success("Demo session started");
    nav("/");
  }
  return (
    <AuthShell>
      <h1 className="font-display text-2xl font-bold">Welcome back</h1>
      <p className="mt-2 text-sm text-[var(--muted)]">
        Manage service, staff, and growth from one place.
      </p>
      <form onSubmit={submit} className="mt-7 space-y-4">
        <label className="block text-sm font-medium">
          Email
          <input
            className={`${field} mt-2`}
            name="email"
            type="email"
            required
            defaultValue="admin@dineflow.app"
          />
        </label>
        <label className="block text-sm font-medium">
          Password
          <div className="relative mt-2">
            <input
              className={`${field} pr-11`}
              name="password"
              type={show ? "text" : "password"}
              required
              defaultValue="demo123"
            />
            <button
              type="button"
              aria-label="Toggle password"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted)]"
              onClick={() => setShow(!show)}
            >
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </label>
        <div className="flex justify-end">
          <Link
            to="/forgot-password"
            className="text-xs font-semibold text-brand"
          >
            Forgot password?
          </Link>
        </div>
        <Button className="w-full" type="submit">
          Sign in <ArrowRight size={17} />
        </Button>
      </form>
      <div className="mt-5 rounded-xl border border-white/10 bg-white/[.04] p-3">
        <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-white/50">Demo credentials · password: demo123</p>
        {demoUsers.map((demo)=><div className="flex justify-between gap-3 py-1 text-xs" key={demo.email}><span>{demo.email}</span><b className="text-brand">{demo.role}</b></div>)}
      </div>
    </AuthShell>
  );
}
export function ForgotPassword() {
  return (
    <AuthShell>
      <h1 className="font-display text-2xl font-bold">Reset your password</h1>
      <p className="mt-2 text-sm text-[var(--muted)]">
        Enter your account email and we’ll send recovery instructions.
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          toast.success("Demo recovery completed — no email was sent");
        }}
        className="mt-7"
      >
        <input
          aria-label="Email"
          type="email"
          required
          className={field}
          placeholder="you@restaurant.com"
        />
        <Button className="mt-4 w-full">Send reset link</Button>
      </form>
      <Link
        to="/login"
        className="mt-5 block text-center text-sm font-semibold text-brand"
      >
        Back to sign in
      </Link>
    </AuthShell>
  );
}
export function ResetPassword() {
  return (
    <AuthShell>
      <h1 className="font-display text-2xl font-bold">Choose a new password</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          toast.success("Demo password screen completed — no account changed");
        }}
        className="mt-7 space-y-4"
      >
        <input
          aria-label="New password"
          type="password"
          required
          className={field}
          placeholder="New password"
        />
        <input
          aria-label="Confirm password"
          type="password"
          required
          className={field}
          placeholder="Confirm password"
        />
        <Button className="w-full">Update password</Button>
      </form>
    </AuthShell>
  );
}
function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-[#0f1016] p-4 text-white">
      <div className="absolute left-[-10%] top-[-20%] size-[30rem] rounded-full bg-brand/25 blur-[120px]" />
      <div className="absolute bottom-[-20%] right-[-10%] size-[30rem] rounded-full bg-emerald-500/15 blur-[120px]" />
      <div className="auth-card relative w-full max-w-md rounded-3xl p-7 sm:p-9">
        <Link to="/" className="mb-8 flex items-center gap-3">
          <span className="grid size-11 place-items-center rounded-2xl bg-brand">
            <UtensilsCrossed />
          </span>
          <div>
            <b className="font-display text-xl">DineFlow</b>
            <span className="block text-[10px] uppercase tracking-widest text-white/50">
              Restaurant OS
            </span>
          </div>
        </Link>
        {children}
      </div>
    </main>
  );
}
