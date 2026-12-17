import { supabase } from '@/lib/supabaseClient';

export type MediaKind = 'image' | 'video';

export interface UploadedMedia {
  path: string;
  url: string;
}

/**
 * Uploads a file to the CMS storage buckets. Requires the owner's session.
 * Returns the public URL for the uploaded file.
 */
export async function uploadMedia(file: File, kind: MediaKind): Promise<UploadedMedia> {
  if (!supabase) throw new Error('Storage is not connected yet.');
  const bucket = kind === 'image' ? 'cms-images' : 'cms-videos';
  const ext = file.name.split('.').pop() ?? 'bin';
  const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error } = await supabase.storage.from(bucket).upload(path, file, {
    cacheControl: '3600',
    upsert: false,
  });
  if (error) throw new Error(error.message);

  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return { path, url: data.publicUrl };
}

export async function deleteMedia(kind: MediaKind, path: string): Promise<void> {
  if (!supabase) return;
  const bucket = kind === 'image' ? 'cms-images' : 'cms-videos';
  await supabase.storage.from(bucket).remove([path]);
}
