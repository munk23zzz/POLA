import type { Page } from "@playwright/test";
// Actor handoff without remounting the intentionally memory-only report store.
export async function spaRoute(page: Page, path: string) {
  await page.evaluate(url => {
    history.pushState({}, "", url);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }, path);
}
