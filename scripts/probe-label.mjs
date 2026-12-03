import { chromium } from "playwright";
const b = await chromium.launch({ args: ["--no-sandbox"] });
const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
await p.goto("http://127.0.0.1:5190/admin");
await p.getByLabel("Pilih peran demo").selectOption("supervisor");
await p.getByRole("button", { name: /Masuk sebagai/ }).click();
await p.waitForTimeout(800);
await p.getByRole("link", { name: "Penugasan", exact: true }).click();
await p.waitForTimeout(1200);
console.log("url", p.url());
console.log("exact count", await p.getByLabel("Aduan", { exact: true }).count());
console.log("loose count", await p.getByLabel("Aduan").count());
const info = await p.evaluate(() =>
  [...document.querySelectorAll("select")].map((s) => ({
    id: s.id,
    name: s.name,
    aria: s.getAttribute("aria-label"),
    labelledby: s.getAttribute("aria-labelledby"),
    label: s.labels?.[0]?.textContent?.trim().slice(0, 80),
    options: s.options.length,
    hidden: s.offsetParent === null,
    disabled: s.disabled,
  })),
);
console.log(info);
await b.close();
