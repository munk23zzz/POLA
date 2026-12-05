// Tangkapan QA ponsel Pelapor. Jalankan dev server 127.0.0.1:5187 lalu:
//   node scripts/qa-mobile-pelapor.mjs
// Hasil: docs/qa-mobile/pelapor/*.png dan metrics.json
import { chromium } from "@playwright/test";
import fs from "node:fs";

const BASE = process.env.POLA_URL ?? "http://127.0.0.1:5187";
const OUT = "docs/qa-mobile/pelapor";
const W = 390;
const H = 844;
fs.mkdirSync(OUT + "/widths", { recursive: true });

const browser = await chromium.launch({ args: ["--no-sandbox"] });
const metrics = { capturedAt: new Date().toISOString(), base: BASE, shots: [], routes: [], widths: [], taps: [], errors: [] };

async function newPage(width = W, height = H) {
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  page.on("pageerror", (e) => metrics.errors.push(e.message));
  page.on("console", (msg) => {
    if (msg.type() === "error") metrics.errors.push(msg.text());
  });
  return { context, page };
}

async function clean(page) {
  await page.addStyleTag({
    content: "details.demo-controls{display:none !important}.demo-controls{display:none !important}",
  });
}

async function measure(page, label) {
  const m = await page.evaluate(() => {
    const vis = (el) => {
      const r = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return r.width > 0 && r.height > 0 && cs.visibility !== "hidden" && cs.display !== "none";
    };
    const small = [...document.querySelectorAll("button,a,input,select,summary,[role=tab]")]
      .filter(vis)
      .map((el) => {
        const r = el.getBoundingClientRect();
        return {
          tag: el.tagName,
          text: (el.getAttribute("aria-label") || el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 40),
          w: Math.round(r.width),
          h: Math.round(r.height),
        };
      })
      .filter((x) => x.w < 44 || x.h < 44);
    return {
      url: location.pathname + location.search,
      scrollWidth: document.documentElement.scrollWidth,
      clientWidth: document.documentElement.clientWidth,
      scrollHeight: document.documentElement.scrollHeight,
      innerHeight,
      h1: document.querySelectorAll("h1").length,
      small,
    };
  });
  metrics.routes.push({ label, ...m, overflowX: m.scrollWidth > m.clientWidth });
  return m;
}

async function shot(page, name, top = true) {
  if (top) await page.evaluate(() => window.scrollTo(0, 0));
  await clean(page);
  await page.waitForTimeout(180);
  await page.screenshot({ path: `${OUT}/${name}.png` });
  metrics.shots.push(name + ".png");
  return measure(page, name);
}

async function goto(page, path) {
  await page.goto(BASE + path, { waitUntil: "networkidle" });
  await page.waitForTimeout(180);
  await clean(page);
}

const main = await newPage();
const page = main.page;

// Beranda + menu ponsel
await goto(page, "/user");
await shot(page, "home");
await page.getByRole("button", { name: "Menu", exact: true }).click();
await shot(page, "home-menu-open", false);
await page.keyboard.press("Escape");
const menuFocus = await page.evaluate(() => document.activeElement?.textContent?.trim());
metrics.taps.push({ check: "Escape menutup menu dan mengembalikan fokus", focused: menuFocus, pass: menuFocus === "Menu" });

// Gerbang chat
await goto(page, "/user/chat");
await shot(page, "chat-gate");
await page.getByRole("button", { name: "Mulai bercerita", exact: true }).click();
await page.waitForTimeout(400);
await shot(page, "chat-empty");

