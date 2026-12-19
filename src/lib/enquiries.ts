import { channel } from './channel';
import { supabase } from '@/lib/supabaseClient';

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

// Database persistence determines success. Notifications are best effort.
export async function submitEnquiry(input: EnquiryInput): Promise<SubmitResult> {
  if (!supabase) {
    return {
      ok: false,
      error:
        'The enquiry system is not connected yet. Please use the WhatsApp option below — your message reaches Syed instantly.',
    };
  }

  let { error } = await supabase.from('enquiries').insert({...input,channel});
  // Only retry a rejected schema lookup, never an ambiguous network failure.
  if(error?.code==='PGRST204' && error.message.includes('channel')){
    ({error}=await supabase.from('enquiries').insert(input));
  }

  if (error) {
    return { ok: false, error: 'Your enquiry could not be submitted. Please use the WhatsApp option below.' };
  }

  void supabase.functions.invoke('enquiry-notification', {
    body: { type: 'enquiry.created', enquiry: input },
  }).then(({ error, data }) => {
    if (error || !data?.delivered) console.warn('Enquiry saved. Email delivery unconfirmed.');
  }).catch(() => console.warn('Enquiry saved. Notification unavailable.'));
  return { ok: true };
}
