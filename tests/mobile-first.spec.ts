import { expect, test, type Locator, type Page } from "@playwright/test";
import { shot } from "./qa-env";
import { spaRoute } from "./spa-route";
import {
  INTERNAL_NOTE,
  PUBLIC_MESSAGE,
  answerCompleteness,
  publishStatus,
  requestCompleteness,
  submitChatReport,
} from "./two-role-flow";

/**
 * Mobile-first acceptance suite for the two-role build.
 *
 * Touch is emulated for the whole file (navigator.maxTouchPoints > 0 and
 * tap-driven helpers). It is still browser emulation: physical iOS/Android
 * keyboards and screen readers are not exercised here.
 */

test.use({ hasTouch: true });

const failOnPageErrors = (page: Page) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  return () => expect(errors, "uncaught page errors").toEqual([]);
};

async function noHorizontalOverflow(page: Page, label: string) {
  // The document itself must never gain a horizontal scrollbar. Decorative
  // elements may cross the edge inside an overflow-clipped section, so the
  // document scrollWidth is the contract, not every element's bounding box.
  const overflow = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    bodyScrollWidth: document.body.scrollWidth,
    innerWidth: window.innerWidth,
  }));
  expect(overflow.scrollWidth, `${label}: document scrolls sideways`).toBeLessThanOrEqual(
    overflow.innerWidth,
  );
  expect(overflow.bodyScrollWidth, `${label}: body scrolls sideways`).toBeLessThanOrEqual(
    overflow.innerWidth,
  );
}

async function insideViewport(page: Page, locator: Locator, label: string) {
  await locator.scrollIntoViewIfNeeded();
  const box = await locator.boundingBox();
  expect(box, `${label}: no layout box`).not.toBeNull();
  const viewport = page.viewportSize()!;
  expect(box!.x, `${label}: clipped on the left`).toBeGreaterThanOrEqual(-1);
  expect(box!.x + box!.width, `${label}: clipped on the right`).toBeLessThanOrEqual(
    viewport.width + 1,
  );
}

async function target44(locator: Locator, label: string) {
  const box = await locator.boundingBox();
  expect(box, `${label}: no layout box`).not.toBeNull();
  expect(box!.width, `${label}: width below 44px`).toBeGreaterThanOrEqual(44);
  expect(box!.height, `${label}: height below 44px`).toBeGreaterThanOrEqual(44);
}

const publicRoutes = [
  ["/", "beranda"],
  ["/user", "gerbang pelapor"],
  ["/user/chat", "gerbang chat"],
  ["/user/lapor/formulir", "formulir"],
  ["/user/riwayat", "riwayat"],
] as const;

test("touch journey: new reference, petugas, pelapor, petugas, public/internal separation", async ({
  page,
}) => {
  const assertNoErrors = failOnPageErrors(page);
  await page.setViewportSize({ width: 390, height: 844 });

  // Reporter creates one new synthetic reference through the chat intake.
  const { reference, code } = await submitChatReport(page);
  expect(reference).toMatch(/^POLA-[A-Z0-9-]+$/);
  expect(code.length).toBeGreaterThan(0);

  // Receipt is a public surface: no staff shortcuts and no internal notes yet.
  await expect(page.locator('a[href*="/petugas"], a[href*="/admin"]')).toHaveCount(0);
  await shot(page, "mobile-first-receipt-390.png", { fullPage: true });

  // Petugas requests completeness on that exact reference.
  await requestCompleteness(page, reference);
  // Internal note is only rendered in the staff audit trail.
  await page
    .getByRole("button", { name: /Riwayat/ })
    .first()
    .click();
  await expect(page.getByText(INTERNAL_NOTE, { exact: true }).first()).toBeVisible();
  await shot(page, "mobile-first-petugas-permintaan-390.png", { fullPage: true });

  // Reporter answers the public question.
  await answerCompleteness(page, reference);
  await shot(page, "mobile-first-pelapor-jawaban-390.png", { fullPage: true });

  // Petugas reads the answer, keeps a private note and publishes a status.
  await publishStatus(page, reference);
  await page
    .getByRole("button", { name: /Riwayat/ })
    .first()
    .click();
  await expect(page.getByText(INTERNAL_NOTE, { exact: true }).first()).toBeVisible();
  await shot(page, "mobile-first-petugas-tindak-lanjut-390.png", { fullPage: true });

  // Reporter sees the public message, never the internal note or staff routes.
  await spaRoute(page, `/user/aduan/${reference}`);
  await expect(page.getByText(PUBLIC_MESSAGE, { exact: true }).first()).toBeVisible();
  await expect(page.getByText(INTERNAL_NOTE)).toHaveCount(0);
  await expect(page.getByText(/catatan internal/i)).toHaveCount(0);
  await expect(page.locator('a[href*="/petugas"], a[href*="/admin"]')).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Petugas", exact: true })).toHaveCount(
    0,
  );
  await shot(page, "mobile-first-pelapor-publik-390.png", { fullPage: true });

  assertNoErrors();
});

