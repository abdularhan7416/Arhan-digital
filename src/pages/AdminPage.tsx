import { normaliseLead } from "./admin/crm";
import { Workspace } from "./admin/Workspace";
import { useEffect, useState } from "react";
import { supabase, isSupabaseConfigured } from "@/lib/supabaseClient";
import type { Enquiry } from "@/pages/admin/types";
import { AdminLogin } from "@/pages/admin/AdminLogin";

export default function AdminPage() {
  const [refresh, reload] = useState(0);
  const [session, setSession] = useState<{ email: string | undefined } | null>(
    null,
  );
  const [checking, setChecking] = useState(true);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [recovery, setRecovery] = useState(false);
  useEffect(() => {
    const client = supabase;
    if (!client) {
      setChecking(false);
      return;
    }
    let version = 0;
    const {
      data: { subscription },
    } = client.auth.onAuthStateChange((event, next) => {
      const current = ++version;
      if (event === "PASSWORD_RECOVERY") setRecovery(true);
      if (!next) {
        setSession(null);
        setRecovery(false);
        setEnquiries([]);
        setChecking(false);
        return;
      }
      if (event !== "TOKEN_REFRESHED" && event !== "SIGNED_IN")
        setChecking(true);
      setTimeout(async () => {
        try {
          const {
            data: { user },
          } = await client.auth.getUser();
          const { data: allowed } = await client.rpc("is_admin");
          if (current !== version) return;
          if (
            allowed === true &&
            user?.email_confirmed_at &&
            user.email === "abdularhan7416@gmail.com"
          ) {
            setSession((prev) =>
              prev?.email === user.email ? prev : { email: user.email },
            );
          } else {
            setSession(null);
            setEnquiries([]);
            setError(
              "Verified owner access required. Check your email and project settings.",
            );
          }
        } catch {
          if (current === version) {
            setSession(null);
            setError("Unable to verify access. Please try again.");
          }
        } finally {
          if (current === version) setChecking(false);
        }
      }, 0);
    });
    return () => {
      version++;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!session || recovery) return;
    setLoading(true);
    setError("");
    supabase!
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data, error: err }) => {
        if (err) {
          setError(
            "Could not load enquiries. Make sure your account has the admin role configured.",
          );
          setEnquiries([]);
        } else {
          setEnquiries((data ?? []).map(row => normaliseLead(row as Enquiry & Record<string, unknown>)));
        }
        setLoading(false);
      });
  }, [session, recovery, refresh]);

  const updateStatus = async (id: string, status: string) => {
    const { data: saved, error: err } = await supabase!
      .from("enquiries")
      .update({ status })
      .eq("id", id)
      .select("id,updated_at")
      .single();
    if (err) {
      setError("Could not update the lead status. Please try again.");
      return;
    }
    setError("");
    setEnquiries((prev) =>
      prev.map((e) => (e.id === id ? { ...e, status, updated_at:saved.updated_at } : e)),
    );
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
          <h1 className="font-display text-xl font-bold text-white">
            Admin dashboard not connected
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-white/60">
            The database connection is not configured yet. The enquiry form is
            currently using the WhatsApp fallback. Once the backend keys are
            connected, this dashboard activates automatically.
          </p>
        </div>
      </div>
    );
  }

  if (!session || recovery) {
    return (
      <>
        {error && (
          <p role="alert" className="pt-28 text-center text-white">
            {error}
          </p>
        )}
        <AdminLogin
          key={recovery ? "reset" : "login"}
          recovery={recovery && !!session}
          onSignedIn={() => {
            setRecovery(false);
            setError("");
          }}
        />
      </>
    );
  }

  return (
    <Workspace
      leads={enquiries}
      error={error}
      busy={loading}
      onRefresh={() => reload((n) => n + 1)}
      signOut={signOut}
      update={updateStatus}
    />
  );
}
