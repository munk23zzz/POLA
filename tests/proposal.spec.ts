import { test, expect } from "@playwright/test";
test("proposal: cerita parsial tanpa identitas dan transkrip, status sesuai tindakan", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Coba cerita contoh" }).click();
  await page.getByRole("button", { name: "Tinjau aduan", exact: true }).click();
  await page.getByLabel("Saya telah memeriksa informasi", { exact: false }).check();
  await page.getByRole("button", { name: "Kirim aduan", exact: true }).click();
  await page.getByRole("button", { name: "Lihat status aduan" }).click();
  await expect(page.getByText("Diterima", { exact: true })).toBeVisible();
  await page.getByRole("tab", { name: "Percakapan", exact: true }).click();
  await expect(page.locator('[role="tabpanel"]')).not.toContainText("Asisten AI POLA");
  await expect(page.getByRole("link", { name: "Petugas demo" })).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Simulasikan mulai review" }),
  ).toHaveCount(0);
});
test("layar sempit dan desktop pendek tidak overflow", async ({ page }) => {
  for (const [width, height] of [
    [390, 844],
    [768, 720],
    [1366, 768],
    [1920, 1080],
  ]) {
    await page.setViewportSize({ width, height });
    for (const route of ["/", "/user/chat", "/user/lapor/formulir", "/user/riwayat"]) {
      await page.goto(route);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        `${route} ${width}`,
      ).toBe(true);
    }
  }
});