for (const [width, height, label] of [
  [320, 568, "320"],
  [360, 800, "360"],
  [390, 844, "390"],
  [430, 932, "430"],
  [844, 390, "landscape"],
  [768, 1024, "tablet"],
  [1440, 900, "desktop"],
] as const) {
  test(`responsive ${label}: public pages reflow, focusable controls stay reachable`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    const assertNoErrors = failOnPageErrors(page);

    for (const [route, name] of publicRoutes) {
      await page.goto(route);
      await noHorizontalOverflow(page, `${name} ${width}x${height}`);
      await expect(page.locator("#main, main").first()).toBeVisible();
      await expect(
        page.getByRole("link", { name: /^(Petugas|Admin|Ruang petugas)$/ }),
      ).toHaveCount(0);
    }

    await page.goto("/user/chat");
    await insideViewport(
      page,
      page.getByRole("button", { name: "Mulai bercerita" }),
      `chat CTA ${width}`,
    );
    await target44(
      page.getByRole("button", { name: "Mulai bercerita" }),
      `chat CTA ${width}`,
    );
    await insideViewport(
      page,
      page.getByRole("button", { name: "Gunakan formulir tanpa asisten" }),
      `chat fallback ${width}`,
    );

    await page.goto("/user/lapor/formulir");
    await insideViewport(
      page,
      page.getByLabel("Cerita kejadian", { exact: true }),
      `form field ${width}`,
    );
    await insideViewport(
      page,
      page.getByRole("button", { name: "Lanjut", exact: true }),
      `form next ${width}`,
    );
    await target44(
      page.getByRole("button", { name: "Lanjut", exact: true }),
      `form next ${width}`,
    );

    await page.goto("/petugas");
    await insideViewport(
      page,
      page.getByRole("button", { name: "Masuk ke ruang petugas", exact: true }),
      `staff gate ${width}`,
    );
    await target44(
      page.getByRole("button", { name: "Masuk ke ruang petugas", exact: true }),
      `staff gate ${width}`,
    );
    await noHorizontalOverflow(page, `staff gate ${width}x${height}`);

    assertNoErrors();
  });
}

for (const [width, height, label] of [
  [320, 568, "320"],
  [390, 844, "390"],
  [768, 1024, "tablet"],
  [1440, 900, "desktop"],
] as const) {
  test(`responsive ${label}: petugas queue and detail remain scannable without sideways scroll`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height });
    await page.goto("/petugas");
    await page
      .getByRole("button", { name: "Masuk ke ruang petugas", exact: true })
      .click();
    await expect(page.getByLabel("Cari aduan")).toBeVisible();
    await noHorizontalOverflow(page, `queue ${width}x${height}`);
    await insideViewport(
      page,
      page.getByRole("link", { name: "Tinjau POLA-2026", exact: true }),
      `queue case link ${width}`,
    );
    await target44(
      page.getByRole("link", { name: "Tinjau POLA-2026", exact: true }),
      `queue case link ${width}`,
    );

    await page.getByRole("link", { name: "Tinjau POLA-2026", exact: true }).click();
    await noHorizontalOverflow(page, `case detail ${width}x${height}`);
    for (const tab of ["Ringkasan", "Lampiran", "Pelengkapan", "Riwayat"]) {
      const control = page.getByRole("button", { name: tab, exact: false }).first();
      await insideViewport(page, control, `${tab} tab ${width}`);
      await target44(control, `${tab} tab ${width}`);
    }
    await shot(page, `mobile-first-petugas-detail-${width}.png`, { fullPage: true });
  });
}

