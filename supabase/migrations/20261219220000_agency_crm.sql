alter table public.enquiries
 add column if not exists notes text,
 add column if not exists follow_up_at date,
 add column if not exists revenue_amount numeric,
 add column if not exists confirmed_inr numeric(12,2) not null default 0 check (confirmed_inr>=0),
 add column if not exists channel text not null default 'Unknown';
grant insert(channel) on public.enquiries to anon, authenticated;
drop policy if exists "Protect internal CRM fields on submission" on public.enquiries;
create policy "Protect internal CRM fields on submission" on public.enquiries as restrictive for insert to anon, authenticated
with check (notes is null and follow_up_at is null and revenue_amount is null and confirmed_inr=0 and status='New'
and channel in ('Unknown','Google Ads','Google organic','Instagram','WhatsApp','Direct','Referral')
and length(description) between 10 and 3000 and length(full_name) between 1 and 120 and length(business_name) between 1 and 180
and length(email) between 3 and 254 and length(whatsapp) between 10 and 32
and length(industry)<=120 and length(service)<=120 and coalesce(length(budget),0)<=120);
alter policy "Public can read published posts" on public.blog_posts using (published and (published_at is null or published_at<=now()));
alter table public.blog_posts add column if not exists seo_title text;
notify pgrst, 'reload schema';
