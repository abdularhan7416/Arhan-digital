import { N8N_WEBHOOK_URL, supabase } from '@/lib/supabaseClient';

export interface EnquiryInput {
  full_name: string;
  business_name: string;
  whatsapp: string;
  email: string;
  industry: string;
  service: string;
  budget: string;
  description: string;
}

export type SubmitResult = { ok: true } | { ok: false; error: string };

/**
 * Submits an enquiry to the enquiries table.
 * The Supabase insert is the source of truth; the n8n webhook (if configured)
 * is a best-effort notification and never blocks the submission.
 */
export async function submitEnquiry(input: EnquiryInput): Promise<SubmitResult> {
  if (!supabase) {
    return {
      ok: false,
      error:
        'The enquiry system is not connected yet. Please use the WhatsApp option below — your message reaches Syed instantly.',
    };
  }

  const { error } = await supabase.from('enquiries').insert({
    ...input,
    status: 'New',
    source: 'website_contact_form',
  });

  if (error) {
    return { ok: false, error: 'Your enquiry could not be submitted. Please use the WhatsApp option below.' };
  }

  if (N8N_WEBHOOK_URL) {
    try {
      await fetch(N8N_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'enquiry.created', enquiry: input }),
      });
    } catch {
      // Notification failure must not fail the enquiry itself.
    }
  }

  return { ok: true };
}