test("touch: virtual keyboard shrink keeps composer and send action reachable", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/user/chat");
  await page.getByRole("button", { name: "Mulai bercerita" }).click();
  const composer = page.getByLabel("Pesan Anda", { exact: true });
  await composer.fill("Pesan sintetis saat keyboard terbuka.");
  await composer.focus();

  // Chromium cannot raise a real on-screen keyboard; shrinking the viewport to
  // the visualViewport height is the deterministic stand-in.
  await page.setViewportSize({ width: 390, height: 400 });
  await expect(composer).toBeInViewport();
  await expect(
    page.getByRole("button", { name: "Kirim pesan", exact: true }),
  ).toBeInViewport();
  await noHorizontalOverflow(page, "chat with emulated keyboard");
  await insideViewport(
    page,
    page.getByRole("button", { name: "Kirim pesan", exact: true }),
    "composer send",
  );
  await shot(page, "mobile-first-chat-keyboard-390.png");

  // Landscape phone: the same composer must survive the shorter height.
  await page.setViewportSize({ width: 844, height: 390 });
  await expect(composer).toBeInViewport();
  await expect(
    page.getByRole("button", { name: "Kirim pesan", exact: true }),
  ).toBeInViewport();
  await noHorizontalOverflow(page, "chat landscape 844x390");
  await shot(page, "mobile-first-chat-landscape-844.png");
});

test("keyboard focus: visible ring on primary controls and focus return from dialog", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/user/chat");
  const cta = page.getByRole("button", { name: "Mulai bercerita" });
  for (
    let i = 0;
    i < 15 && !(await cta.evaluate((el) => el === document.activeElement));
    i++
  ) {
    await page.keyboard.press("Tab");
  }
  await expect(cta).toBeFocused();
  const ring = await cta.evaluate((el) => {
    const style = getComputedStyle(el);
    return {
      style: style.outlineStyle,
      width: parseFloat(style.outlineWidth),
      color: style.outlineColor,
    };
  });
  expect(ring.style).not.toBe("none");
  expect(ring.width).toBeGreaterThanOrEqual(2);
  expect(ring.color).not.toBe("rgba(0, 0, 0, 0)");

  await page.keyboard.press("Enter");
  await page.getByRole("button", { name: "Akhiri sesi", exact: true }).focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: "Akhiri sesi", exact: true }),
  ).toBeFocused();
});

test("reduced motion: dialog opens without animation and keeps keyboard behaviour", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/user/chat");
  await page.getByRole("button", { name: "Mulai bercerita" }).click();
  await page.getByRole("button", { name: "Akhiri sesi", exact: true }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  expect(await dialog.evaluate((el) => el.getAnimations().length)).toBe(0);
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);

  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.getByLabel("Pesan Anda", { exact: true })).toBeVisible();
});

for (const width of [390, 1440] as const) {
  test(`200% text at ${width}px: content and primary actions stay operable`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const [route, name] of publicRoutes) {
      await page.goto(route);
      const cta = page
        .getByRole("button", { name: /Mulai bercerita|Lanjut|Buka aduan/ })
        .filter({ visible: true })
        .first();
      const beforeSize = (await cta.count())
        ? await cta.evaluate((el) => parseFloat(getComputedStyle(el).fontSize))
        : 0;
      // Double every computed font size once: a deterministic text-only zoom
      // (browser text resize), independent of media queries or page zoom.
      await page.evaluate(() => {
        for (const el of document.querySelectorAll<HTMLElement>("body *")) {
          const size = parseFloat(getComputedStyle(el).fontSize);
          if (size > 0) el.style.fontSize = `${size * 2}px`;
        }
      });
      // At 1440 the enlarged text must reflow without sideways page scroll.
      // On a phone the SC 1.4.4 contract is that content/function remain
      // available (the fixed rail may scroll sideways), not that 195 CSS px
      // of text is forced to fit.
      if (width >= 768) await noHorizontalOverflow(page, `${name} 200% text @${width}`);
      if (beforeSize > 0) {
        const afterSize = await cta.evaluate((el) =>
          parseFloat(getComputedStyle(el).fontSize),
        );
        expect(afterSize, `${name}: CTA text did not enlarge`).toBeGreaterThanOrEqual(
          beforeSize * 1.9,
        );
        await expect(cta).toBeVisible();
        await target44(cta, `${name} CTA at 200% text @${width}`);
        await cta.focus();
        await expect(cta).toBeFocused();
      }
      await expect(page.getByRole("heading").first()).toBeVisible();
    }
  });
}
