import { useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Logo } from "@/components/Logo";
import { Lock, Mail } from "lucide-react";

const OWNER_EMAIL = "abdularhan7416@gmail.com";

type Mode = "signin" | "forgot" | "reset";

export function AdminLogin({
  onSignedIn,
  recovery = false,
}: {
  recovery?: boolean;
  onSignedIn: () => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<Mode>(recovery ? "reset" : "signin");
  const [newPassword, setNewPassword] = useState("");

  useSeoAdmin();

  const handleSignIn = async (e: FormEvent) => {
    e.preventDefault();
    if (email.trim().toLowerCase() !== OWNER_EMAIL) {
      setError(`Only ${OWNER_EMAIL} has admin access.`);
      return;
    }
    setLoading(true);
    setError("");
    const { error: err } = await supabase!.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });
    if (err) {
      setError(
        'Incorrect email or password. Use "Forgot password" below if needed.',
      );
      setLoading(false);
      return;
    }
    onSignedIn();
  };

  const handleForgot = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setNotice("");
    const { error: err } = await supabase!.auth.resetPasswordForEmail(
      OWNER_EMAIL,
      {
        redirectTo: `${window.location.origin}/admin`,
      },
    );
    setLoading(false);
    if (err) {
      setError("Could not send the reset email. Please try again.");
      return;
    }
    setNotice(
      `If an account exists for ${OWNER_EMAIL}, check its inbox and spam for a reset link.`,
    );
  };

  const handleReset = async (e: FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      setError("New password must be at least 8 characters.");
      return;
    }
    setLoading(true);
    setError("");
    const { error: err } = await supabase!.auth.updateUser({
      password: newPassword,
    });
    setLoading(false);
    if (err) {
      setError(
        "Could not update the password. Open the reset link again and retry.",
      );
      return;
    }
    onSignedIn();
    setMode("signin");
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-5 pt-24 pb-16">
      <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-navy/60 p-8">
        <div className="flex flex-col items-center text-center">
          <Logo className="h-12 w-12" />
          <h1 className="mt-4 font-display text-xl font-bold text-white">
            Arhan Digital Admin
          </h1>
          <p className="mt-1.5 text-xs text-white/50">
            {mode === "forgot"
              ? "Send a password reset link"
              : mode === "reset"
                ? "Set a new password"
                : "Private access — owner only"}
          </p>
        </div>

        {mode === "signin" && (
          <form onSubmit={handleSignIn} className="mt-8 space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-white/70">
                Email
              </span>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-dark !pl-10"
                  placeholder="admin@example.com"
                  autoComplete="email"
                />
              </div>
            </label>
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-white/70">
                Password
              </span>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-dark !pl-10"
                  placeholder="Your password"
                  autoComplete="current-password"
                />
              </div>
            </label>

            {error && (
              <p className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("forgot");
                setError("");
                setNotice("");
              }}
              className="w-full text-center text-xs text-white/50 transition hover:text-white"
            >
              Forgot password?
            </button>
          </form>
        )}

        {mode === "forgot" && (
          <form onSubmit={handleForgot} className="mt-8 space-y-4">
            <p className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs leading-relaxed text-white/60">
              For security, the reset link is always sent to the verified owner
              email: {OWNER_EMAIL}
            </p>
            {notice && (
              <p className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-xs leading-relaxed text-emerald-300">
                {notice}
              </p>
            )}
            {error && (
              <p className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full"
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode("signin");
                setError("");
                setNotice("");
              }}
              className="w-full text-center text-xs text-white/50 transition hover:text-white"
            >
              Back to sign in
            </button>
          </form>
        )}

        {mode === "reset" && (
          <form onSubmit={handleReset} className="mt-8 space-y-4">
            <label className="block">
              <span className="mb-1.5 block text-xs font-semibold text-white/70">
                New Password
              </span>
              <input
                type="password"
                required
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="input-dark"
                placeholder="At least 8 characters"
                autoComplete="new-password"
              />
            </label>
            {notice && (
              <p className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300">
                {notice}
              </p>
            )}
            {error && (
              <p className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full"
            >
              {loading ? "Updating..." : "Set New Password"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function useSeoAdmin() {
  useState(() => {
    document.title = "Admin | Arhan Digital";
  });
}

export function AdminHeader({
  email,
  onSignOut,
}: {
  email: string;
  onSignOut: () => void;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">
          Admin Dashboard
        </h1>
        <p className="mt-0.5 text-xs text-white/50">Signed in as {email}</p>
      </div>
      <button
        type="button"
        onClick={onSignOut}
        className="btn-secondary !px-4 !py-2 text-xs"
      >
        Sign Out
      </button>
    </div>
  );
}
