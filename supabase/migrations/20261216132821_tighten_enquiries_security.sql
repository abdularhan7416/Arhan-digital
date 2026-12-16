/*
# Tighten enquiries security: fixed search_path and single-admin policy

1. Modified functions
- `enquiries_touch_updated_at`: now runs with a fixed search_path to remove the mutable-search-path linter warning.
2. Security changes
- Added an `is_admin()` helper that reads the signed-in user's `app_metadata.role` (server-set metadata, not user-editable).
- Restricted the owner SELECT / UPDATE / DELETE policies on `enquiries` to `is_admin() = true`, so only the designated admin account can manage leads.
- Public INSERT stays limited to the form columns (status and source use server-side defaults).
3. Notes
- The admin role flag is set in auth app_metadata by a server-side update after the owner account is created; it cannot be set by the user.
*/

CREATE OR REPLACE FUNCTION enquiries_touch_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SET search_path = public, auth
AS $$
SELECT
  COALESCE(
    auth.jwt() -> 'app_metadata' ->> 'role' = 'admin',
    false
  );
$$;

REVOKE EXECUTE ON FUNCTION is_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION is_admin() TO authenticated;

DROP POLICY IF EXISTS "Owner can view enquiries" ON enquiries;
CREATE POLICY "Owner can view enquiries"
ON enquiries FOR SELECT
TO authenticated
USING (is_admin());

DROP POLICY IF EXISTS "Owner can update enquiries" ON enquiries;
CREATE POLICY "Owner can update enquiries"
ON enquiries FOR UPDATE
TO authenticated
USING (is_admin())
WITH CHECK (is_admin());

DROP POLICY IF EXISTS "Owner can delete enquiries" ON enquiries;
CREATE POLICY "Owner can delete enquiries"
ON enquiries FOR DELETE
TO authenticated
USING (is_admin());

DROP POLICY IF EXISTS "Public can submit enquiries" ON enquiries;
CREATE POLICY "Public can submit enquiries"
ON enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (
  full_name IS NOT NULL
  AND business_name IS NOT NULL
  AND whatsapp IS NOT NULL
  AND email IS NOT NULL
  AND industry IS NOT NULL
  AND service IS NOT NULL
  AND description IS NOT NULL
  AND status = 'New'
  AND source = 'website_contact_form'
);
