import type { SupabaseClient } from "@supabase/supabase-js";

export const IMAGE_BUCKET = "products";

const MAX_BYTES = 5 * 1024 * 1024;

const ACCEPTED: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};

export function validateImage(file: File): string | null {
  if (!ACCEPTED[file.type]) return "Use uma imagem JPG, PNG, WebP ou AVIF.";
  if (file.size > MAX_BYTES) return "A imagem passa de 5 MB. Envie uma menor.";
  return null;
}

export async function uploadProductImage(
  supabase: SupabaseClient,
  file: File,
): Promise<string> {
  const invalid = validateImage(file);
  if (invalid) throw new Error(invalid);

  const ext = ACCEPTED[file.type];
  const path = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}.${ext}`;

  const { error } = await supabase.storage
    .from(IMAGE_BUCKET)
    .upload(path, file, { cacheControl: "31536000", upsert: false });

  if (error) throw new Error(error.message);

  const { data } = supabase.storage.from(IMAGE_BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

export async function removeProductImage(
  supabase: SupabaseClient,
  url: string,
): Promise<void> {
  const marker = "/storage/v1/object/public/products/";
  const index = url.indexOf(marker);
  if (index === -1) return;
  const path = url.slice(index + marker.length).split("?")[0];
  await supabase.storage.from(IMAGE_BUCKET).remove([path]);
}
