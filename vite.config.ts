import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
export default defineConfig({
  // GitHub Pages memakai subpath; lokal tetap "/".
  base: process.env.VITE_BASE ?? "/",
  resolve: { alias: { "@": new URL("./src", import.meta.url).pathname } },
  plugins: [react()],
  test: { include: ["src/**/*.test.ts"] },
});
