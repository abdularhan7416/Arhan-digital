/*
# Lock admin access to the verified owner email and remove first-user claiming

1. Removed
- `handle_first_admin_as_claimer()` and its trigger `on_auth_user_grant_first_admin` (first-user claim system) are dropped.
2. Modified functions
- `is_admin()`: now grants admin when the signed-in user's email is exactly abdularhan7416@gmail.com (verified email rule, no longer role metadata).
- `is_admin_claimed()`: reports whether the owner account exists in auth.users, so the admin page can decide between first-time setup and sign-in.
3. New security
- Trigger `enforce_admin_email` on auth.users: any signup attempt with a different email is rejected. Only abdularhan7416@gmail.com can ever create an account, which also makes password-reset emails safe (they can only be requested for that address).
4. Notes
- Enquiries RLS policies keep calling is_admin(), so lead management automatically follows the new email rule.
*/

DROP TRIGGER IF EXISTS on_auth_user_grant_first_admin ON auth.users;
DROP FUNCTION IF EXISTS handle_first_admin_as_claimer();

CREATE OR REPLACE FUNCTION is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SET search_path = public, auth
AS $$
SELECT auth.jwt() ->> 'email' = 'abdularhan7416@gmail.com';
$$;

CREATE OR REPLACE FUNCTION is_admin_claimed()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, auth
AS $$
SELECT EXISTS (
  SELECT 1 FROM auth.users
  WHERE email = 'abdularhan7416@gmail.com'
);
$$;

REVOKE EXECUTE ON FUNCTION is_admin_claimed() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION is_admin_claimed() TO anon, authenticated;

CREATE OR REPLACE FUNCTION enforce_admin_email()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, auth
AS $$
BEGIN
  IF NEW.email IS DISTINCT FROM 'abdularhan7416@gmail.com' THEN
    RAISE EXCEPTION 'Sign-up is restricted to the site owner.';
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_enforce_admin_email ON auth.users;
CREATE TRIGGER on_auth_user_enforce_admin_email
BEFORE INSERT ON auth.users
FOR EACH ROW
EXECUTE FUNCTION enforce_admin_email();
