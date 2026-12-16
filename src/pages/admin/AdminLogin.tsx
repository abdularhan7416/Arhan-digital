import { useState, useEffect, type FormEvent } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Logo } from '@/components/Logo';
import { Lock, LogOut, Mail } from 'lucide-react';

export function AdminLogin({ onSignedIn }: { onSignedIn: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useSeoAdmin();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const { error: err } = await supabase!.auth.signInWithPassword({ email, password });
    if (err) {
      setError('Incorrect email or password. Please try again.');
      setLoading(false);
      return;
    }
    onSignedIn();
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-5 pt-24 pb-16">
      <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-navy/60 p-8">
        <div className="flex flex-col items-center text-center">
          <Logo className="h-12 w-12" />
          <h1 className="mt-4 font-display text-xl font-bold text-white">Arhan Digital Admin</h1>
          <p className="mt-1.5 text-xs text-white/50">Private access — authorized owner only</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-white/70">Email</span>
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
            <span className="mb-1.5 block text-xs font-semibold text-white/70">Password</span>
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
            <p className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">{error}</p>
          )}

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}

function useSeoAdmin() {
  useEffect(() => {
    document.title = 'Admin | Arhan Digital';
    const meta = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (meta) meta.setAttribute('content', 'noindex, nofollow');
  }, []);
}

export function AdminHeader({ email, onSignOut }: { email: string; onSignOut: () => void }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">Admin Dashboard</h1>
        <p className="mt-0.5 text-xs text-white/50">Signed in as {email}</p>
      </div>
      <button
        type="button"
        onClick={onSignOut}
        className="btn-secondary !px-4 !py-2 text-xs"
      >
        <LogOut className="h-3.5 w-3.5" />
        Sign Out
      </button>
    </div>
  );
}
