import { useEffect, useState, type FormEvent } from 'react';
import { supabase } from '@/lib/supabaseClient';

const collections = {
  blog_posts: ['title','slug','category','excerpt','meta_description','cover_image','author','reading_time','content','published'],
  portfolio_projects: ['name','slug','category','industry','description','url','image','features','display_order'],
  packages: ['name','slug','ideal','features','display_order','featured'],
  testimonials: ['name','role','company','quote','rating','approved']
};
type Table = keyof typeof collections;
type Row = Record<string,unknown> & {id?:string};
const box='block w-full rounded-xl border border-white/20 bg-[#101522] p-3 text-white';
const label=(s:string)=>s.replaceAll('_',' ');
export function ContentEditor(){
  const [table,setTable]=useState<Table>('blog_posts');
  return <section className="text-white">
    <div className="mb-6 flex flex-wrap gap-2">{(Object.keys(collections) as Table[]).map(t=>
      <button key={t} onClick={()=>setTable(t)} aria-pressed={t===table} className={'rounded-lg px-4 py-2 capitalize '+(t===table?'bg-brand-500':'bg-white/10')}>{label(t)}</button>)}</div>
    <Collection key={table} table={table}/>
  </section>
}
function Collection({table}:{table:Table}){
  const [rows,setRows]=useState<Row[]>([]);
  const [row,setRow]=useState<Row|null>(null);
  const [notice,setNotice]=useState('');
  const [busy,setBusy]=useState(true);
  const [revision,refresh]=useState(0);
  useEffect(()=>{
    let active=true;
    supabase!.from(table).select('*').order('created_at',{ascending:false}).then(({data,error})=>{
      if(!active)return;
      if(error)setNotice('Unable to load content. Check your owner access.');
      else setRows(data??[]);
      setBusy(false);
    });
    return ()=>{active=false};
  },[table,revision]);
  async function save(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    if(!row||busy)return;
    const form=new FormData(e.currentTarget);
    const values:Row={};
    for(const key of collections[table]){
      const raw=String(form.get(key)??'').trim();
      if(['approved','published','featured'].includes(key))values[key]=form.has(key);
      else if(key==='features')values[key]=raw.split('\n').map(s=>s.trim()).filter(Boolean);
      else if(key==='content'){
        values.content=raw.split(/^## +/m).filter(s=>s.trim()).map((s,i)=>{
          const [heading,...lines]=s.trim().split('\n');
          return {heading,id:'section-'+(i+1),body:lines.map(s=>s.trim()).filter(Boolean)};
        });
        if(!raw.startsWith('## ') || !(values.content as {body:string[]}[]).every(s=>s.body.length))return setNotice('Start each section with ## Heading followed by the text on a new line.');
      }else if(['rating','display_order'].includes(key))values[key]=Number(raw);
      else if(['url','image','cover_image'].includes(key)&&raw&&!raw.startsWith('https://'))return setNotice('Use a secure https:// link.');
      else values[key]=raw;
    }
    if(values.published&&!row.published_at)values.published_at=new Date().toISOString();
    setBusy(true);
    const query=supabase!.from(table);
    const {error}=await (row.id?query.update(values).eq('id',row.id):query.insert(values)).select('id').single();
    if(error){setBusy(false);setNotice(error.code==='23505'?'This slug already exists. Choose another.':'Save failed. Check the fields and owner permissions.');return;}
    setNotice('Saved. Refresh the public page to see published changes.');
    setRow(null);refresh(n=>n+1);
  }
  return <div className="rounded-2xl border border-white/15 p-5">
    <p role="status" className="mb-4 text-brand-200">{busy?'Working…':notice}</p>
    {!row?<><button disabled={busy} className="btn-primary" onClick={()=>{setNotice('');setRow({rating:5,display_order:0,author:'Syed Abdul Rahman',reading_time:'5 min read',category:table==='portfolio_projects'?'Websites':''})}}>Add new</button>
      {rows.map(r=><div key={r.id} className="flex items-center justify-between gap-3 border-b border-white/10 py-4"><span>{String(r.title||r.name)} {r.published===false?' · Draft':r.approved===false?' · Hidden':''}</span>
      <button className="btn-secondary" disabled={busy} onClick={()=>{setNotice('');setRow(r)}}>Edit</button></div>)}</>:
      <form onSubmit={save} className="space-y-4">
        {collections[table].map(k=>{
          const value=row[k];
          const initial=k==='content'&&Array.isArray(value)?value.map(s=>'## '+s.heading+'\n'+s.body.join('\n')).join('\n\n'):Array.isArray(value)?value.join('\n'):String(value??'');
          return <label className="block" key={k}><span className="mb-1 block capitalize">{label(k)}</span>
          {['approved','published','featured'].includes(k)?<input className="h-5 w-5" type="checkbox" name={k} defaultChecked={!!value}/>:
          ['content','features','quote','excerpt','description','meta_description'].includes(k)?<>
          {k==='content'&&<small>Start each section with ## Heading on its own line. Write one paragraph per line below it.</small>}
          {k==='features'&&<small>One feature per line</small>}
          <textarea name={k} className={box} rows={k==='content'?12:3} required={['quote','content'].includes(k)} defaultValue={initial}/></>:
          <input name={k} className={box} defaultValue={initial} required={['title','name','slug','url'].includes(k)} pattern={k==='slug'?'[a-z0-9]+(-[a-z0-9]+)*':undefined} placeholder={k==='slug'?'example-page-name':''} type={['url','image','cover_image'].includes(k)?'url':['rating','display_order'].includes(k)?'number':'text'} min={k==='rating'?1:undefined} max={k==='rating'?5:undefined}/>}</label>
        })}
        <div className="flex gap-3"><button className="btn-primary" disabled={busy}>Save changes</button><button type="button" className="btn-secondary" disabled={busy} onClick={()=>{setRow(null);setNotice('')}}>Cancel</button></div>
      </form>}
  </div>
}
