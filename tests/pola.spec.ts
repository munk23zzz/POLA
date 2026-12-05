import { spaRoute } from "./spa-route";
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { SCREENS } from "./qa-env";
test("chat sampai kirim, kunci, verifikasi dan kelengkapan", async ({ page }) => {
  await page.goto("/");
  await page
    .getByLabel("Cerita awal Anda")
    .fill("Cerita fiktif tentang kejadian di rumah.");
  await page.getByRole("button", { name: "Mulai bercerita" }).click();
  await expect(
    page.getByText("Cerita fiktif tentang kejadian di rumah.", { exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Ya, aman", exact: true }).click();
  await page.getByRole("button", { name: "Korban", exact: true }).click();
  await page.getByRole("button", { name: "Belum ingat", exact: true }).click();
  await page
    .getByRole("button", { name: "Belum ingin menjelaskan", exact: true })
    .click();
  await page.getByRole("button", { name: "Tinjau aduan", exact: true }).click();
  await page.getByLabel("Nama pelapor", { exact: true }).fill("Dina Fiktif");
  // Tombol aktif dan menjelaskan sebabnya saat diklik (bukan mati tanpa
  // umpan balik): klik tanpa centang harus memunculkan pesan + fokus.
  await page.getByRole("button", { name: "Kirim aduan", exact: true }).click();
  await expect(page.getByRole("alert")).toContainText("Centang persetujuan");
  await page.getByLabel("Saya telah memeriksa informasi", { exact: false }).check();
  await page.getByLabel("Saya setuju seluruh percakapan", { exact: false }).check();
  await page.getByRole("button", { name: "Kirim aduan", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Aduan Anda telah diterima." }),
  ).toBeVisible();
  const ref = await page.locator(".credential-card strong").innerText();
  await page.getByRole("button", { name: "Tampilkan kode", exact: true }).click();
  const code = await page.locator(".credential-card code").innerText();
  await page.getByRole("button", { name: "Lihat status aduan" }).click();
  await page.getByRole("button", { name: "Kunci riwayat", exact: true }).click();
  await expect(
    page.getByText("Cerita fiktif tentang kejadian di rumah.", { exact: true }),
  ).toHaveCount(0);
  await page.getByLabel("Nomor referensi", { exact: true }).fill(ref);
  await page.getByLabel("Kode pemulihan", { exact: true }).fill(code);
  await page.getByRole("button", { name: "Buka aduan", exact: true }).click();
  await page.evaluate(() => {
    history.pushState({}, "", "/petugas");
    window.dispatchEvent(new PopStateEvent("popstate"));
  });
  await page.getByRole("button", { name: "Masuk ke ruang petugas" }).click();
  await page.getByRole("link", { name: "Tinjau " + ref, exact: true }).click();
  await page.getByLabel("Tindakan", { exact: true }).selectOption("request");
  await page.getByLabel("Pertanyaan 1", { exact: true }).fill("Perkiraan waktu kejadian");
  await page.getByRole("button", { name: "Tambah pertanyaan" }).click();
  await page.getByLabel("Pertanyaan 2", { exact: true }).fill("Lokasi layanan");
  await page
    .getByLabel("Catatan internal review", { exact: true })
    .fill("Klarifikasi demo");
  await page.getByRole("button", { name: "Kirim permintaan" }).click();
  await page.evaluate((url) => {
    history.pushState({}, "", url);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }, "/user/aduan/" + ref);
  await page.getByRole("button", { name: "Lengkapi aduan", exact: true }).click();
  await page
    .getByLabel("Perkiraan waktu kejadian", { exact: true })
    .fill("Sekitar minggu lalu");
  await page.getByLabel("Lokasi layanan", { exact: true }).fill("Lokasi fiktif");
  await page.getByRole("button", { name: "Tinjau tambahan" }).click();
  await page.getByRole("button", { name: "Kirim kelengkapan" }).click();
  await expect(
    page.getByRole("heading", { name: "Pelengkapan diterima", exact: true }),
  ).toBeVisible();
  await expect(page.getByText(ref, { exact: true })).toBeVisible();
  await spaRoute(page, "/petugas/aduan/" + ref);
  await expect(page.getByRole("heading", { name: ref, exact: true })).toBeVisible();
  await page.getByRole("button", {name: /Pelengkapan/}).first().click();
  await expect(page.getByText("Sekitar minggu lalu", {exact:true})).toBeVisible();
  await expect(page.getByText("Lokasi fiktif", {exact:true})).toBeVisible();
  await page.getByLabel("Catatan internal review", {exact:true}).fill("CATATAN-PRIVAT-73");
  await page.getByRole("button", {name:"Simpan review", exact:true}).click();
  await page.getByLabel("Tindakan", {exact:true}).selectOption("status");
  await page.getByLabel("Status berikutnya").selectOption("Dalam tindak lanjut");
  await page.getByLabel("Pesan untuk pelapor").fill("Jawaban diterima, pendampingan dilanjutkan.");
  await page.getByRole("button", {name:"Simpan status"}).click();
  await expect(page.locator(".staff-case-heading")).toContainText("Dalam tindak lanjut");
  await spaRoute(page, "/user/riwayat");
  await page.getByLabel("Nomor referensi", {exact:true}).fill(ref);
  await page.getByLabel("Kode pemulihan", {exact:true}).fill(code);
  await page.getByRole("button", {name:"Buka aduan",exact:true}).click();
  await expect(page.getByText("Jawaban diterima, pendampingan dilanjutkan.", {exact:true})).toBeVisible();
  await expect(page.locator("body")).not.toContainText(/CATATAN-PRIVAT-73|Klarifikasi demo/);
  await expect(page.locator('a[href*="/petugas"], a[href*="/admin"]')).toHaveCount(0);
});
test("form langsung, validasi, consent dan timeout", async ({ page }) => {
  await page.goto("/user/lapor/formulir");
  await page.getByRole("button", { name: "Lanjut", exact: true }).click();
  await expect(
    page.getByText("Tuliskan cerita singkat sebelum melanjutkan."),
  ).toBeVisible();
  await page
    .getByLabel("Cerita kejadian", { exact: true })
    .fill("Kejadian demo non-grafis.");
  await page.getByRole("button", { name: "Lanjut", exact: true }).click();
  await page.getByRole("combobox").selectOption("Saksi");
  await page.getByLabel("Nama pelapor", { exact: true }).fill("Saksi Fiktif");
  await page.getByRole("button", { name: "Lanjut", exact: true }).click();
  await page.getByRole("button", { name: "Tinjau aduan", exact: true }).click();
  await page.getByLabel("Saya telah memeriksa informasi", { exact: false }).check();
  await page.locator(".demo-controls summary").click();
  await page.getByLabel("Uji kegagalan pengiriman").check();
  await page.getByRole("button", { name: "Kirim aduan", exact: true }).click();
  await expect(
    page.getByText("Penerimaan belum dapat dikonfirmasi.", { exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Kembali ke tinjauan", exact: true }).click();
  await page.getByRole("button", { name: "Kirim aduan", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "Aduan Anda telah diterima." }),
  ).toBeVisible();
});
test("riwayat terlindungi, keluar cepat dan back", async ({ page }) => {
  await page.goto("/user/aduan/POLA-2026");
  await expect(page).toHaveURL(/riwayat/);
  await page.getByLabel("Nomor referensi", { exact: true }).fill("SALAH");
  await page.getByLabel("Kode pemulihan", { exact: true }).fill("SALAH");
  await page.getByRole("button", { name: "Buka aduan", exact: true }).click();
  await expect(page.getByRole("alert")).toContainText("Riwayat belum bisa dibuka");
    await page.getByLabel("Nomor referensi", { exact: true }).fill("POLA-2026");
    await page.getByLabel("Kode pemulihan", { exact: true }).fill("CERITA-DEMO-2026");
  await page.getByRole("button", { name: "Buka aduan", exact: true }).click();
  await expect(page.getByText("Perlu dilengkapi", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Keluar Cepat", exact: true }).click();
  await expect(page).toHaveURL(/informasi-umum/);
  await expect(page.getByText(/Dina/)).toHaveCount(0);
  await page.goBack();
  await expect(page.getByText("Perlu dilengkapi", { exact: true })).toHaveCount(0);
});
test("desktop responsive, aksesibilitas, screenshot", async ({ page }) => {
  for (const width of [1280, 1440, 1536]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of [
      "/",
      "/user/chat",
      "/user/lapor/formulir",
      "/user/riwayat",
      "/user/bantuan",
      "/user/cara-melapor",
    ]) {
      await page.goto(route);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      ).toBe(true);
    }
  }
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const route of ["/", "/user/riwayat", "/user/lapor/formulir", "/user/chat"]) {
    await page.goto(route);
    const a = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(a.violations).toEqual([]);
  }
  await page.goto("/");
  await page.screenshot({
    path: `${SCREENS}/portal-beranda.png`,
    fullPage: true,
  });
  await page.goto("/user/riwayat");
  await page.screenshot({
    path: `${SCREENS}/portal-riwayat.png`,
    fullPage: true,
  });
});

test("foto opsional, hapus preview, respons gagal dan keluar saat dialog", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByLabel("Cerita awal Anda").fill("Cerita demo untuk pengujian foto.");
  await page.getByRole("button", { name: "Mulai bercerita" }).click();
  await page.locator(".demo-controls summary").click();
  await page.getByLabel("Uji respons gagal").check();
  await page.getByRole("button", { name: "Ya, aman", exact: true }).click();
  await expect(page.getByRole("alert")).toContainText("Respons belum tersedia");
  await page.getByRole("button", { name: "Coba lagi", exact: true }).click();
  await expect(page.getByRole("button", { name: "Korban", exact: true })).toBeVisible();
  await page.locator(".chat-attachments summary").click();
  await page.getByLabel("Pilih foto bukti").setInputFiles({
    name: "salah.pdf",
    mimeType: "application/pdf",
    buffer: Buffer.from("demo"),
  });
  await expect(page.getByText("Gunakan foto JPEG, PNG, atau WebP.")).toBeVisible();
  await page.getByLabel("Pilih foto bukti").setInputFiles({
    name: "foto-demo.png",
    mimeType: "image/png",
    buffer: Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Y9Z7yMAAAAASUVORK5CYII=",
      "base64",
    ),
  });
  await expect(page.getByRole("img", { name: "Preview foto-demo.png" })).toBeVisible();
  await page.getByRole("button", { name: "Hapus foto foto-demo.png" }).click();
  await expect(page.getByRole("img", { name: "Preview foto-demo.png" })).toHaveCount(0);
  await page.getByRole("button", { name: "Akhiri sesi", exact: true }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page
    .getByRole("dialog")
    .getByRole("button", { name: "Keluar Cepat", exact: true })
    .click();
  await expect(page).toHaveURL(/informasi-umum/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});
test("tinjauan dapat diperbaiki dan kelengkapan diperiksa aksesibilitas", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByLabel("Cerita awal Anda").fill("Cerita awal fiktif");
  await page.getByRole("button", { name: "Mulai bercerita" }).click();
  await page.getByRole("button", { name: "Tinjau aduan", exact: true }).click();
  await page.getByRole("button", { name: "Ubah informasi" }).click();
  await page
    .getByLabel("Cerita kejadian", { exact: true })
    .fill("Cerita telah diperbaiki");
  await page.getByLabel("Nama pelapor", { exact: true }).fill("Dina Fiktif");
  await page.getByRole("combobox").selectOption("Saksi");
  await page.getByRole("button", { name: "Tutup edit" }).click();
  await expect(page.getByText("Cerita telah diperbaiki", { exact: true })).toBeVisible();
  let a = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(a.violations).toEqual([]);
  await page.goto("/user/riwayat");
    await page.getByLabel("Nomor referensi", { exact: true }).fill("POLA-2026");
    await page.getByLabel("Kode pemulihan", { exact: true }).fill("CERITA-DEMO-2026");
  await page.getByRole("button", { name: "Buka aduan", exact: true }).click();
  await page.getByRole("button", { name: "Lengkapi aduan", exact: true }).click();
  a = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
  expect(a.violations).toEqual([]);
  await page.getByRole("button", { name: "Tinjau tambahan" }).click();
  await expect(page.getByRole("alert")).toContainText("Lengkapi kedua jawaban");
});

test("chat fullscreen menjaga composer di viewport pada layar desktop", async ({
  page,
}) => {
  for (const [width, height] of [
    [1280, 720],
    [1440, 900],
    [1920, 1080],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/user/chat");
    await page.getByRole("button", { name: "Mulai bercerita" }).click();
    expect(
      await page.evaluate(() => document.documentElement.scrollHeight <= innerHeight),
    ).toBe(true);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
    ).toBe(true);
    const rect = await page.getByLabel("Pesan Anda", { exact: true }).boundingBox();
    expect(rect!.y + rect!.height).toBeLessThanOrEqual(height);
    await page
      .getByLabel("Pesan Anda", { exact: true })
      .fill("Cerita fiktif untuk uji layar.");
    await page.getByRole("button", { name: "Kirim pesan", exact: true }).click();
    await page.getByRole("button", { name: "Ya, aman", exact: true }).waitFor();
    await page.getByRole("button", { name: "Ya, aman", exact: true }).click();
    await page.getByRole("button", { name: "Korban", exact: true }).waitFor();
    const after = await page.getByLabel("Pesan Anda", { exact: true }).boundingBox();
    expect(after!.y + after!.height).toBeLessThanOrEqual(height);
    if (width === 1440)
      await page.screenshot({
        path: `${SCREENS}/portal-chat-fullscreen.png`,
      });
  }
});
