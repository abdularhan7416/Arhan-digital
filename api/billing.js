import { readFileSync } from 'node:fs';
import { parseEnv } from 'node:util';
import { createClient } from '@supabase/supabase-js';

export default async function handler(req,res) {
  res.setHeader('Cache-Control','private, no-store');
  const fail = (message,code=400)=>res.status(code).json({error:message});
  if(req.method !== 'POST') return fail('POST required',405);
  const auth=req.headers.authorization || '';
  if(!auth.startsWith('Bearer ')) return fail('Sign in again',401);
  try {
    const env=parseEnv(readFileSync(process.cwd()+'/.env.production','utf8'));
    const db=createClient(env.VITE_SUPABASE_URL,env.VITE_SUPABASE_PUBLISHABLE_KEY,{
      global:{headers:{Authorization:auth}},auth:{persistSession:false,autoRefreshToken:false}
    });
    const {data:{user}}=await db.auth.getUser(auth.slice(7));
    if(!user?.email_confirmed_at || user.email!=='abdularhan7416@gmail.com' || (await db.rpc('is_admin')).data!==true) return fail('Owner access required',403);
    const key=process.env.RAZORPAY_KEY_ID, secret=process.env.RAZORPAY_KEY_SECRET;
    const ready=!!(key?.startsWith('rzp_live_') && secret && process.env.VERCEL_ENV==='production');
    const {action,id}=req.body || {};
    if(action==='config') return res.json({ready});
    if(!ready) return fail('Live Razorpay keys are missing. Use the manual dashboard option.',503);
    if(!['create','sync'].includes(action) || !/^[a-f0-9-]{36}$/.test(id)) return fail('Invalid invoice request');
    const {data:row}=await db.from('agency_invoices').select('*').eq('id',id).single();
    if(!row) return fail('Invoice unavailable',404);
    if(row.stage==='balance'){
      const {data:p}=await db.from('agency_invoices').select('*').eq('id',row.parent).single();
      if(!p || p.stage!=='advance'|| !['paid','manual'].includes(p.state)||p.total!==row.total||p.amount+row.amount!==row.total||p.business!==row.business||p.service!==row.service) return fail('Confirm the matching advance first.');
    }
    const ref='AD-'+id.replaceAll('-','');
    const creating=action==='create';
    if(creating && (row.state!=='draft'||row.link_url||row.link_id)) return fail('Refresh invoices before creating another link.');
    if(!creating && !/^plink_[a-zA-Z0-9]+$/.test(row.link_id||'')) return fail('No automatic link to check.');
    const expiry=Math.floor(Date.parse(row.due+'T23:59:59+05:30')/1000);
    if(creating && (expiry<Date.now()/1000+901 || expiry>Date.now()/1000+180*86400)) return fail('Use a due date within 180 days and at least 16 minutes away.');
    const response=await fetch('https://api.razorpay.com/v1/payment_links'+(creating?'':'/'+row.link_id),{
      method:creating?'POST':'GET',signal:AbortSignal.timeout(12000),
      headers:{Authorization:'Basic '+Buffer.from(key+':'+secret).toString('base64'),'Content-Type':'application/json'},
      body:creating?JSON.stringify({amount:row.amount,currency:'INR',accept_partial:false,reference_id:ref,expire_by:expiry,
        description:'Arhan Digital - '+row.service+' ('+row.stage+')',notify:{sms:false,email:false},reminder_enable:false}):undefined
    });
    if(!response.ok) return fail('Check the Razorpay dashboard for this reference and verify your credentials before retrying.',502);
    const link=await response.json();
    if(link.reference_id!==ref || link.amount!==row.amount || link.currency!=='INR' || link.accept_partial!==false ||
       !/^plink_[a-zA-Z0-9]+$/.test(link.id) || (!creating && link.id!==row.link_id) ||
       !/^https:\/\/(rzp\.io|rzp\.io\.in|razorpay\.com)\//.test(link.short_url)) return fail('Link mismatch. Check Razorpay before sharing.',409);
    const state=link.status==='paid' && link.amount_paid===row.amount?'paid':link.status==='created'?'pending':link.status;
    if(!['pending','expired','cancelled','paid'].includes(state) || (state==='paid' && link.amount_paid!==row.amount)) return fail('Check payment in Razorpay.');
    const {error}=await db.from('agency_invoices').update({link_id:link.id,link_url:link.short_url,state}).eq('id',id).eq('state',row.state).select('id').single();
    if(error) return fail('Refresh and check Razorpay by invoice reference before retrying.',409);
    return res.json({state});
  } catch {return fail('Could not confirm the result. Check Razorpay by invoice reference before retrying.',502);}
}
