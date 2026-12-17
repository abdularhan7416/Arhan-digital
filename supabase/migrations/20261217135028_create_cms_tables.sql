/*
# CMS tables: blog posts, portfolio projects, services, packages, testimonials, media, site settings

1. New Tables (all owner-managed content for the admin dashboard)
- `blog_posts`: id, slug (unique), title, meta_description, category, excerpt, content (markdown-ish sections as jsonb), author, reading_time, published boolean, published_at, cover_image (storage path), created_at, updated_at
- `portfolio_projects`: id, slug (unique), name, category, industry, description, features (jsonb array), url, image (storage path), display_order int, created_at, updated_at
- `services`: id, slug (unique), number, name, short_name, description, long_description, features jsonb, tools jsonb, benefits jsonb, use_cases jsonb, deliverables jsonb, faqs jsonb, whatsapp_note, display_order, created_at, updated_at
- `packages`: id, slug (unique), name, ideal, features jsonb, featured boolean, display_order, created_at, updated_at
- `testimonials`: id, name, role, company, quote, rating int, approved boolean default false, created_at — stays hidden from the site until approved by the owner
- `media_assets`: id, kind ('image'|'video'), title, storage_path, url, created_at — registry of uploaded media
- `site_settings`: single-row (id=1) editable config: site_url, contact email/whatsapp/location, social links jsonb, default SEO title/description, n8n webhook url, ga4 id
2. Security
- RLS enabled on all tables.
- Public (anon): SELECT only on published/approved content and on site_settings; no write access.
- Admin (email = abdularhan7416@gmail.com via is_admin()): full SELECT/INSERT/UPDATE/DELETE.
- Grants match policies: anon gets SELECT; authenticated (owner) gets full CRUD; service_role full access.
3. Notes
- jsonb columns keep flexible lists (features, FAQs) simple to edit from the dashboard.
- The frontend falls back to built-in data files when a table is empty, so current content remains the default.
*/

CREATE TABLE IF NOT EXISTS blog_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  meta_description text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT '',
  excerpt text NOT NULL DEFAULT '',
  content jsonb NOT NULL DEFAULT '[]'::jsonb,
  author text NOT NULL DEFAULT 'Syed Abdul Rahman',
  reading_time text NOT NULL DEFAULT '5 min read',
  published boolean NOT NULL DEFAULT false,
  published_at timestamptz,
  cover_image text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS portfolio_projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  category text NOT NULL DEFAULT 'Websites',
  industry text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  features jsonb NOT NULL DEFAULT '[]'::jsonb,
  url text NOT NULL DEFAULT '',
  image text,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  number text NOT NULL DEFAULT '',
  name text NOT NULL,
  short_name text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  long_description text NOT NULL DEFAULT '',
  features jsonb NOT NULL DEFAULT '[]'::jsonb,
  tools jsonb NOT NULL DEFAULT '[]'::jsonb,
  benefits jsonb NOT NULL DEFAULT '[]'::jsonb,
  use_cases jsonb NOT NULL DEFAULT '[]'::jsonb,
  deliverables jsonb NOT NULL DEFAULT '[]'::jsonb,
  faqs jsonb NOT NULL DEFAULT '[]'::jsonb,
  whatsapp_note text,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS packages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  ideal text NOT NULL DEFAULT '',
  features jsonb NOT NULL DEFAULT '[]'::jsonb,
  featured boolean NOT NULL DEFAULT false,
  display_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text NOT NULL DEFAULT '',
  company text NOT NULL DEFAULT '',
  quote text NOT NULL,
  rating integer NOT NULL DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  approved boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS media_assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  kind text NOT NULL CHECK (kind IN ('image', 'video')),
  title text NOT NULL DEFAULT '',
  storage_path text NOT NULL,
  url text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS site_settings (
  id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  site_url text NOT NULL DEFAULT 'https://arhandigital.com',
  contact_email text NOT NULL DEFAULT 'abdularhan7416@gmail.com',
  contact_whatsapp text NOT NULL DEFAULT '916305276876',
  contact_location text NOT NULL DEFAULT 'Hyderabad, Telangana, India',
  social_links jsonb NOT NULL DEFAULT '{}'::jsonb,
  seo_title text NOT NULL DEFAULT 'Arhan Digital | AI Automation & Web Design Hyderabad',
  seo_description text NOT NULL DEFAULT 'Explore WhatsApp automation, website development, SEO, AI videos and digital marketing services in Hyderabad. Get a free business demo from Arhan Digital.',
  n8n_webhook_url text NOT NULL DEFAULT '',
  ga4_measurement_id text NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

-- Public read of published content only
CREATE POLICY "Public can read published posts" ON blog_posts
FOR SELECT TO anon, authenticated USING (published = true);
CREATE POLICY "Admin full blog access" ON blog_posts
FOR ALL TO authenticated USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Public can read projects" ON portfolio_projects
FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admin full project access" ON portfolio_projects
FOR ALL TO authenticated USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Public can read services" ON services
FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admin full service access" ON services
FOR ALL TO authenticated USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Public can read packages" ON packages
FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admin full package access" ON packages
FOR ALL TO authenticated USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Public can read approved testimonials" ON testimonials
FOR SELECT TO anon, authenticated USING (approved = true);
CREATE POLICY "Admin full testimonial access" ON testimonials
FOR ALL TO authenticated USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Admin full media access" ON media_assets
FOR ALL TO authenticated USING (is_admin()) WITH CHECK (is_admin());

CREATE POLICY "Anyone can read site settings" ON site_settings
FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admin can update settings" ON site_settings
FOR UPDATE TO authenticated USING (is_admin()) WITH CHECK (is_admin());

-- Grants
GRANT SELECT ON blog_posts, portfolio_projects, services, packages, testimonials, media_assets, site_settings TO anon, authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON blog_posts, portfolio_projects, services, packages, testimonials, media_assets, site_settings TO authenticated;
GRANT SELECT, INSERT, UPDATE, DELETE ON blog_posts, portfolio_projects, services, packages, testimonials, media_assets, site_settings TO service_role;

-- updated_at maintenance
CREATE OR REPLACE FUNCTION cms_touch_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS blog_posts_touch ON blog_posts;
CREATE TRIGGER blog_posts_touch BEFORE UPDATE ON blog_posts
FOR EACH ROW EXECUTE FUNCTION cms_touch_updated_at();

DROP TRIGGER IF EXISTS portfolio_projects_touch ON portfolio_projects;
CREATE TRIGGER portfolio_projects_touch BEFORE UPDATE ON portfolio_projects
FOR EACH ROW EXECUTE FUNCTION cms_touch_updated_at();

DROP TRIGGER IF EXISTS services_touch ON services;
CREATE TRIGGER services_touch BEFORE UPDATE ON services
FOR EACH ROW EXECUTE FUNCTION cms_touch_updated_at();

DROP TRIGGER IF EXISTS packages_touch ON packages;
CREATE TRIGGER packages_touch BEFORE UPDATE ON packages
FOR EACH ROW EXECUTE FUNCTION cms_touch_updated_at();

DROP TRIGGER IF EXISTS site_settings_touch ON site_settings;
CREATE TRIGGER site_settings_touch BEFORE UPDATE ON site_settings
FOR EACH ROW EXECUTE FUNCTION cms_touch_updated_at();
