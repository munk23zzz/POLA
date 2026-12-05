import { expect, type Locator, type Page } from "@playwright/test";
import { spaRoute } from "./spa-route";

/**
 * Shared two-role journey used by the mobile-first suite. Kept intentionally
 * small: every step mirrors a flow already proven by tests/staff.spec.ts and
 * tests/pola.spec.ts, but works with either pointer or touch input.
 *
 * All hand-offs use SPA routing. The report store is memory-only; page.goto
 * would reload the app and drop the freshly submitted reference.
 */

export const STORY =
  "Cerita sintetis mobile: ejekan berulang di grup kelas sejak minggu lalu.";
export const INTERNAL_NOTE = "CATATAN-INTERNAL-MOBILE-4F7";
export const PUBLIC_MESSAGE =
  "Terima kasih, pendampingan lanjutan sedang dijadwalkan dalam simulasi.";
export const QUESTION = "Kapan kejadian terakhir berlangsung?";
export const ANSWER = "Sekitar minggu lalu, menjelang sore.";

async function act(page: Page, target: Locator) {
  // Let Playwright scroll and wait for stability. A manual
  // scrollIntoViewIfNeeded can return before CSS smooth scrolling settles,
  // which makes a following tap land on the previous position.
  if (await page.evaluate(() => navigator.maxTouchPoints > 0)) {
    await target.tap();
  } else {
    await target.click();
  }
}

/** Enter the staff workspace through the single-button gate, tolerating an
 * already-authenticated session left by an earlier step. */
export async function enterStaff(page: Page) {
  const gate = page.getByRole("button", {
    name: "Masuk ke ruang petugas",
    exact: true,
  });
  const queue = page.getByLabel("Cari aduan");
  await expect(gate.or(queue).first()).toBeVisible();
  if (await gate.isVisible()) await act(page, gate);
  await expect(queue).toBeVisible();
}

/** Reporter: complete the chat intake and return the generated credentials. */
export async function submitChatReport(page: Page) {
  await page.goto("/user");
  await page.getByLabel("Cerita awal Anda").fill(STORY);
  await act(page, page.getByRole("button", { name: "Mulai bercerita" }));
  await expect(page.getByText(STORY, { exact: true })).toBeVisible();
  for (const answer of ["Ya, aman", "Korban", "Belum ingat", "Belum ingin menjelaskan"]) {
    await act(page, page.getByRole("button", { name: answer, exact: true }));
  }
  await act(page, page.getByRole("button", { name: "Tinjau aduan", exact: true }));
  await page.getByLabel("Nama pelapor", { exact: true }).fill("Pelapor Mobile Fiktif");
  await page.getByLabel("Saya telah memeriksa informasi", { exact: false }).check();
  await page.getByLabel("Saya setuju seluruh percakapan", { exact: false }).check();
  await act(page, page.getByRole("button", { name: "Kirim aduan", exact: true }));
  await expect(
    page.getByRole("heading", { name: "Aduan Anda telah diterima." }),
  ).toBeVisible();
  const reference = (await page.locator(".credential-card strong").innerText()).trim();
  await act(page, page.getByRole("button", { name: "Tampilkan kode", exact: true }));
  const code = (await page.locator(".credential-card code").innerText()).trim();
  await act(page, page.getByRole("button", { name: "Lihat status aduan" }));
  return { reference, code };
}

/** Reporter: reopen a case with reference + recovery code. */
export async function openReporterCase(page: Page, reference: string, code: string) {
  await spaRoute(page, "/user/riwayat");
  await page.getByLabel("Nomor referensi", { exact: true }).fill(reference);
  await page.getByLabel("Kode pemulihan", { exact: true }).fill(code);
  await act(page, page.getByRole("button", { name: "Buka aduan", exact: true }));
}

/** Staff: find the reference in the queue and request completeness. */
export async function requestCompleteness(
  page: Page,
  reference: string,
  question = QUESTION,
) {
  await spaRoute(page, "/petugas");
  await enterStaff(page);
  await page.getByLabel("Cari aduan").fill(reference);
  await act(
    page,
    page
      .getByRole("link", { name: `Tinjau ${reference}`, exact: true })
      .filter({ visible: true })
      .first(),
  );
  await expect(page.getByRole("heading", { name: reference, exact: true })).toBeVisible();
  await page.getByLabel("Tindakan", { exact: true }).selectOption("request");
  await page.getByLabel("Pertanyaan 1", { exact: true }).fill(question);
  await page.getByLabel("Catatan internal review", { exact: true }).fill(INTERNAL_NOTE);
  await act(page, page.getByRole("button", { name: "Kirim permintaan" }));
  await expect(page.locator(".staff-case-heading")).toContainText("Perlu dilengkapi");
}

/** Reporter: answer the staff question on the same reference. */
export async function answerCompleteness(
  page: Page,
  reference: string,
  question = QUESTION,
  answer = ANSWER,
) {
  await spaRoute(page, `/user/aduan/${reference}`);
  await act(page, page.getByRole("button", { name: "Lengkapi aduan", exact: true }));
  await page.getByLabel(question, { exact: true }).fill(answer);
  await act(page, page.getByRole("button", { name: "Tinjau tambahan" }));
  await act(page, page.getByRole("button", { name: "Kirim kelengkapan" }));
  await expect(
    page.getByRole("heading", { name: "Pelengkapan diterima", exact: true }),
  ).toBeVisible();
}

/** Staff: read the answer, keep an internal note, publish a public status. */
export async function publishStatus(
  page: Page,
  reference: string,
  internalNote = INTERNAL_NOTE,
  publicMessage = PUBLIC_MESSAGE,
) {
  await spaRoute(page, `/petugas/aduan/${reference}`);
  await expect(page.getByRole("heading", { name: reference, exact: true })).toBeVisible();
  await act(page, page.getByRole("button", { name: /Pelengkapan/ }).first());
  await expect(page.getByText(ANSWER, { exact: true })).toBeVisible();
  await page.getByLabel("Catatan internal review", { exact: true }).fill(internalNote);
  await act(page, page.getByRole("button", { name: "Simpan review", exact: true }));
  await page.getByLabel("Tindakan", { exact: true }).selectOption("status");
  await page.getByLabel("Status berikutnya").selectOption("Dalam tindak lanjut");
  await page.getByLabel("Pesan untuk pelapor").fill(publicMessage);
  await act(page, page.getByRole("button", { name: "Simpan status" }));
  await expect(page.locator(".staff-case-heading")).toContainText("Dalam tindak lanjut");
}
