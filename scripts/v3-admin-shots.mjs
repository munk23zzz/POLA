import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.BASE_URL || "http://127.0.0.1:5195";
const OUT = "docs/refs/v3/admin";
fs.mkdirSync(OUT, { recursive: true });

const widths = [
  { w: 1440, h: 900 },
  { w: 1024, h: 900 },
  { w: 390, h: 844 },
];

const report = {};

async function nav(page, url) {
  await page.evaluate((u) => {
    history.pushState({}, "", u);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }, url);
  await page.waitForTimeout(500);
}

async function login(page) {
  await page.getByRole("button", { name: /^Masuk sebagai/ }).click();
  await page.waitForTimeout(400);
}

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();

for (const { w, h } of widths) {
  await page.setViewportSize({ width: w, height: h });
  await page.goto(BASE + "/admin");
  await page.waitForSelector("text=Workspace petugas");
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(OUT, `login-${w}.png`) });

  await login(page);
  await page.waitForSelector("table");
  await page.screenshot({ path: path.join(OUT, `dashboard-${w}.png`) });

  // filter KPI aktif
  await page
    .locator('section[aria-label="Ringkasan antrean"] button')
    .filter({ hasText: "Sedang diperiksa" })
    .click();
  await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(OUT, `antrean-${w}.png`) });

  await nav(page, "/admin/aduan/POLA-DEMO-2026-B");
  await page.waitForSelector(".staff-detail-grid");
  await page.screenshot({ path: path.join(OUT, `detail-${w}.png`) });

  const over = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    cw: document.documentElement.clientWidth,
  }));
  report[`overflow_${w}`] = over;
}

// ---------- laporan / intelijen (supervisor)
await page.setViewportSize({ width: 1440, height: 900 });
await page.goto(BASE + "/admin");
await page.waitForSelector("text=Workspace petugas");
await page.getByRole("button", { name: /^Masuk sebagai/ }).click();
await page.waitForTimeout(400);
await page.selectOption("aside select", "supervisor");
await page.waitForTimeout(300);
await nav(page, "/admin/intelijen");
await page.waitForSelector("text=Distribusi status penanganan");
for (const { w, h } of widths) {
  await page.setViewportSize({ width: w, height: h });
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(OUT, `laporan-${w}.png`) });
  report[`lap_overflow_${w}`] = await page.evaluate(() => ({
    sw: document.documentElement.scrollWidth,
    cw: document.documentElement.clientWidth,
  }));
}

// ---------- halaman operasional lain (bukti QA tambahan)
await page.setViewportSize({ width: 1440, height: 900 });
for (const [route, name] of [
  ["/admin/penugasan", "penugasan-1440"],
  ["/admin/audit", "audit-1440"],
]) {
  await nav(page, route);
  await page.waitForTimeout(400);
  await page.screenshot({ path: path.join(OUT, `${name}.png`) });
}
await page.goto(BASE + "/admin");
await page.waitForSelector("text=Workspace petugas");
await page.getByRole("button", { name: /^Masuk sebagai/ }).click();
await page.waitForTimeout(400);
await page.selectOption("aside select", "teknis");
await page.waitForTimeout(300);
await nav(page, "/admin/pengaturan");
await page.waitForTimeout(500);
await page.screenshot({ path: path.join(OUT, "pengaturan-1440.png") });

// ---------- pengukuran gaya (bukti kontrak)
await page.setViewportSize({ width: 1440, height: 900 });
await page.goto(BASE + "/admin");
await page.waitForSelector("text=Workspace petugas");
await login(page);
await page.waitForSelector("table");
report.kpi = await page.evaluate(() => {
  const b = document.querySelector('section[aria-label="Ringkasan antrean"] button');
  const cs = getComputedStyle(b);
  const num = getComputedStyle(b.querySelector("strong"));
  const lab = getComputedStyle(b.querySelector("span"));
  return {
    radius: cs.borderRadius,
    border: `${cs.borderTopWidth} ${cs.borderTopColor}`,
    bg: cs.backgroundColor,
    shadow: cs.boxShadow,
    gap: cs.gap,
    numberSize: num.fontSize,
    numberVariant: num.fontVariantNumeric,
    labelSize: lab.fontSize,
  };
});
report.table = await page.evaluate(() => {
  const th = document.querySelector("table th");
  const td = document.querySelectorAll("table tbody tr")[1].querySelector("td");
  const tr = document.querySelector("table tbody tr");
  const ths = getComputedStyle(th);
  const tds = getComputedStyle(td);
  const trs = getComputedStyle(tr);
  return {
    headerSize: ths.fontSize,
    headerColor: ths.color,
    headerTransform: ths.textTransform,
    cellSize: tds.fontSize,
    cellBorder: `${tds.borderTopWidth} ${tds.borderTopColor}`,
    rowTransition: trs.transitionProperty,
    numVariant: getComputedStyle(document.querySelector("table")).fontVariantNumeric,
  };
});
report.sidebar = await page.evaluate(() => {
  const a = document.querySelector('.staff-sidebar a[aria-current="page"]');
  const cs = getComputedStyle(a);
  const svg = a.querySelector("svg");
  return {
    activeBg: cs.backgroundColor,
    activeColor: cs.color,
    activeShadow: cs.boxShadow,
    icon: svg ? `${cs.width} ${getComputedStyle(svg).width}` : "none",
    navGap: getComputedStyle(document.querySelector(".staff-sidebar")).gap,
  };
});
await page.mouse.move(4, 4);
await page.locator("table tbody tr").nth(1).hover();
await page.waitForTimeout(250);
report.hoverRow = await page.evaluate(() => {
  const tr = document.querySelectorAll("table tbody tr")[1];
  return getComputedStyle(tr).backgroundColor;
});
await page.locator("table tbody tr").nth(1).locator("a").focus();
await page.waitForTimeout(300);
report.focusRow = await page.evaluate(() => {
  const tr = document.querySelectorAll("table tbody tr")[1];
  const td = tr.querySelector("td");
  return {
    bg: getComputedStyle(tr).backgroundColor,
    line: getComputedStyle(td).boxShadow,
  };
});

await nav(page, "/admin/aduan/POLA-DEMO-2026-B");
await page.waitForSelector(".staff-detail-grid");
report.detail = await page.evaluate(() => {
  const grid = document.querySelector(".staff-detail-grid");
  const tabs = document.querySelector("nav[aria-label='Alur pemeriksaan']");
  const active = tabs.querySelector('[aria-current="page"]');
  const badge = document.querySelector(".staff-status-line");
  return {
    columns: getComputedStyle(grid).gridTemplateColumns,
    tabIndicator: `${getComputedStyle(active).borderBottomWidth} ${getComputedStyle(active).borderBottomColor}`,
    badgeHasIcon: !!badge?.querySelector("svg"),
    badgeText: badge?.innerText.trim(),
  };
});
await page.locator("button", { hasText: "Riwayat" }).first().click();
await page.waitForTimeout(200);
await page.screenshot({ path: path.join(OUT, "detail-riwayat-1440.png") });
report.timeline = await page.evaluate(() => {
  const item = document.querySelector(".staff-audit");
  const dot = item.querySelector("span");
  return {
    line: getComputedStyle(item).borderLeft,
    dot: getComputedStyle(dot).border,
    count: document.querySelectorAll(".staff-audit").length,
  };
});

fs.writeFileSync(path.join(OUT, "measurements.json"), JSON.stringify(report, null, 2));
console.log(JSON.stringify(report, null, 2));
await browser.close();