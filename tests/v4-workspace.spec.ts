import { test, expect } from "@playwright/test";
async function enter(page: import("@playwright/test").Page) {
  await page.goto("/petugas");
  await page.getByRole("button", { name: "Masuk ke ruang petugas" }).click();
}
test("Petugas assigns to another individual without losing queue access", async ({
  page,
}) => {
  await enter(page);
  await page.getByRole("link", { name: "Penugasan", exact: true }).click();
  await page.getByLabel("Aduan", { exact: true }).selectOption("POLA-2026-B");
  await page.getByLabel("Penanggung jawab", { exact: true }).selectOption("Raka");
  await page.getByLabel("Alasan penugasan").fill("Pemerataan kapasitas tim demo.");
  await page.getByRole("button", { name: "Simpan penugasan" }).click();
  await expect(page.getByRole("status")).toContainText("Penugasan tersimpan");
  await page.getByRole("link", { name: /Antrean aduan/ }).click();
  await page.getByLabel("Cari aduan").fill("POLA-2026-B");
  const row = page.getByRole("row").filter({ hasText: "POLA-2026-B" });
  await expect(row).toContainText("Raka");
  await expect(row.getByRole("link", {name: "Tinjau POLA-2026-B"})).toBeVisible();
});
test("unsupported finding remains blocked and source change invalidates acceptance", async ({
  page,
}) => {
  await enter(page);
  await page.getByRole("link", { name: "Review temuan", exact: true }).click();
  await page.getByRole("button", { name: /F-002/ }).click();
  await expect(
    page.getByRole("button", { name: "Terima untuk internal" }),
  ).toBeDisabled();
  await page.getByLabel("Alasan review").fill("Waktu tidak didukung narasi.");
  await page.getByRole("button", { name: "Tolak klaim" }).click();
  await expect(page.getByText("Ditolak", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: /F-001/ }).click();
  await page.getByRole("button", { name: "Tambahkan versi sumber baru" }).click();
  await expect(
    page.getByRole("button", { name: "Terima untuk internal" }),
  ).toBeDisabled();
  await page.getByRole("link", { name: "Intelijen agregat" }).click();
  await page.getByLabel("Batch analisis").selectOption("Kelompok kecil");
  await expect(
    page.getByRole("heading", { name: "Rincian kelompok ditahan" }),
  ).toBeVisible();
  await expect(page.locator("table")).toHaveCount(0);
});
