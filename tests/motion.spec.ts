import { test, expect } from "@playwright/test";

test("motion respects reduced motion and keyboard, dialog remains usable", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/user/chat");
  await page.getByRole("button", { name: "Mulai bercerita" }).click();
  await page.getByRole("button", { name: "Akhiri sesi", exact: true }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  expect(await dialog.evaluate((el) => el.getAnimations().length)).toBe(0);
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Akhiri sesi", exact: true }),
  ).toBeFocused();
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.keyboard.press("Enter");
  await expect(dialog).toBeVisible();
  expect(await dialog.evaluate((el) => el.getAnimations().length)).toBe(0);
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
});

test("pointer dialog uses bounded feedback and can close immediately", async ({
  page,
}) => {
  await page.goto("/user/chat");
  await page.getByRole("button", { name: "Mulai bercerita" }).click();
  await page.getByRole("button", { name: "Akhiri sesi", exact: true }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  // Inspect timing without relying on a particular animation frame or waiting for it.
  const timings = await page
    .getByRole("dialog")
    .evaluate((el) => el.getAnimations().map((a) => a.effect?.getTiming().duration));
  for (const duration of timings) expect(duration).toBe(250);
  await page.getByRole("button", { name: "Tutup dialog", exact: true }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.getByLabel("Pesan Anda", { exact: true })).toBeInViewport();
});
