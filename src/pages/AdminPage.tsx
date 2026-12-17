import { useEffect, useState } from 'react';
import { Inbox, Clock3, CheckCircle2, TrendingUp } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '@/lib/supabaseClient';
import type { Enquiry } from '@/pages/admin/types';
import { LEAD_STATUSES } from '@/pages/admin/types';
import { AdminLogin, AdminHeader } from '@/pages/admin/AdminLogin';
import { FirstTimeSetup } from '@/pages/admin/FirstTimeSetup';
import { EnquiriesTable } from '@/pages/admin/EnquiriesTable';
import { Reveal } from '@/components/Reveal';

export default function AdminPage() {
  const [session, setSession] = useState<{ email: string | undefined } | null>(null);
  const [checking, setChecking] = useState(true);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [adminClaimed, setAdminClaimed] = useState<boolean | null>(null);

  useEffect(() => {
    if (!supabase) {
      setChecking(false);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session ? { email: data.session.user.email } : null);
      if (!data.session) {
        supabase!
          .rpc('is_admin_claimed')
          .then(({ data: claimed }) => setAdminClaimed(claimed === true));
      }
      setChecking(false);
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession ? { email: nextSession.user.email } : null);
    });
    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!session) return;
    setLoading(true);
    setError('');
    supabase!
      .from('enquiries')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data, error: err }) => {
        if (err) {
          setError('Could not load enquiries. Make sure your account has the admin role configured.');
          setEnquiries([]);
        } else {
          setEnquiries((data as Enquiry[]) ?? []);
        }
        setLoading(false);
      });
  }, [session]);

  const updateStatus = async (id: string, status: string) => {
    setEnquiries((prev) => prev.map((e) => (e.id === id ? { ...e, status } : e)));
    const { error: err } = await supabase!.from('enquiries').update({ status }).eq('id', id);
    if (err) {
      setError('Could not update the lead status. Please try again.');
    }
  };

  const signOut = async () => {
    await supabase!.auth.signOut();
    setSession(null);
  };

  if (checking) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-brand-400" />
      </div>
    );
  }

  if (!isSupabaseConfigured || !supabase) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-5 pt-24">
        <div className="max-w-md rounded-2xl border border-white/10 bg-navy/60 p-8 text-center">
          <h1 className="font-display text-xl font-bold text-white">Admin dashboard not connected</h1>
          <p className="mt-3 text-sm leading-relaxed text-white/60">
            The database connection is not configured yet. The enquiry form is currently using the WhatsApp fallback.
            Once the backend keys are connected, this dashboard activates automatically.
          </p>
        </div>
      </div>
    );
  }

  if (!session) {
    return adminClaimed === false ? (
      <FirstTimeSetup onClaimed={() => setSession((s) => s)} />
    ) : (
      <AdminLogin onSignedIn={() => setSession((s) => s)} />
    );
  }

  const counts = {
    total: enquiries.length,
    newLeads: enquiries.filter((e) => e.status === 'New').length,
    demoScheduled: enquiries.filter((e) => e.status === 'Demo Scheduled').length,
    converted: enquiries.filter((e) => e.status === 'Converted').length,
  };

  const stats = [
    { icon: Inbox, label: 'Total Enquiries', value: counts.total },
    { icon: Clock3, label: 'New Leads', value: counts.newLeads },
    { icon: CheckCircle2, label: 'Demos Scheduled', value: counts.demoScheduled },
    { icon: TrendingUp, label: 'Converted', value: counts.converted },
  ];

  return (
    <div className="pt-28 pb-24 sm:pt-32">
      <div className="container-shell">
        <AdminHeader email={session.email ?? 'admin'} onSignOut={signOut} />

        {error && (
          <p className="mt-6 rounded-xl border border-amber-400/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-300">
            {error}
          </p>
        )}

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <Reveal key={stat.label} delay={i * 50}>
                <div className="rounded-2xl border border-white/10 bg-navy/50 p-5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-white/55">{stat.label}</span>
                    <Icon className="h-4 w-4 text-brand-400" />
                  </div>
                  <p className="mt-2 font-display text-3xl font-bold text-white">{stat.value}</p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-8">
          {loading ? (
            <div className="flex justify-center rounded-2xl border border-white/10 bg-navy/50 py-16">
              <div className="h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-brand-400" />
            </div>
          ) : (
            <EnquiriesTable enquiries={enquiries} onStatusChange={updateStatus} />
          )}
        </div>

        <div className="mt-8 rounded-2xl border border-white/10 bg-navy/50 p-6">
          <h2 className="font-display text-base font-bold text-white">Lead statuses</h2>
          <p className="mt-2 text-sm text-white/55">
            Manage each lead through the pipeline: {LEAD_STATUSES.join(' → ')}. Status changes save instantly.
          </p>
        </div>
      </div>
    </div>
  );
}
