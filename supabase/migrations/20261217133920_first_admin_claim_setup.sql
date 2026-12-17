/*
# One-time admin claim for Arhan Digital owner

1. New functions
- `is_admin_claimed()` (SECURITY DEFINER): returns true if any auth user already holds the admin role. Lets the site decide whether first-time setup is still available.
- `handle_first_admin_as_claimer()` (SECURITY DEFINER, trigger on auth.users): when a new auth user is created and NO user has the admin role yet, that first user is granted `app_metadata.role = 'admin'`. Every later signup does not receive the role.
2. Security changes
- app_metadata is server-side metadata that users cannot edit themselves, so the admin role cannot be self-assigned after the first claim.
- Enquiries RLS (previous migration) checks `is_admin()` which reads this role.
- EXECUTE on `is_admin_claimed()` granted to anon + authenticated (it only exposes whether setup is done).
3. Notes
- The owner sets their own email + password once in the /admin first-time setup screen. No public admin creation afterwards.
*/

CREATE OR REPLACE FUNCTION is_admin_claimed()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, auth
AS $$
SELECT EXISTS (
  SELECT 1 FROM auth.users
  WHERE (raw_app_meta_data ->> 'role') = 'admin'
);
$$;

REVOKE EXECUTE ON FUNCTION is_admin_claimed() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION is_admin_claimed() TO anon, authenticated;

CREATE OR REPLACE FUNCTION handle_first_admin_as_claimer()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth
AS $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM auth.users
    WHERE (raw_app_meta_data ->> 'role') = 'admin'
  ) THEN
    UPDATE auth.users
    SET raw_app_meta_data = COALESCE(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
    WHERE id = NEW.id;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_grant_first_admin ON auth.users;
CREATE TRIGGER on_auth_user_grant_first_admin
AFTER INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION handle_first_admin_as_claimer();