// Chat aktif dengan cerita sintetis yang sama seperti pembanding before/after
await goto(page, "/user");
await page.getByLabel("Cerita awal Anda").fill("Saya mengalami perundungan di grup kelas sejak dua minggu lalu dan tidak tahu harus mulai dari mana.");
await page.getByRole("button", { name: /Mulai bercerita/ }).click();
await page.waitForURL("**/user/chat");
await page.waitForTimeout(900);
await shot(page, "chat-active");
await page.locator("#chat-message").focus();
await page.waitForTimeout(300);
await shot(page, "chat-active-focus", false);
// Simulasi keyboard virtual: tinggi visual 520px.
await page.setViewportSize({ width: 390, height: 520 });
await page.waitForTimeout(350);
await page.locator("#chat-message").focus();
await page.waitForTimeout(250);
await page.screenshot({ path: `${OUT}/chat-keyboard-390x520.png` });
metrics.shots.push("chat-keyboard-390x520.png");
const compact = await page.evaluate(() => ({
  disabled: document.querySelector(".composer-bar .primary")?.disabled,
  field: document.querySelector("#chat-message")?.getBoundingClientRect().toJSON(),
  attach: document.querySelector(".chat-attachments summary")?.getBoundingClientRect().toJSON(),
  suggestions: getComputedStyle(document.querySelector(".suggestions")).display,
  actions: getComputedStyle(document.querySelector(".mobile-chat-actions")).display,
}));
metrics.taps.push({ check: "Keyboard virtual 390x520", ...compact, pass: compact.field.bottom <= 520 && compact.attach.bottom <= 520 && compact.suggestions === "none" });
await page.setViewportSize({ width: W, height: H });

// Formulir: satu state per langkah + galat
await goto(page, "/user/lapor/formulir");
await shot(page, "form-step1");
await page.getByRole("button", { name: "Lanjut", exact: true }).click();
await page.waitForTimeout(250);
await shot(page, "form-error", false);
await page.getByLabel("Cerita kejadian").fill("Saya mengalami perundungan di grup kelas sejak dua minggu lalu. Kejadian berulang saat jam istirahat.");
await page.getByLabel("Perkiraan waktu kejadian").fill("Sekitar dua minggu lalu");
await page.getByLabel("Lokasi umum kejadian").fill("Ruang kelas");
await page.getByRole("button", { name: "Lanjut", exact: true }).click();
await page.waitForTimeout(350);
await shot(page, "form-step2");
await page.getByRole("button", { name: "Lanjut", exact: true }).click();
await page.waitForTimeout(350);
await shot(page, "form-step3");
await page.getByRole("button", { name: /Tinjau aduan/ }).click();
await page.waitForURL("**/user/lapor/tinjau");
await page.waitForTimeout(400);
await shot(page, "review");
await page.getByRole("checkbox").first().scrollIntoViewIfNeeded();
await page.waitForTimeout(250);
await shot(page, "review-consent", false);
await page.getByRole("checkbox").first().check();
await shot(page, "review-consent-checked", false);

// Kirim dan struk (kode tetap tersamar)
await page.getByRole("button", { name: "Kirim aduan", exact: true }).click();
await page.waitForURL("**/user/lapor/diterima", { timeout: 5000 });
await page.waitForTimeout(500);
await shot(page, "receipt");
await page.locator(".code-row").scrollIntoViewIfNeeded();
await page.waitForTimeout(200);
await shot(page, "receipt-credentials", false);
await page.getByRole("button", { name: /Lihat status aduan/ }).click();
await page.waitForURL("**/user/aduan/**");
await page.waitForTimeout(400);
await shot(page, "status-diterima");

// Riwayat kosong, galat validasi, lalu status "Perlu dilengkapi"
await goto(page, "/user/riwayat");
await shot(page, "riwayat");
await page.getByRole("button", { name: "Buka aduan", exact: true }).click();
await page.waitForTimeout(250);
await shot(page, "riwayat-error", false);
await page.getByLabel("Nomor referensi", { exact: true }).fill("POLA-2026");
await page.getByLabel("Kode pemulihan", { exact: true }).fill("CERITA-DEMO-2026");
await page.getByRole("button", { name: "Buka aduan", exact: true }).click();
await page.waitForURL("**/user/aduan/**");
await page.waitForTimeout(400);
await shot(page, "status-perlu-dilengkapi");
await page.getByRole("button", { name: /Lengkapi aduan/ }).click();
await page.waitForURL("**/lengkapi");
await page.waitForTimeout(300);
await shot(page, "supplement-form");
await page.getByLabel("Perkiraan waktu kejadian", { exact: true }).fill("1 Desember 2026, sore");
await page.getByLabel("Lokasi layanan", { exact: true }).fill("Ruang bimbingan sekolah");
await page.getByRole("button", { name: /Tinjau tambahan/ }).click();
await page.waitForTimeout(300);
await shot(page, "supplement-review");

