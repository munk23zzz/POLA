// Tangkapan verifikasi theme pass. Jalankan dev server lalu:
//   POLA_URL=http://127.0.0.1:5193 node scripts/theme-shots.mjs
// Hasil ditulis ke docs/refs/theme-pass/ dan ringkasan luapan ke stdout.
import { chromium } from "@playwright/test";
import fs from "node:fs";

const BASE = process.env.POLA_URL ?? "http://127.0.0.1:5193";
const OUT = "docs/qa-dua-peran/screens/theme-shots";
fs.mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({ args: ["--no-sandbox"] });
const results = { shots: [], overflow: [] };

async function ctx(w, h) {
  return browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
}

async function shot(page, name) {
  await page.screenshot({ path: `${OUT}/${name}.png` });
  results.shots.push(`${name}.png`);
}

async function overflow(page, label) {
  const v = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    cw: document.documentElement.clientWidth,
    iw: innerWidth,
  }));
  results.overflow.push({ label, ...v, ok: v.sw <= v.iw });
}

async function userPages(w, h, tag) {
  const c = await ctx(w, h);
  const page = await c.newPage();
  await page.goto(BASE + "/user/chat");
  await page.waitForTimeout(700);
  await shot(page, `chat-${tag}`);
  await overflow(page, `chat ${tag}`);
  await c.close();
}

await userPages(1440, 900, "1440");
await userPages(1024, 768, "1024");
await userPages(390, 844, "390");

// chat with a real exchange (user + assistant bubbles)
{
  const c = await ctx(1440, 900);
  const page = await c.newPage();
  await page.goto(BASE + "/user/chat");
  await page.getByLabel("Pesan Anda").fill("Saya mengalami perundungan di grup kelas sejak dua minggu lalu.");
  await page.getByRole("button", { name: /Kirim pesan/ }).click();
  await page.waitForTimeout(1200);
  await shot(page, "chat-percakapan-1440");
  await c.close();
}

// form
for (const [w, h, tag] of [
  [1440, 900, "1440"],
  [1024, 768, "1024"],
  [390, 844, "390"],
]) {
  const c = await ctx(w, h);
  const page = await c.newPage();
  await page.goto(BASE + "/user/lapor/formulir");
  await page.waitForTimeout(500);
  await shot(page, `formulir-${tag}`);
  await overflow(page, `formulir ${tag}`);
  await c.close();
}

// 375 regression target
{
  const c = await ctx(375, 844);
  const page = await c.newPage();
  await page.goto(BASE + "/user/lapor/formulir");
  await page.waitForTimeout(400);
  await overflow(page, "formulir 375");
  await page.screenshot({ path: `${OUT}/formulir-375.png`, fullPage: false });
  results.shots.push("formulir-375.png");
  // review page at 375 too
  await page.getByLabel("Cerita kejadian").fill("Kejadian fiktif untuk pemeriksaan tata letak.");
  for (const heading of ["Hubungan & identitas", "Foto pendukung"]) {
    await page.getByRole("button", { name: "Lanjut", exact: true }).click();
    await page.getByRole("heading", { name: heading }).waitFor();
  }
  await page.getByRole("button", { name: /Tinjau aduan/ }).click();
  await page.waitForURL("**/user/lapor/tinjau");
  await page.waitForTimeout(500);
  await overflow(page, "tinjau 375");
  await shot(page, "tinjau-375");
  await c.close();
}

// riwayat
for (const [w, h, tag] of [
  [1440, 900, "1440"],
  [390, 844, "390"],
]) {
  const c = await ctx(w, h);
  const page = await c.newPage();
  await page.goto(BASE + "/user/riwayat");
  await page.waitForTimeout(500);
  await shot(page, `riwayat-${tag}`);
  await overflow(page, `riwayat ${tag}`);
  await c.close();
}

// admin login + dashboard + queue + detail
{
  const c = await ctx(1440, 900);
  const page = await c.newPage();
  await page.goto(BASE + "/petugas");
  await page.waitForTimeout(500);
  await shot(page, "admin-masuk-1440");
  await page.getByRole("button", { name: "Masuk ke ruang petugas" }).click();
  await page.waitForTimeout(700);
  await shot(page, "admin-dashboard-1440");
  await page.getByRole("link", { name: /Antrean aduan/ }).click();
  await page.waitForTimeout(500);
  await shot(page, "admin-antrean-1440");
  await page.getByRole("link", { name: "Tinjau POLA-2026-B", exact: true }).click();
  await page.waitForTimeout(700);
  await shot(page, "admin-detail-1440");
  await overflow(page, "admin detail 1440");
  await c.close();
}

{
  const c = await ctx(1024, 768);
  const page = await c.newPage();
  await page.goto(BASE + "/petugas");
  await page.getByRole("button", { name: "Masuk ke ruang petugas" }).click();
  await page.waitForTimeout(600);
  await page.getByRole("link", { name: "Tinjau POLA-2026-B", exact: true }).click();
  await page.waitForTimeout(600);
  await shot(page, "admin-detail-1024");
  await overflow(page, "admin detail 1024");
  await c.close();
}

{
  const c = await ctx(390, 844);
  const page = await c.newPage();
  await page.goto(BASE + "/petugas");
  await page.waitForTimeout(400);
  await shot(page, "admin-masuk-390");
  await page.getByRole("button", { name: "Masuk ke ruang petugas" }).click();
  await page.waitForTimeout(600);
  await shot(page, "admin-dashboard-390");
  await overflow(page, "admin dashboard 390");
  await page.getByRole("link", { name: "Tinjau POLA-2026-B", exact: true }).click();
  await page.waitForTimeout(600);
  await shot(page, "admin-detail-390");
  await overflow(page, "admin detail 390");
  await c.close();
}

// receipt via the full form flow
{
  const c = await ctx(1440, 900);
  const page = await c.newPage();
  await page.goto(BASE + "/user/lapor/formulir");
  await page.getByLabel("Cerita kejadian").fill(
    "Kejadian fiktif untuk pemeriksaan tata letak: ejekan berulang di grup kelas.",
  );
  for (const heading of ["Hubungan & identitas", "Foto pendukung"]) {
    await page.getByRole("button", { name: "Lanjut", exact: true }).click();
    await page.getByRole("heading", { name: heading }).waitFor();
  }
  await page.getByRole("button", { name: /Tinjau aduan/ }).click();
  await page.waitForURL("**/user/lapor/tinjau");
  await page.waitForTimeout(500);
  await shot(page, "tinjau-1440");
  await page.getByRole("checkbox").first().check();
  await page.getByRole("button", { name: /Kirim aduan/ }).click();
  await page.waitForTimeout(1200);
  console.log("receipt url:", page.url());
  if (page.url().includes("diterima")) {
    await shot(page, "penerimaan-1440");
    await overflow(page, "penerimaan 1440");
  }
  await c.close();
}

await browser.close();
console.log(JSON.stringify(results, null, 2));
