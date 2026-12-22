import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { inr, packages, rates } from "@/data/pricing";

const db = supabase!;
const table = "agency_invoices";
const options = [...Object.entries(packages).map(([name, amount])=>({name,amount,monthly:false})),
 ...rates.map(([,name,amount,unit])=>({name,amount,monthly:unit==="month"})),
 {name:"Enterprise",amount:0,monthly:false}];
type Invoice = {id:string;client:string;business:string;service:string;total:number;percent:number;amount:number;stage:string;due:string;state:string;parent:string|null;link_id:string|null;link_url:string|null;payment_ref:string|null};
const ref = (row:Invoice) => "AD-"+row.id.replace(/-/g,"");
const date = (days=0)=>new Date(Date.now()+19800000+days*86400000).toISOString().slice(0,10);
const paid = (row:Invoice)=>["paid","manual"].includes(row.state);
async function api(action:string,id?:string){
 const token=(await db.auth.getSession()).data.session?.access_token;
 if(!token) throw Error("Sign in again.");
 const res=await fetch("/api/billing",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+token},body:JSON.stringify({action,id})});
 const data=await res.json();
 if(!res.ok)throw Error(data.error||"Check Razorpay before retrying.");
 return data;
}
export function Billing(){
 const [rows,setRows]=useState<Invoice[]>([]);
 const [ready,setReady]=useState(false);
 const [busy,setBusy]=useState(false);
 const [message,setMessage]=useState("");
 const [client,C]=useState(""),[business,B]=useState(""),[service,S]=useState(options[0].name);
 const [total,T]=useState(String(options[0].amount)),[percent,P]=useState("50"),[due,D]=useState(date(7));
 const [monthly,M]=useState(false);
 const amt=Math.round(Number(total)*100), pct=monthly?100:Number(percent), now=Math.round(amt*pct/100);
 async function refresh(){
   const {data,error}=await db.from(table).select("*").order("created_at",{ascending:false});
   if(error)throw Error("Could not read invoices. Refresh before retrying.");
   setRows(data||[]);
 }
 useEffect(()=>{
   refresh().catch(err=>setMessage(err.message));
   api("config").then(x=>setReady(x.ready===true)).catch(()=>setReady(false));
 },[]);
 async function run(task:()=>Promise<string>){
   if(busy)return;
   setBusy(true);setMessage("");
   try{const result=await task();await refresh();setMessage(result);}
   catch(err){setMessage(err instanceof Error?err.message:"Check the invoice before retrying.");}
   finally{setBusy(false);}
 }
 async function save(parent?:Invoice){
   const item=parent ? {client:parent.client,business:parent.business,service:parent.service,total:parent.total,percent:parent.percent,parent:parent.id,stage:"balance",due}
   : {client:client.trim(),business:business.trim(),service:service.trim(),total:amt,percent:pct,stage:monthly?"monthly":pct===100?"full":"advance",due};
   if(!item.client||!item.business||!item.service||due<date()||due>date(179))throw Error("Check names and choose a due date within 179 days.");
   if(!parent && (now<100 || (pct<100 && amt-now<100)))throw Error("Each payment must be at least ₹1.");
   const {error}=await db.from(table).insert(item);
   if(error)throw Error("Could not save. Refresh to check for an existing invoice.");
   if(!parent){C("");B("");}
   return "Saved as a draft. Check the amount before creating a link.";
 }
 async function update(row:Invoice,fields:Partial<Invoice>){
   const {error}=await db.from(table).update(fields).eq("id",row.id).eq("state",row.state).select("id").single();
   if(error)throw Error("Update failed. Check for duplicate references or refresh.");
   return "Saved.";
 }
 return <div className="space-y-6">
   <form className="panel space-y-5" data-edited={!!(client||business)} onSubmit={ev=>{ev.preventDefault();void run(()=>save());}}>
     <h2>New payment request</h2>
     <p className="text-sm text-slate-300">{ready?"Live keys detected. Verify each link before sharing.":"Manual mode. Use Razorpay Dashboard for links until live server credentials are connected."} No customer messages are sent automatically.</p>
     <div className="grid gap-4 sm:grid-cols-2">
       <label>Client name<input className="mt-1 block w-full" required maxLength={100} value={client} onChange={e=>C(e.target.value)}/></label>
       <label>Business<input className="mt-1 block w-full" required maxLength={120} value={business} onChange={e=>B(e.target.value)}/></label>
       <label>Starting price preset<select className="mt-1 block w-full" defaultValue="" onChange={e=>{
         const plan=options.find(p=>p.name===e.target.value);
         if(plan){S(plan.name);T(plan.amount?String(plan.amount):"");M(plan.monthly);P("50");}
       }}><option value="" disabled>Choose a preset</option>{options.map(o=><option key={o.name} value={o.name}>{o.name} · {o.amount?inr(o.amount*100):"Quote"}</option>)}</select></label>
       <label>Service or custom scope<input className="mt-1 block w-full" required maxLength={120} value={service} onChange={e=>S(e.target.value)}/></label>
       <label>Total agreed (₹)<input className="mt-1 block w-full" required type="number" min="1" max="1000000" step="0.01" value={total} onChange={e=>T(e.target.value)}/></label>
       <label>Collect now (%)<input className="mt-1 block w-full" type="number" min="1" max="100" required disabled={monthly} value={monthly?"100":percent} onChange={e=>P(e.target.value)}/></label>
       <label>Due date (IST)<input className="mt-1 block w-full" type="date" required min={date()} max={date(179)} value={due} onChange={e=>D(e.target.value)}/></label>
       <label className="self-center"><input type="checkbox" checked={monthly} onChange={e=>M(e.target.checked)}/> Monthly fee, prepaid once</label>
     </div>
     <p className="text-lg font-semibold">Due now {inr(now)} · Balance {inr(amt-now)}</p>
     <button disabled={busy} className="btn-primary">Save draft</button>
   </form>
   <div className="flex flex-wrap justify-between gap-4"><h2>Payment requests</h2><button disabled={busy} onClick={()=>run(async()=>"Updated")}>Refresh list</button></div>
   <p role="status" className="sticky top-2 z-10 rounded-xl bg-slate-900 p-3 text-sm text-amber-200">{busy?"Working…":message||"Use Check payment to refresh Razorpay status. Confirm refunds separately in Razorpay."}</p>
   {!rows.length && <p>No requests to display.</p>}
   {rows.map(row=><section className="panel space-y-3 break-words" key={row.id}>
     <div className="flex flex-wrap justify-between gap-3"><h2>{row.business} · {row.client}</h2><strong className="text-amber-200">{row.state==="manual"?"Paid · recorded manually":row.state} · {inr(row.amount)}</strong></div>
     <p>{row.service} · {row.stage} · Due {row.due} · Total {inr(row.total)}</p>
     <p className="text-sm text-slate-300">{ref(row)} {row.payment_ref}</p>
     {row.stage==="advance" && <p>Balance after advance {inr(row.total-row.amount)}</p>}
     <div className="flex flex-wrap items-center gap-4 text-sm text-indigo-200">
       {row.state==="cancelled" && !row.link_id && !row.link_url && <button disabled={busy} onClick={()=>run(()=>update(row,{state:"draft"}))}>Restore draft</button>}
       {row.state==="draft" && <>
         {ready && <button disabled={busy} className="btn-primary" onClick={()=>{if(confirm("Create a LIVE Razorpay link for "+inr(row.amount)+" for "+row.business+"?"))void run(async()=>{await api("create",row.id);return "Link created. Review before sharing.";});}}>Create Razorpay link</button>}
         <a href="https://dashboard.razorpay.com/" target="_blank" rel="noreferrer" className="underline">Open Razorpay Dashboard</a>
         <button disabled={busy} onClick={()=>{
           const url=prompt("Paste the private Razorpay link. Confirm the exact amount, reference and due date in Razorpay first.")?.trim();
           if(!url)return;
           if(!/^https:\/\/(?:rzp\.io(?:\.in)?|razorpay\.com)\/[a-zA-Z0-9_/-]+$/.test(url)){setMessage("Use an official Razorpay payment link.");return;}
           void run(()=>update(row,{link_url:url,state:"pending"}));
         }}>Attach manual link</button>
         <button disabled={busy} onClick={()=>{if(confirm("Discard this unsent draft?"))void run(()=>update(row,{state:"cancelled"}));}}>Discard draft</button>
       </>}
       {row.state==="pending" && row.link_url && <>
         <a className="underline" href={row.link_url} target="_blank" rel="noreferrer">Review link</a>
         <button disabled={busy} onClick={()=>run(async()=>{
           await navigator.clipboard.writeText("Hi "+row.client+", here is your Arhan Digital "+row.stage+" payment request for "+row.service+" at "+row.business+". Amount "+inr(row.amount)+", due "+row.due+". Reference "+ref(row)+". "+row.link_url);
           return "Payment message copied. Nothing sent.";
         })}>Copy payment message</button>
         {row.link_id ? <button disabled={busy} onClick={()=>run(async()=>{const result=await api("sync",row.id);return "Razorpay status: "+result.state;})}>Check payment</button> :
           <button disabled={busy} onClick={()=>{
             const value=prompt("Only after verifying full receipt of "+inr(row.amount)+" in Razorpay, enter its pay_ transaction ID.")?.trim();
             if(!value)return;
             if(!/^pay_[A-Za-z0-9]{8,32}$/.test(value)){setMessage("Invalid payment ID.");return;}
             void run(()=>update(row,{state:"manual",payment_ref:value}));
           }}>Record verified payment</button>}
       </>}
       {paid(row)&&row.stage==="advance"&&!rows.some(r=>r.parent===row.id)&&
        <button disabled={busy} onClick={()=>{if(confirm("Save a balance request for "+inr(row.total-row.amount)+" due "+due+"? Change the date above if needed."))void run(()=>save(row));}}>Prepare balance · due {due}</button>}
     </div>
   </section>)}
 </div>
}
