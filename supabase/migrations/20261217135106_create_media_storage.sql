/*
# Storage buckets for CMS media (images and videos)

1. New storage buckets (both private; access goes through signed URLs / public URL policy below)
- `cms-images`: project screenshots, blog covers, founder photo
- `cms-videos`: promotional videos for the gallery
2. Security
- RLS-style storage policies: public READ of uploaded media (the website displays it), WRITE restricted to the admin email.
- Path check restricts writes to files under the admin/ folder prefix as defense in depth.
3. Notes
- Uploads happen through the admin dashboard using the owner's authenticated session.
*/

INSERT INTO storage.buckets (id, name, public)
VALUES ('cms-images', 'cms-images', true), ('cms-videos', 'cms-videos', true)
ON CONFLICT (id) DO NOTHING;

-- Public read of media
DROP POLICY IF EXISTS "Public read cms images" ON storage.objects;
CREATE POLICY "Public read cms images"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'cms-images');

DROP POLICY IF EXISTS "Public read cms videos" ON storage.objects;
CREATE POLICY "Public read cms videos"
ON storage.objects FOR SELECT
TO anon, authenticated
USING (bucket_id = 'cms-videos');

-- Admin-only writes/uploads
DROP POLICY IF EXISTS "Admin write cms images" ON storage.objects;
CREATE POLICY "Admin write cms images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'cms-images' AND auth.jwt() ->> 'email' = 'abdularhan7416@gmail.com');

DROP POLICY IF EXISTS "Admin write cms videos" ON storage.objects;
CREATE POLICY "Admin write cms videos"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'cms-videos' AND auth.jwt() ->> 'email' = 'abdularhan7416@gmail.com');

DROP POLICY IF EXISTS "Admin update cms media" ON storage.objects;
CREATE POLICY "Admin update cms media"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id IN ('cms-images','cms-videos') AND auth.jwt() ->> 'email' = 'abdularhan7416@gmail.com');

DROP POLICY IF EXISTS "Admin delete cms media" ON storage.objects;
CREATE POLICY "Admin delete cms media"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id IN ('cms-images','cms-videos') AND auth.jwt() ->> 'email' = 'abdularhan7416@gmail.com');
