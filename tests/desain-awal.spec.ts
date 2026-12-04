import { test, expect, type Page } from "@playwright/test";
const SCREENS = "docs/qa-desain-awal/screens";
async function enter(page: Page, role = "petugas") {
  if (page.url() === "about:blank") await page.goto("/admin");
  // Navigasi SPA: memuat ulang /admin mengosongkan store demo, sehingga aduan
  // yang baru dikirim tidak lagi terlihat oleh petugas.
  if (!(await page.getByLabel("Pilih peran").count())) {
    await page.evaluate(() => {
      history.pushState({}, "", "/admin");
      window.dispatchEvent(new PopStateEvent("popstate"));
    });
    await page.waitForTimeout(200);
  }
  const select = page.getByLabel("Pilih peran");
  if (await select.count()) {
    await select.selectOption(role);
    await page.getByRole("button", { name: /Masuk sebagai/ }).click();
  }
}
async function openFixture(page: Page, reference = "POLA-2026") {
  await page.evaluate((url) => {
    history.pushState({}, "", url);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }, "/user/riwayat");
  await page.getByLabel("Nomor referensi", { exact: true }).fill(reference);
  await page.getByLabel("Kode pemulihan", { exact: true }).fill("DEMO-A-2026");
  await page.getByRole("button", { name: "Buka aduan", exact: true }).click();
}
test("pintu masuk chat: penjelasan, pilihan nyata, bantuan dan keluar sebelum mengetik", async ({
  page,
}) => {
  await page.goto("/user/chat");
  await expect(page.getByRole("heading", { name: "Sebelum bercerita" })).toBeVisible();
  await expect(
    page.getByText(/belum menjadi aduan\. Hindari menulis data pribadi/),
  ).toBeVisible();
  await expect(page.getByLabel("Pesan Anda", { exact: true })).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Gunakan formulir tanpa asisten" }),
  ).toBeVisible();
  await page.screenshot({ path: `${SCREENS}/chat-gate-1440.png` });
  await page
    .locator("#main")
    .getByRole("button", { name: "Keluar Cepat", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toContainText("Akhiri percakapan?");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Sebelum bercerita" })).toBeVisible();
  await page.getByRole("button", { name: "Gunakan formulir tanpa asisten" }).click();
  await expect(page).toHaveURL(/\/user\/lapor\/formulir$/);
});
test("percakapan tidak menjadi aduan dan tidak meninggalkan cerita di localStorage", async ({
  page,
}) => {
  await page.goto("/user/chat");
  await page.getByRole("button", { name: "Mulai bercerita" }).click();
  await page.getByLabel("Pesan Anda", { exact: true }).fill("CERITA-UJI-LOCAL-9F2");
  await page.getByRole("button", { name: "Kirim pesan", exact: true }).click();
  await expect(page.getByText("CERITA-UJI-LOCAL-9F2", { exact: true })).toBeVisible();
  await expect(page.getByText(/belum menjadi aduan/i).first()).toBeVisible();
  const stored = await page.evaluate(() =>
    JSON.stringify({ ...localStorage }).includes("CERITA-UJI-LOCAL-9F2"),
  );
  expect(stored).toBe(false);
  await page.reload();
  await expect(page.getByRole("heading", { name: "Sebelum bercerita" })).toBeVisible();
  await expect(page.getByText("CERITA-UJI-LOCAL-9F2")).toHaveCount(0);
});
test("tinjauan: waktu belum diketahui, persetujuan wajib, kirim ganda tidak menggandakan", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Coba cerita contoh" }).click();
  await page.getByRole("button", { name: "Tinjau aduan", exact: true }).click();
  await expect(page.getByText("Belum diketahui", { exact: true }).first()).toBeVisible();
  await expect(
    page.getByLabel("Saya setuju seluruh percakapan", { exact: false }),
  ).not.toBeChecked();
  await page.screenshot({ path: `${SCREENS}/review-1440.png`, fullPage: true });
  await page.getByRole("button", { name: "Kirim aduan", exact: true }).click();
  await expect(page.getByRole("alert")).toContainText("Centang persetujuan");
  await page.getByLabel("Saya telah memeriksa informasi", { exact: false }).check();
  await page.getByRole("button", { name: "Kirim aduan", exact: true }).dblclick();
  await expect(
    page.getByRole("heading", { name: "Aduan Anda telah diterima." }),
  ).toBeVisible();
  const ref = await page.locator(".credential-card strong").innerText();
  await page.screenshot({ path: `${SCREENS}/receipt-1440.png`, fullPage: true });
  await enter(page, "supervisor");
  await page.getByLabel("Cari aduan").fill(ref);
  await expect(page.locator("tbody tr")).toHaveCount(1);
});
test("setelah keluar cepat dan reload, cerita baru tidak muncul lagi lewat Back", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Coba cerita contoh" }).click();
  await page.getByRole("button", { name: "Tinjau aduan", exact: true }).click();
  await page.getByLabel("Saya telah memeriksa informasi", { exact: false }).check();
  await page.getByRole("button", { name: "Kirim aduan", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Aduan Anda telah diterima." }),
  ).toBeVisible();
  await expect(
    page.getByText(/Jangan bagikan kode akses/),
  ).toBeVisible();
  await page.getByRole("button", { name: "Lihat status aduan" }).click();
  await page
    .getByRole("button", { name: /Keluar Cepat/ })
    .first()
    .click();
  await expect(page).toHaveURL(/informasi-umum$/);
  await page.goBack();
  await expect(
    page.getByText("Mantan suami saya datang ke rumah", { exact: false }),
  ).toHaveCount(0);
  const stored = await page.evaluate(() =>
    JSON.stringify({ ...localStorage }).includes("Mantan suami"),
  );
  expect(stored).toBe(false);
  await page.goto("/user/lapor/diterima");
  await expect(page).toHaveURL(/\/user\/(riwayat|sesi-berakhir)$/);
});
test("petugas: header kasus tetap saat pindah bagian, alasan dan batas ditampilkan", async ({
  page,
}) => {
  await enter(page, "petugas");
  await page.getByRole("link", { name: "Tinjau POLA-2026", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "POLA-2026", exact: true }),
  ).toBeVisible();
  await expect(page.getByText(/Perlu ditinjau petugas/)).toBeVisible();
  await expect(page.getByText(/Tidak ada petugas nyata yang diberi tahu/)).toBeVisible();
  for (const tab of ["Lampiran", "Pelengkapan", "Riwayat", "Ringkasan"]) {
    await page.getByRole("button", { name: tab, exact: false }).first().click();
    await expect(
      page.getByRole("heading", { name: "POLA-2026", exact: true }),
    ).toBeVisible();
  }
  await page.getByRole("link", { name: "Analisis kasus", exact: true }).click();
  await expect(
    page.getByText("N-001 v1 · Keterangan pelapor, belum diverifikasi"),
  ).toBeVisible();
  await page.screenshot({ path: `${SCREENS}/admin-analysis-1440.png`, fullPage: true });
  await page.getByRole("link", { name: "Review aduan", exact: true }).click();
  await page.screenshot({
    path: `${SCREENS}/admin-case-syn001-1440.png`,
    fullPage: true,
  });
});
test("admin teknis tidak melihat cuplikan kasus walau membuka URL langsung", async ({
  page,
}) => {
  await enter(page, "teknis");
  await page.evaluate(() => {
    history.pushState({}, "", "/admin/aduan/POLA-2026");
    window.dispatchEvent(new PopStateEvent("popstate"));
  });
  await expect(page.getByRole("heading", { name: "Akses dibatasi" })).toBeVisible();
  await expect(page.locator("body")).not.toContainText("Mantan suami");
  await page.screenshot({ path: `${SCREENS}/admin-teknis-forbidden-1440.png` });
});
test("agregat: kelompok kecil menahan total dan tabel, tanpa pola berbeda dari data ditahan", async ({
  page,
}) => {
  await enter(page, "supervisor");
  await page.getByRole("link", { name: "Intelijen agregat" }).click();
  await page.getByLabel("Batch analisis").selectOption("Kelompok kecil");
  await expect(
    page.getByRole("heading", { name: "Rincian kelompok ditahan" }),
  ).toBeVisible();
  await expect(page.getByText(/tidak dapat dihitung balik/)).toBeVisible();
  await expect(page.locator("table")).toHaveCount(0);
  await page.screenshot({
    path: `${SCREENS}/admin-agregat-ditahan-1440.png`,
    fullPage: true,
  });
  await page.getByLabel("Batch analisis").selectOption("Tanpa pola");
  await expect(
    page.getByRole("heading", { name: "Belum ada pola yang dapat dirumuskan" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Hasil: belum cukup dukungan" }),
  ).toBeVisible();
  await page.getByLabel("Batch analisis").selectOption("Semua");
  await expect(page.getByText(/Penjelasan alternatif/)).toBeVisible();
  await page.screenshot({
    path: `${SCREENS}/admin-agregat-semua-1440.png`,
    fullPage: true,
  });
});
test("screenshot: beranda, chat, antrean pada lebar desktop dan ponsel", async ({
  page,
}) => {
  for (const [w, h] of [
    [1024, 768],
    [1440, 900],
    [1920, 1080],
  ]) {
    await page.setViewportSize({ width: w, height: h });
    await page.goto("/user");
    await page.screenshot({ path: `${SCREENS}/home-${w}.png` });
    await page.goto("/user/chat");
    await page.getByRole("button", { name: "Mulai bercerita" }).click();
    await page.screenshot({ path: `${SCREENS}/chat-${w}.png` });
    await enter(page, "petugas");
    await page.screenshot({ path: `${SCREENS}/queue-${w}.png`, fullPage: true });
  }
  for (const [w, h] of [
    [390, 844],
    [320, 720],
  ]) {
    await page.setViewportSize({ width: w, height: h });
    for (const path of ["/user", "/user/chat", "/user/lapor/formulir", "/user/riwayat"]) {
      await page.goto(path);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
        path,
      ).toBe(true);
    }
    await page.goto("/user/chat");
    await page.screenshot({ path: `${SCREENS}/gate-${w}.png` });
  }
});

test("nada respons sintetis tidak menampilkan label emosi atau skor", async ({ page }) => {
  await page.goto("/user/chat");
  await page.getByRole("button", { name: "Mulai bercerita" }).click();
  await page.getByText("Alat uji").click();
  await page.getByLabel("Contoh nada respons").selectOption("takut");
  await page.getByLabel("Pesan Anda", { exact: true }).fill("Saya takut bercerita.");
  await page.getByRole("button", { name: "Kirim pesan", exact: true }).click();
  await expect(page.getByText(/Saya ikut menenangkan/)).toBeVisible();
  await expect(page.locator("body")).not.toContainText("Indikator emosi");
  await expect(page.locator("body")).not.toContainText("skor");
});

test("temuan SYN-001: kutipan, versi, tautan sumber dan klaim tanpa dukungan ditahan", async ({
  page,
}) => {
  await enter(page, "supervisor");
  await page.getByRole("link", { name: "Review temuan" }).click();
  await page.getByRole("button", { name: /F-002/ }).click();
  await expect(
    page.getByText(/Tidak ada keterangan pukul 20.00/),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Buka narasi N-001" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Buka E-001 v1" })).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Terima untuk internal" }),
  ).toBeDisabled();
  await page.screenshot({
    path: `${SCREENS}/admin-temuan-ditahan-1440.png`,
    fullPage: true,
  });
});

test("struk menghubungkan aduan baru ke antrean petugas tanpa memuat ulang", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Coba cerita contoh" }).click();
  await page.getByRole("button", { name: "Tinjau aduan", exact: true }).click();
  await page.getByLabel("Saya telah memeriksa informasi", { exact: false }).check();
  await page.getByRole("button", { name: "Kirim aduan", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Aduan Anda telah diterima." }),
  ).toBeVisible();
  const ref = await page.locator(".credential-card strong").innerText();
  await page
    .getByRole("button", { name: /Lihat aduan ini di ruang petugas/ })
    .click();
  await page.getByLabel("Pilih peran").selectOption("petugas");
  await page.getByRole("button", { name: /Masuk sebagai/ }).click();
  await page.getByLabel("Cari aduan").fill(ref);
  await expect(page.getByRole("link", { name: "Tinjau " + ref, exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Tinjau " + ref, exact: true }).click();
  await expect(
    page.getByRole("heading", { name: ref, exact: true }),
  ).toBeVisible();
});
