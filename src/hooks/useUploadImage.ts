import { createClient } from "../lib/config/supabase/client";

export async function uploadImageToSupabase({
  file,
  ref_id,
  path,
  onProgress,
  oldImageUrl,
}: {
  file: File;
  ref_id: number;
  onProgress?: (progress: number) => void;
  oldImageUrl?: string | null;
  path: "novel_cover" | "users/profile";
}): Promise<{ url?: string; path?: string; error?: string }> {
  const supabase = createClient();
  const bucketName = "fiksi-storage"; // Sesuaikan nama bucket di sini
  const filePath = `${path}/${ref_id}_${Date.now()}_${file.name}`;

  // console.log("🚀 ~ file:", file);
  // 1. Hapus file lama jika URL lama berasal dari bucket ini
  if (
    oldImageUrl &&
    oldImageUrl.startsWith(
      `https://wqgqemtxsjdswlmhhjpj.supabase.co/storage/v1/object/public/${bucketName}/`
    )
  ) {
    const oldPath = oldImageUrl.replace(
      `https://wqgqemtxsjdswlmhhjpj.supabase.co/storage/v1/object/public/${bucketName}/`,
      ""
    );

    const { error: deleteError } = await supabase.storage
      .from(bucketName)
      .remove([oldPath]);

    if (deleteError) {
      console.warn("⚠️ Gagal menghapus file lama:", deleteError.message);
      // tidak perlu return, lanjut upload saja
    }
  }

  // 2. Upload file baru
  const { data, error } = await supabase.storage
    .from(bucketName)
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: true,
    });

  if (error) {
    console.error("❌ Gagal upload:", error);
    return { error: error.message };
  }

  const { data: publicURL } = supabase.storage
    .from(bucketName)
    .getPublicUrl(filePath);

  return { url: publicURL.publicUrl, path: filePath };
}
