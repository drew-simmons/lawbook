export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
export const ALLOWED_IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp"];

export function canUpload(file: { size: number; type: string }): boolean {
  return file.size <= MAX_UPLOAD_BYTES && ALLOWED_IMAGE_TYPES.includes(file.type);
}
