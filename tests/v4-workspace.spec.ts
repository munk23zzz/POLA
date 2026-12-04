import { test, expect } from "@playwright/test";
async function enter(page: import("@playwright/test").Page, role = "petugas") {
  await page.goto("/admin");
  await page.getByLabel("Pilih peran").selectOption(role);
  await page.getByRole("button", { name: /Masuk sebagai/ }).click();
}
test("supervisor assignment changes queue and technical role cannot view reports", async ({
  page,
}) => {
  await enter(page, "supervisor");
  await page.getByRole("link", { name: "Penugasan", exact: true }).click();
  await page.getByLabel("Aduan", { exact: true }).selectOption("POLA-2026-B");
  await page.getByLabel("Penanggung jawab", { exact: true }).selectOption("Raka");
  await page.getByLabel("Alasan penugasan").fill("Pemerataan kapasitas tim demo.");
  await page.getByRole("button", { name: "Simpan penugasan" }).click();
  await expect(page.getByRole("status")).toContainText("Penugasan tersimpan");
  await page.getByRole("button", { name: "Akhiri sesi" }).click();
  await page.getByLabel("Pilih peran").selectOption("petugas");
  await page.getByRole("button", { name: /Masuk sebagai/ }).click();
  await page.getByRole("link", { name: /Antrean aduan/ }).click();
  await page.getByLabel("Cari aduan").fill("POLA-2026-B");
  await expect(page.getByText("Tidak ada aduan yang cocok")).toBeVisible();
  await page.getByRole("button", { name: "Akhiri sesi" }).click();
  await enter(page, "teknis");
  await expect(
    page.getByRole("heading", { name: "Pengguna", exact: true }),
  ).toBeVisible();
  await expect(page.locator("body")).not.toContainText("SYN-001: Dina");
});
test("unsupported finding remains blocked and source change invalidates acceptance", async ({
  page,
}) => {
  await enter(page, "supervisor");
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
