import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Client-Info, Apikey',
};

interface EnquiryPayload {
  type: string;
  enquiry: {
    full_name: string;
    business_name: string;
    whatsapp: string;
    email: string;
    industry: string;
    service: string;
    budget: string;
    description: string;
  };
}

const OWNER_EMAIL = 'abdularhan7416@gmail.com';

Deno.serve(async (req: Request) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    const payload = (await req.json()) as EnquiryPayload;
    if (payload.type !== 'enquiry.created' || !payload.enquiry) {
      return new Response(JSON.stringify({ error: 'Invalid payload' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const e = payload.enquiry;
    const subject = `New enquiry: ${e.full_name} (${e.business_name}) — ${e.service}`;
    const text = [
      `New website enquiry received:`,
      ``,
      `Name: ${e.full_name}`,
      `Business: ${e.business_name}`,
      `Industry: ${e.industry}`,
      `WhatsApp: ${e.whatsapp}`,
      `Email: ${e.email}`,
      `Service: ${e.service}`,
      `Budget: ${e.budget}`,
      ``,
      `Description:`,
      e.description,
    ].join('\n');

    // Forward the notification through Resend when configured; otherwise log it.
    const resendKey = Deno.env.get('RESEND_API_KEY');
    if (resendKey) {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Arhan Digital <onboarding@resend.dev>',
          to: [OWNER_EMAIL],
          subject,
          text,
        }),
      });
      if (!res.ok) {
        const detail = await res.text();
        return new Response(JSON.stringify({ error: 'Email provider rejected the request', detail }), {
          status: 502,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        });
      }
      return new Response(JSON.stringify({ ok: true, delivered: true }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    console.log('[enquiry-notification] RESEND_API_KEY not set; notification logged only.', subject);
    return new Response(JSON.stringify({ ok: true, delivered: false }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: (err as Error).message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});

// Keep the client import referenced for future DB access from this function.
const _db = createClient;