// Halaman informasi dan netral
for (const [name, path] of [
  ["bantuan", "/user/bantuan"],
  ["cara-melapor", "/user/cara-melapor"],
  ["sesi-berakhir", "/user/sesi-berakhir"],
  ["informasi-umum", "/user/informasi-umum"],
  ["halaman-tidak-ditemukan", "/user/tidak-ada"],
]) {
  await goto(page, path);
  await shot(page, name);
}

// Pemeriksaan lebar lain
for (const [w, h] of [[320, 700], [360, 800], [430, 932], [768, 1024], [1440, 900]]) {
  const ctx = await newPage(w, h);
  const p = ctx.page;
  for (const [name, path] of [
    ["home", "/user"],
    ["chat", "/user/chat"],
    ["form", "/user/lapor/formulir"],
    ["riwayat", "/user/riwayat"],
  ]) {
    await goto(p, path);
    const m = await measure(p, `${name}-${w}`);
    metrics.widths.push({ width: w, height: h, route: name, overflowX: m.overflowX, scrollWidth: m.scrollWidth, small: m.small.length });
    if (((w === 320 || w === 430 || w === 768) && (name === "form" || name === "chat")) || (w === 320 && name === "home")) {
      await p.screenshot({ path: `${OUT}/widths/${name}-${w}x${h}.png` });
      metrics.shots.push(`widths/${name}-${w}x${h}.png`);
    }
  }
  await ctx.context.close();
}

// Chat aktif di ponsel pendek dan tablet: bukti mode ringkas.
for (const [w, h] of [[320, 700], [768, 1024]]) {
  const ctx = await newPage(w, h);
  const p = ctx.page;
  await goto(p, "/user");
  await p.getByLabel("Cerita awal Anda").fill("Saya mengalami perundungan di grup kelas sejak dua minggu lalu dan tidak tahu harus mulai dari mana.");
  await p.getByRole("button", { name: /Mulai bercerita/ }).click();
  await p.waitForTimeout(900);
  await p.screenshot({ path: `${OUT}/widths/chat-active-${w}x${h}.png` });
  metrics.shots.push(`widths/chat-active-${w}x${h}.png`);
  const m = await measure(p, `chat-active-${w}`);
  metrics.widths.push({ width: w, height: h, route: "chat-active", overflowX: m.overflowX, scrollWidth: m.scrollWidth, small: m.small.length, messagesHeight: await p.locator(".messages").evaluate((el) => el.clientHeight) });
  await ctx.context.close();
}

// Pembesaran 200%: 1440x900 pada zoom 200% setara 720x450 CSS px.
{
  const ctx = await newPage(720, 450);
  const p = ctx.page;
  for (const [name, path] of [["home", "/user"], ["chat", "/user/chat"], ["form", "/user/lapor/formulir"], ["riwayat", "/user/riwayat"]]) {
    await goto(p, path);
    const result = await p.evaluate(() => ({
      sw: document.documentElement.scrollWidth,
      cw: document.documentElement.clientWidth,
      sh: document.documentElement.scrollHeight,
      ih: innerHeight,
    }));
    metrics.widths.push({ width: "720@200%", test: name, ...result, overflowX: result.sw > result.cw });
    if (name === "form") {
      await p.screenshot({ path: `${OUT}/widths/form-720x450-zoom200.png` });
      metrics.shots.push("widths/form-720x450-zoom200.png");
    }
  }
  await ctx.context.close();
}

fs.writeFileSync(`${OUT}/metrics.json`, JSON.stringify(metrics, null, 2));
console.log(JSON.stringify({ shots: metrics.shots.length, routes: metrics.routes.length, overflow: metrics.routes.filter((r) => r.overflowX).map((r) => r.label), errors: metrics.errors, taps: metrics.taps }, null, 2));
await browser.close();
