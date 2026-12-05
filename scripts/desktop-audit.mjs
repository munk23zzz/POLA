// Desktop audit: screenshot key routes at common desktop widths.
// Run: node scripts/desktop-audit.mjs
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const BASE = process.env.BASE || "http://127.0.0.1:5190";
const OUT = "docs/qa-dua-peran/screens/desktop-audit";
const widths = [
  [1920, 1080],
  [1600, 900],
  [1440, 900],
  [1366, 768],
  [1280, 800],
  [1024, 768],
];
const userRoutes = [
  ["home", "/user"],
  ["chat", "/user/chat"],
  ["form", "/user/lapor/formulir"],
  ["riwayat", "/user/riwayat"],
  ["bantuan", "/user/bantuan"],
];
const adminRoutes = [
  ["admin", "/petugas"],
  ["admin-detail", "/petugas/aduan/POLA-2026"],
  ["admin-audit", "/petugas/audit"],
  ["admin-sop", "/petugas/sop"],
];

mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
  args: ["--no-sandbox"],
});

for (const [w, h] of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h } });
  const page = await ctx.newPage();
  for (const [name, route] of userRoutes) {
    await page.goto(BASE + route, { waitUntil: "networkidle" });
    await page.waitForTimeout(500);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    await page.screenshot({ path: `${OUT}/${name}-${w}.png` });
    console.log(name, w, "overflow", overflow);
  }
  // staff session
  await page.goto(BASE + "/petugas", { waitUntil: "networkidle" });
  const demo = page.getByRole("button", { name: "Masuk ke ruang petugas" });
  if (await demo.count()) {
    await demo.first().click();
    await page.waitForTimeout(700);
  }
  for (const [name, route] of adminRoutes) {
    await page.goto(BASE + route, { waitUntil: "networkidle" });
    await page.waitForTimeout(500);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    await page.screenshot({ path: `${OUT}/${name}-${w}.png` });
    console.log(name, w, "overflow", overflow);
  }
  await ctx.close();
}
await browser.close();
console.log("done");
