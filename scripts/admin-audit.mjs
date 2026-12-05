// Audit admin: axe (WCAG 2.2 AA) + overflow at desktop/tablet/mobile widths.
import { chromium } from "playwright";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const axePath = require.resolve("axe-core/axe.min.js");

const BASE = "http://127.0.0.1:5190";
const routes = [
  "/petugas",
  "/petugas/aduan/POLA-2026",
  "/petugas/audit",
  "/petugas/sop",
  "/petugas/penugasan",
  "/petugas/eskalasi",
  "/petugas/intelijen",
  "/petugas/temuan",
  "/petugas/pengguna",
  "/petugas/pengaturan",
];

const browser = await chromium.launch({ args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(BASE + "/petugas");
await page.getByRole("button", {name:"Masuk ke ruang petugas"}).click();

const out = [];
for (const route of routes) {
  await page.goto(BASE + route, { waitUntil: "networkidle" });
  await page.waitForTimeout(400);
  await page.addScriptTag({ path: axePath });
  const result = await page.evaluate(async () => {
    const r = await window.axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"] },
    });
    return {
      violations: r.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        nodes: v.nodes.length,
        target: v.nodes[0]?.target?.join(" "),
      })),
      heading: document.querySelector("h1")?.textContent?.trim(),
      h1Count: document.querySelectorAll("h1").length,
      breadcrumb: document.querySelector('[class*="staff-topbar"]')?.innerText.split("\n")[0],
    };
  });
  const overflows = [];
  for (const [w, h] of [[1024, 768], [768, 900], [390, 844]]) {
    await page.setViewportSize({ width: w, height: h });
    await page.waitForTimeout(300);
    const m = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      client: document.documentElement.clientWidth,
    }));
    overflows.push({ w, over: Math.max(0, m.scroll - m.client) });
  }
  out.push({ path: route, ...result, overflows });
}
console.log(JSON.stringify(out, null, 1));
await browser.close();
