/*
# Create enquiries table for website contact form

1. New Tables
- `enquiries`
  - `id` (uuid, primary key, default gen_random_uuid())
  - `full_name` (text, not null) — visitor's full name
  - `business_name` (text, not null) — visitor's business name
  - `whatsapp` (text, not null) — WhatsApp number with country code
  - `email` (text, not null) — visitor's email address
  - `industry` (text, not null) — business industry
  - `service` (text, not null) — requested service
  - `budget` (text, not null, default 'Not sure yet') — optional budget estimate
  - `description` (text, not null) — project description
  - `status` (text, not null, default 'New') — lead status: New / Contacted / Demo Scheduled / Proposal Sent / Converted / Closed
  - `source` (text, not null, default 'website_contact_form') — where the enquiry came from
  - `created_at` (timestamptz, default now())
  - `updated_at` (timestamptz, default now())
2. Security
- Enable RLS on `enquiries`.
- Public visitors (anon + authenticated) may INSERT enquiries only — this is the contact form.
- Only the authenticated owner (the admin signed in via email/password) may SELECT, UPDATE or DELETE enquiries.
- Column-level INSERT grant for anon + authenticated so form fields are the only writable columns.
- Full grant for authenticated (owner) so the admin dashboard can manage leads; service_role grant for server-side functions.
- Index on created_at for the dashboard's recent-leads listing.
3. Notes
- The owner admin account is created out-of-band in Supabase Auth (no public signup).
- `updated_at` is maintained by trigger for accurate lead tracking.
*/

CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  business_name text NOT NULL,
  whatsapp text NOT NULL,
  email text NOT NULL,
  industry text NOT NULL,
  service text NOT NULL,
  budget text NOT NULL DEFAULT 'Not sure yet',
  description text NOT NULL,
  status text NOT NULL DEFAULT 'New',
  source text NOT NULL DEFAULT 'website_contact_form',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

CREATE INDEX IF NOT EXISTS enquiries_created_at_idx ON enquiries (created_at DESC);

-- Public: insert only, column-restricted (status/source/created_at use defaults)
GRANT INSERT (full_name, business_name, whatsapp, email, industry, service, budget, description) ON enquiries TO anon, authenticated;

-- Owner (authenticated admin): full management of leads
GRANT SELECT, UPDATE, DELETE ON enquiries TO authenticated;

-- Server-side functions (email notifications, exports)
GRANT SELECT, UPDATE ON enquiries TO service_role;

DROP POLICY IF EXISTS "Public can submit enquiries" ON enquiries;
CREATE POLICY "Public can submit enquiries"
ON enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Owner can view enquiries" ON enquiries;
CREATE POLICY "Owner can view enquiries"
ON enquiries FOR SELECT
TO authenticated
USING (true);

DROP POLICY IF EXISTS "Owner can update enquiries" ON enquiries;
CREATE POLICY "Owner can update enquiries"
ON enquiries FOR UPDATE
TO authenticated
USING (true)
WITH CHECK (true);

DROP POLICY IF EXISTS "Owner can delete enquiries" ON enquiries;
CREATE POLICY "Owner can delete enquiries"
ON enquiries FOR DELETE
TO authenticated
USING (true);

-- Maintain updated_at on lead status changes
CREATE OR REPLACE FUNCTION enquiries_touch_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS enquiries_touch_updated_at_trigger ON enquiries;
CREATE TRIGGER enquiries_touch_updated_at_trigger
BEFORE UPDATE ON enquiries
FOR EACH ROW
EXECUTE FUNCTION enquiries_touch_updated_at();
