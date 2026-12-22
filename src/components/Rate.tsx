import { price, rates } from "@/data/pricing";
export function Rate({slug, detail=false}:{slug:string;detail?:boolean}) {
  const items = rates.filter(r=>r[0]===slug);
  if (!items.length) return null;
  return <div className="mt-4 max-w-2xl space-y-3">{items.map(([,name,amount,unit,scope])=>
    <div key={name}><p className="font-semibold text-[#F2C993]">{items.length>1 || slug==="business-automation" ? name+" from " : "From "}{price(amount,unit)}</p>
    {detail && <p className="mt-1 leading-7 text-white/80">{scope}</p>}</div>)}
    {detail && items[0][3]==="setup" && <p className="text-sm leading-6 text-white/80">Optional support costs ₹1,999/month per channel for monitoring, troubleshooting and minor edits. New flows, messaging and platform charges are separate.</p>}
  </div>
}