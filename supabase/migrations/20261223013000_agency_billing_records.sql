create table public.agency_invoices (
 id uuid primary key default gen_random_uuid(),
 created_at timestamptz not null default now(),
 client text not null check (length(trim(client)) between 1 and 100),
 business text not null check(length(trim(business)) between 1 and 120),
 service text not null check(length(trim(service)) between 1 and 120),
 total integer not null check(total between 100 and 100000000),
 percent integer not null check(percent between 1 and 100),
 due date not null,
 stage text not null check(stage in ('advance','full','monthly','balance')),
 parent uuid unique references public.agency_invoices(id),
 amount integer generated always as (case when stage='balance' then total-round(total::numeric*percent/100)::int else round(total::numeric*percent/100)::int end) stored,
 link_id text unique, link_url text unique, payment_ref text unique,
 state text not null default 'draft' check(state in ('draft','pending','paid','expired','cancelled','manual')),
 check(amount>=100),
 check((stage='balance')=(parent is not null)),
 check((stage in ('monthly','full'))=(percent=100)),
 check(state<>'manual' or payment_ref is not null)
);
alter table public.agency_invoices enable row level security;
revoke all on public.agency_invoices from anon, authenticated, public;
grant select,insert on public.agency_invoices to authenticated;
grant update(link_id,link_url,state,payment_ref) on public.agency_invoices to authenticated;
do $$ declare owner_uuid uuid; begin
select id into strict owner_uuid from auth.users where email='abdularhan7416@gmail.com' and email_confirmed_at is not null;
execute format('create policy invoice_owner on public.agency_invoices for all to authenticated using ((select auth.uid())=%L::uuid and (select public.is_admin())) with check ((select auth.uid())=%L::uuid and (select public.is_admin()))',owner_uuid,owner_uuid);
end $$;