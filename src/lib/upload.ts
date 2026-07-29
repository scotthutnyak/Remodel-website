import { put } from "@vercel/blob";
import type { UploadedFile } from "@/lib/submissions/schema";

const MAX_FILE_BYTES = 15 * 1024 * 1024; // 15MB
const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "application/pdf",
]);

export async function uploadSubmissionFiles(files: File[]): Promise<UploadedFile[]> {
  const validFiles = files.filter((f) => f.size > 0);
  if (validFiles.length === 0) return [];

  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    console.warn("BLOB_READ_WRITE_TOKEN not set — skipping file uploads.");
    return [];
  }

  const uploads: UploadedFile[] = [];

  for (const file of validFiles) {
    if (file.size > MAX_FILE_BYTES) continue;
    if (file.type && !ALLOWED_TYPES.has(file.type)) continue;

    const blob = await put(`submissions/${Date.now()}-${file.name}`, file, {
      access: "public",
      addRandomSuffix: true,
    });

    uploads.push({ url: blob.url, filename: file.name, size: file.size });
  }

  return uploads;
}
