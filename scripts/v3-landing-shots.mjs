// Screenshot + metrics helper for the POLA V3 landing pass.
// Usage: POLA_URL=http://127.0.0.1:5196 PREFIX=after node scripts/v3-landing-shots.mjs
import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";

const base = process.env.POLA_URL ?? "http://127.0.0.1:5196";
const out = process.env.OUT ?? "docs/refs/v3/landing";
const prefix = process.env.PREFIX ?? "after";
const sizes = [
  [1440, 900],
  [1024, 768],
  [390, 844],
  [320, 700],
];

await mkdir(out, { recursive: true });
const browser = await chromium.launch({ args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.emulateMedia({ reducedMotion: "reduce" });

for (const [width, height] of sizes) {
  await page.setViewportSize({ width, height });
  await page.goto(`${base}/user`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(250);

  const m = await page.evaluate(() => {
    const main = document.querySelector("#main");
    const hero = document.querySelector(".landing-hero");
    const h1 = document.querySelector(".hero-copy h1");
    const cs = h1 ? getComputedStyle(h1) : null;
    return {
      viewport: [innerWidth, innerHeight],
      scrollWidth: document.documentElement.scrollWidth,
      scrollHeight: document.documentElement.scrollHeight,
      bodyOverflow: getComputedStyle(document.body).overflow,
      main: main
        ? { client: main.clientHeight, scroll: main.scrollHeight, overflow: getComputedStyle(main).overflowY }
        : null,
      heroHeight: hero ? Math.round(hero.getBoundingClientRect().height) : null,
      h1Font: cs ? cs.fontSize : null,
      h1Line: cs ? cs.lineHeight : null,
      footerVisible: !!document.querySelector(".footer") &&
        getComputedStyle(document.querySelector(".footer")).display !== "none",
    };
  });
  console.log(`${width}x${height}`, JSON.stringify(m));

  await page.screenshot({ path: `${out}/${prefix}-${width}.png` });

  // Full-page evidence: release the viewport locks for the capture only.
  await page.addStyleTag({
    content:
      "html,body{overflow:visible!important;height:auto!important}" +
      "#main{height:auto!important;overflow:visible!important;min-height:0!important}" +
      ".home.home-v3{height:auto!important;min-height:0!important}",
  });
  await page.waitForTimeout(150);
  await page.screenshot({ path: `${out}/${prefix}-${width}-full.png`, fullPage: true });
  await page.reload({ waitUntil: "networkidle" });
}

await browser.close();
