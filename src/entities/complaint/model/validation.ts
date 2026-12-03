import type { Draft } from "./types";
export function validate(d: Draft) {
  const e: Record<string, string> = {};
  if (!d.story.trim()) e.story = "Tuliskan cerita singkat sebelum melanjutkan.";
  return e;
}

export function photoError(file: { type: string; size: number }, count: number) {
  if (count >= 5) return "Maksimal 5 foto.";
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type))
    return "Gunakan foto JPEG, PNG, atau WebP.";
  if (file.size > 10 * 1024 * 1024) return "Ukuran foto maksimal 10 MB.";
  return "";
}
