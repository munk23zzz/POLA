import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("mobile: menu publik, keyboard, akhir sesi dan composer terjangkau", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/user/chat");
  await page.getByRole("button", { name: "Menu", exact: true }).click();
  await expect(page.getByRole("link", { name: "Bantuan", exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Bantuan", exact: true }).focus();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Menu", exact: true })).toBeFocused();
  await page.getByRole("button", { name: "Menu", exact: true }).click();
  await page.getByRole("link", { name: "Bantuan", exact: true }).click();
  await expect(page).toHaveURL(/\/user\/bantuan$/);
  await page.goto("/user/chat");
  await page.getByRole("button", { name: "Akhiri sesi", exact: true }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.getByLabel("Pesan Anda", { exact: true })).toBeInViewport();
  await page.getByRole("button", { name: "Lanjut lewat formulir" }).click();
  await expect(page).toHaveURL(/formulir$/);
  await expect(
    page.getByRole("heading", { name: "Sampaikan dengan cara Anda." }),
  ).toBeVisible();
  await page.screenshot({ path: "docs/audit-mobile-form.png", fullPage: true });
});
test("cerita singkat tetap masuk review; pertanyaan dapat dilewati", async ({ page }) => {
  await page.goto("/user");
  await page.getByLabel("Cerita awal Anda").fill("Cerita awal fiktif.");
  await page.getByRole("button", { name: "Mulai bercerita" }).click();
  await page.getByLabel("Pesan Anda", { exact: true }).fill("Dia datang kemarin.");
  await page.getByRole("button", { name: "Kirim pesan", exact: true }).click();
  await expect(page.getByRole("button", { name: "Korban", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Lewati pertanyaan", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Belum ingat", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Tinjau aduan", exact: true }).click();
  await expect(page.locator(".story-text")).toContainText("Dia datang kemarin.");
});
test("tabs pelacakan menggunakan keyboard dan error formulir mendapat fokus", async ({
  page,
}) => {
  await page.goto("/user/lapor/formulir");
  await page.getByRole("button", { name: "Lanjut", exact: true }).click();
  await expect(page.getByLabel("Cerita kejadian", { exact: true })).toBeFocused();
  await page.goto("/user/riwayat");
  await page.locator(".demo-access summary").click();
  await page.getByRole("button", { name: "Isi kredensial demo" }).click();
  await page.getByRole("button", { name: "Buka aduan", exact: true }).click();
  const first = page.getByRole("tab", { name: "Ringkasan", exact: true });
  await first.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Lampiran", exact: true })).toBeFocused();
  await expect(page.getByRole("tabpanel")).toContainText("Tidak ada foto");
  await page.keyboard.press("End");
  await expect(page.getByRole("tab", { name: "Percakapan", exact: true })).toBeFocused();
});
test("admin menunjukkan batas tindakan sesuai status", async ({ page }) => {
  await page.goto("/admin");
  await page.getByRole("button", { name: "Masuk sebagai petugas demo" }).click();
  await page.getByRole("link", { name: "Tinjau POLA-DEMO-2026", exact: true }).click();
  await expect(
    page.getByLabel("Tindakan", { exact: true }).locator('option[value="review"]'),
  ).toBeDisabled();
  await expect(
    page.getByText("Permintaan masih menunggu jawaban pelapor.", { exact: false }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Kembali ke antrean" }).click();
  await page.getByRole("link", { name: "Tinjau POLA-DEMO-2026-B", exact: true }).click();
  await page.getByLabel("Tindakan", { exact: true }).selectOption("status");
  await expect(
    page.getByLabel("Status berikutnya").locator("option").filter({ hasText: "Ditutup" }),
  ).toBeDisabled();
});
test("smoke, aksesibilitas dan reflow lintas halaman", async ({ page }) => {
  const errors: string[] = [];
  const failed: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) failed.push(r.url() + ":" + r.status());
  });
  for (const [width, height] of [
    [375, 812],
    [768, 900],
    [1440, 900],
    [720, 450],
  ]) {
    await page.setViewportSize({ width, height });
    for (const route of [
      "/user",
      "/user/chat",
      "/user/lapor/formulir",
      "/user/riwayat",
      "/user/bantuan",
      "/user/cara-melapor",
      "/admin",
    ]) {
      await page.goto(route);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        route + " " + width,
      ).toBe(true);
      if (width === 1440) {
        const a = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
          .analyze();
        expect(a.violations, route).toEqual([]);
      }
    }
  }
  expect(errors).toEqual([]);
  expect(failed).toEqual([]);
});
