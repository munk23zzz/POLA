import type { Page, PageScreenshotOptions } from "@playwright/test";

/**
 * One place for QA artifact output.
 *
 * Legacy screenshots live under docs/qa-dua-peran/screens (and, for
 * desktop-layout.spec.ts, docs/qa-desain-awal/screens) and must not be
 * overwritten by a full-suite run. Set POLA_QA_SCREENSHOTS to an isolated
 * directory before running the suite:
 *
 *   POLA_QA_SCREENSHOTS=docs/qa-mobile/raw npx playwright test
 *
 * Unset keeps the historical path so existing one-off runs behave as before.
 */
const configured = (
  globalThis as { process?: { env?: Record<string, string | undefined> } }
).process?.env?.POLA_QA_SCREENSHOTS?.trim();

/** Resolve one test file's default screenshot directory, overridable once. */
export function screensDir(fallback = "docs/qa-dua-peran/screens") {
  return configured || fallback;
}

export const SCREENS = screensDir();

/** Screenshot with a name relative to the configurable QA directory. */
export async function shot(
  page: Page,
  name: string,
  options: Omit<PageScreenshotOptions, "path"> = {},
) {
  return page.screenshot({ path: `${SCREENS}/${name}`, ...options });
}
