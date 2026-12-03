// Verify hover lift, header blur on scroll, and purple palette tokens.
import { chromium } from "playwright";
const b = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
  args: ["--no-sandbox"],
});
const page = await b.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://127.0.0.1:5190/user", { waitUntil: "networkidle" });
const before = await page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue("--brand"));
const btn = page.getByRole("button", { name: "Mulai bercerita" });
await btn.hover();
await page.waitForTimeout(300);
const hover = await btn.evaluate((el) => {
  const cs = getComputedStyle(el);
  return { transform: cs.transform, shadow: cs.boxShadow.slice(0, 60) };
});
await page.screenshot({ path: "docs/refs/desktop-audit/hover-primary-1440.png" });
await page.evaluate(() => window.scrollTo(0, 500));
await page.waitForTimeout(400);
const header = await page.evaluate(() => {
  const h = document.querySelector("header");
  const cs = getComputedStyle(h);
  return { cls: h.className.includes("is-scrolled"), bg: cs.backgroundColor, blur: cs.backdropFilter };
});
await page.screenshot({ path: "docs/refs/desktop-audit/header-scrolled-1440.png" });
console.log(JSON.stringify({ brand: before.trim(), hover, header }, null, 2));
await b.close();
