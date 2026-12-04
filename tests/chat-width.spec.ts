import { test, expect } from "@playwright/test";

// Regresi: pernah muncul di 1920px, kolom pesan menyempit jadi ~28px
// (teks satu huruf per baris) karena `width: 760px` bentrok dengan padding
// persentase besar. Tes ini mengunci lebar kolom pada beberapa ukuran desktop.
for (const [width, height] of [
  [1920, 1080],
  [1600, 900],
  [1440, 900],
  [1280, 800],
]) {
  test(`chat column stays readable at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/user/chat");
    await page.getByRole("button", { name: "Mulai bercerita" }).click();
    const box = await page.evaluate(() => {
      const m = document.querySelector('[class*="_messages_"]') as HTMLElement;
      const cs = getComputedStyle(m);
      const bubble = document.querySelector(
        '[class*="_message_"][class*="_assistant_"], [class*="_message_"]',
      ) as HTMLElement;
      return {
        content: m.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight),
        bubble: bubble?.getBoundingClientRect().width ?? 0,
      };
    });
    expect(box.content).toBeGreaterThan(560);
    expect(box.bubble).toBeGreaterThan(200);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    ).toBe(true);
  });
}
