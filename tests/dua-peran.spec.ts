import { test, expect, type Page } from "@playwright/test";
import { SCREENS } from "./qa-env";
const ref = "POLA-2026";
const detail = `/petugas/aduan/${ref}`;
const gate = (p: Page) => p.getByRole("button", {name:"Masuk ke ruang petugas", exact:true});
const heading = (p: Page) => p.getByRole("heading", {name:ref, exact:true});
const screens = SCREENS;
for (const [label, key, raw] of [
  ...["petugas", "supervisor", "teknis", "unknown"].map(role => [role, "pola-staff-role", role]),
  ["broken JSON", "pola-staff-session-v2", "{"],
  ["wrong version", "pola-staff-session-v2", '{"version":1,"role":"petugas"}'],
  ["unknown role", "pola-staff-session-v2", '{"version":2,"role":"unknown"}'],
]) {
  test(`direct case rejects ${label} without exposing case or clearing reporter storage`, async ({page}) => {
    await page.goto("/user");
    await page.evaluate(([key, raw]) => {
      sessionStorage.setItem(key, raw);
      if (key === "pola-staff-role") sessionStorage.setItem("pola-staff", "1");
      sessionStorage.setItem("reporter-pref-test", "keep");
      localStorage.setItem("reporter-pref-test", "keep");
    }, [key, raw]);
    await page.addInitScript(() => {
      document.documentElement?.removeAttribute("data-case-leaked");
      new MutationObserver(records => {
        if(records.some(record => [...record.addedNodes].some(node => node.nodeType === 1 &&
          ((node as Element).matches(".staff-case-heading") || (node as Element).querySelector(".staff-case-heading")))))
          document.documentElement.dataset.caseLeaked = "yes";
      }).observe(document, {childList:true, subtree:true});
    });
    await page.goto(detail);
    await expect(gate(page)).toBeVisible();
    await expect(heading(page)).toHaveCount(0);
    await expect(page.locator("html")).not.toHaveAttribute("data-case-leaked", "yes");
    expect(await page.evaluate(key => [sessionStorage.getItem(key),sessionStorage.getItem("pola-staff"),sessionStorage.getItem("reporter-pref-test"),localStorage.getItem("reporter-pref-test")],key)).toEqual([null,null,"keep","keep"]);
  });
}
for (const width of [1440,390]) {
  test(`keyboard staff gate, case alias and logout at ${width}px`, async ({page,context}) => {
    await page.setViewportSize({width,height:width===390?844:900});
    await page.goto(`/admin/aduan/${ref}?source=legacy#narasi`);
    const canonical = `${detail}?source=legacy#narasi`;
    await expect(page).toHaveURL(url => url.pathname+url.search+url.hash === canonical);
    await expect(gate(page)).toBeVisible();
    await expect(page.getByRole("combobox")).toHaveCount(0);
    await expect(heading(page)).toHaveCount(0);
    await page.screenshot({path:`${screens}/petugas-gate-${width}.png`});
    for(let n=0;n<12 && !await gate(page).evaluate(el=>el===document.activeElement);n++) await page.keyboard.press("Tab");
    await expect(gate(page)).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(heading(page)).toBeVisible();
    await expect(page).toHaveURL(url => url.pathname+url.search+url.hash === canonical);
    await page.reload();
    await expect(heading(page)).toBeVisible();
    await page.screenshot({path:`${screens}/petugas-kasus-${width}.png`});
    const other = await context.newPage();
    await other.goto(detail);
    await expect(gate(other)).toBeVisible();
    await expect(heading(other)).toHaveCount(0);
    await other.close();
    await page.goto("/petugas");
    if(width===390) await page.getByRole("button", {name:"Menu ruang kerja"}).press("Enter");
    await page.getByRole("button",{name:"Akhiri sesi"}).press("Enter");
    await expect(gate(page)).toBeVisible();
    await page.goBack();
    await expect(gate(page)).toBeVisible();
    await expect(heading(page)).toHaveCount(0);
    await page.goto(detail);
    await page.reload();
    await expect(gate(page)).toBeVisible();
    await expect(heading(page)).toHaveCount(0);
  });
}
