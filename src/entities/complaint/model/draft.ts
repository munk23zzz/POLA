import type { Draft } from "./types";
export const fresh = (): Draft => ({
  story: "",
  time: "",
  location: "",
  role: "",
  name: "",
  contact: "",
  photos: [],
  messages: [],
  source: "chat",
});

export function summary(d: Draft) {
  return d.story.trim() || "Belum ada cerita.";
}
