import { useState, type FormEvent } from 'react';
import { supabase } from '@/lib/supabaseClient';
import { Logo } from '@/components/Logo';

/**
 * First-time setup: the FIRST account created becomes the admin (enforced by a
 * database trigger). Once claimed, this screen refuses further signups.
 */
export function FirstTimeSetup({ onClaimed }: { onClaimed: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    setError('');

    const { data, error: err } = await supabase!.auth.signUp({ email, password });
    if (err) {
      setError(
        err.message === 'User already registered'
          ? 'An account already exists. Please sign in instead.'
          : 'Could not create the account. Please check the details and try again.'
      );
      setLoading(false);
      return;
    }
    if (data.session) {
      onClaimed();
    } else {
      setError('Account created but you are not signed in yet. Please sign in.');
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-5 pt-24 pb-16">
      <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-navy/60 p-8">
        <div className="flex flex-col items-center text-center">
          <Logo className="h-12 w-12" />
          <h1 className="mt-4 font-display text-xl font-bold text-white">Create Your Admin Account</h1>
          <p className="mt-1.5 text-xs leading-relaxed text-white/50">
            First-time setup: the account created here becomes the owner account. This option closes permanently
            after setup.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-white/70">Your Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input-dark"
              placeholder="you@example.com"
              autoComplete="email"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-white/70">Password (min 8 characters)</span>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input-dark"
              placeholder="Create a strong password"
              autoComplete="new-password"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-semibold text-white/70">Confirm Password</span>
            <input
              type="password"
              required
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="input-dark"
              placeholder="Repeat the password"
              autoComplete="new-password"
            />
          </label>

          {error && (
            <p className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-xs text-red-300">{error}</p>
          )}

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? 'Creating account...' : 'Create Owner Account'}
          </button>
        </form>
      </div>
    </div>
  );
}
