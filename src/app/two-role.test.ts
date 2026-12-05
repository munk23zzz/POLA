import { createElement as h } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { AppProviders } from "./providers/AppProviders";
import { staffAliasTarget } from "./staff-routes";
import { AppRouter } from "./router";
import { STAFF_SESSION_KEY, writeStaffSession } from "./providers/staff-session";
import { StaffDemoEntryPage } from "@/features/case-management/pages/StaffDemoEntryPage";
import { fixture } from "@/demo/fixtures/complaints";
import { assignCase } from "@/entities/complaint/model/workspace";
import { staffAction, answerRequest } from "@/entities/complaint/model/transitions";
import { Detail } from "@/features/tracking/pages/ComplaintStatusPage";
import { Receipt } from "@/features/reporting/pages/ReceiptPage";
function setup(enabled = false) {
  const values = new Map<string, string>();
  const storage = {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => {
      values.set(key, value);
    },
    removeItem: (key: string) => {
      values.delete(key);
    },
  };
  if (enabled) writeStaffSession(true, storage);
  vi.stubGlobal("window", { sessionStorage: storage });
  vi.stubGlobal("sessionStorage", storage);
  return storage;
}
function route(path: string) {
  return renderToStaticMarkup(
    h(
      MemoryRouter,
      { initialEntries: [path] },
      h(AppProviders, { children: h(AppRouter) }),
    ),
  );
}
afterEach(() => vi.unstubAllGlobals());
describe("two-role rendering and workflow", () => {
  it("preserves operational and retired deep links, query and hash without redirect loops", () => {
    for (const suffix of ["", "/aduan/POLA-2026/bukti", "/pengguna", "/pengaturan"]) {
      const target = staffAliasTarget({
        pathname: "/admin" + suffix,
        search: "?filter=aktif",
        hash: "#sumber",
      });
      expect(target).toBe("/petugas" + suffix + "?filter=aktif#sumber");
      expect(
        staffAliasTarget({ pathname: "/petugas" + suffix, search: "", hash: "" }),
      ).toBe("/petugas" + suffix);
    }
  });
  it("offers exactly one explicit entry button and no role selector", () => {
    const html = renderToStaticMarkup(h(StaffDemoEntryPage, { enter: () => {} }));
    expect(html.match(/<button/g)).toHaveLength(1);
    expect(html).toContain("Masuk ke ruang petugas");
    expect(html).not.toContain("<select");
  });
  it.each([
    "/petugas",
    "/petugas/aduan/POLA-2026",
    "/petugas/aduan/POLA-2026/bukti",
    "/petugas/temuan",
    "/petugas/audit",
  ])("gates the initial render at %s", (path) => {
    setup();
    const html = route(path);
    expect(html).toContain("Masuk ke ruang petugas");
    expect(html).not.toContain("POLA-2026");
    expect(html).not.toContain("staff-sidebar");
  });
  it.each(["pengguna", "pengaturan"])(
    "retires %s even after explicit staff entry",
    (path) => {
      setup(true);
      const html = route("/petugas/" + path);
      expect(html).toContain("Halaman tidak tersedia");
      expect(html).not.toContain("Nonaktifkan");
      expect(html).not.toContain("Simpan konfigurasi");
    },
  );
  it("keeps all operational navigation for the single staff role", () => {
    setup(true);
    const html = route("/petugas");
    for (const label of [
      "Penugasan",
      "Perlu perhatian",
      "Intelijen agregat",
      "Review temuan",
      "Jejak aktivitas",
      "Pedoman &amp; SOP",
      "Akhiri sesi",
    ])
      expect(html).toContain(label);
    expect(html).not.toContain("/petugas/pengguna");
    expect(html).not.toContain("/petugas/pengaturan");
  });
  it("does not auto-enable staff from the public portal", () => {
    const s = setup();
    route("/user");
    expect(s.getItem(STAFF_SESSION_KEY)).toBeNull();
  });
  it("handles the same reference through assignment, request, answer, review and closure without exposing internal notes", () => {
    let c = { ...fixture(), status: "Diterima" as const };
    const original = c.draft.story;
    let next = assignCase(c, "petugas", "Raka", "INTERNAL_ASSIGNMENT");
    next = staffAction(next, {
      kind: "request",
      questions: ["Kapan kejadian?"],
      note: "INTERNAL_REQUEST",
    });
    next = answerRequest(next, ["Belum diketahui"]);
    next = staffAction(next, { kind: "review", note: "INTERNAL_REVIEW" });
    next = staffAction(next, {
      kind: "status",
      status: "Dalam tindak lanjut",
      note: "Pendampingan sedang disiapkan.",
    });
    next = staffAction(next, {
      kind: "status",
      status: "Ditutup",
      note: "Pendampingan telah selesai.",
    });
    expect(next.reference).toBe(c.reference);
    expect(next.draft.story).toBe(original);
    expect(next.responses?.[0].answers).toEqual(["Belum diketahui"]);
    expect(next.status).toBe("Ditutup");
    const html = renderToStaticMarkup(
      h(
        MemoryRouter,
        {},
        h(Detail, { report: next }),
        h(Receipt, { report: next, notify: () => {} }),
      ),
    );
    expect(html).not.toContain("INTERNAL_");
    expect(html).not.toContain("/petugas");
    expect(html).not.toContain("/admin");
    expect(JSON.stringify(next.events)).toContain("Pendampingan telah selesai.");
  });
});
