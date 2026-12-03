// Audit admin: axe (WCAG 2.2 AA) + overflow at desktop/tablet/mobile widths.
import { chromium } from "playwright";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const axePath = require.resolve("axe-core/axe.min.js");

const BASE = "http://127.0.0.1:5190";
const routes = [
  { path: "/admin", role: "petugas" },
  { path: "/admin/aduan/POLA-DEMO-2026", role: "petugas" },
  { path: "/admin/audit", role: "petugas" },
  { path: "/admin/sop", role: "petugas" },
  { path: "/admin/penugasan", role: "supervisor" },
  { path: "/admin/eskalasi", role: "supervisor" },
  { path: "/admin/intelijen", role: "supervisor" },
  { path: "/admin/temuan", role: "supervisor" },
  { path: "/admin/pengguna", role: "teknis" },
  { path: "/admin/pengaturan", role: "teknis" },
];

const browser = await chromium.launch({ args: ["--no-sandbox"] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto(BASE + "/admin/masuk", { waitUntil: "networkidle" });
await page.evaluate(() => sessionStorage.setItem("pola-staff", "1"));
await page.goto(BASE + "/admin", { waitUntil: "networkidle" });

async function setRole(role) {
  // Peran kini dipilih di gerbang masuk, bukan lewat pemilih di sidebar.
  const leave = page.getByRole("button", { name: "Akhiri sesi" });
  if (await leave.count()) await leave.click();
  await page.getByLabel("Pilih peran demo").selectOption(role);
  await page.getByRole("button", { name: /Masuk sebagai/ }).click();
  await page.waitForTimeout(250);
}

const out = [];
for (const route of routes) {
  await page.goto(BASE + "/admin", { waitUntil: "networkidle" });
  await setRole(route.role);
  await page.goto(BASE + route.path, { waitUntil: "networkidle" });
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
  out.push({ path: route.path, ...result, overflows });
}
console.log(JSON.stringify(out, null, 1));
await browser.close();
