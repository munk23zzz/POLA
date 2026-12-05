import { describe, it, expect } from "vitest";
import { fixture, staffFixtures, extendedFixtures } from "@/demo/fixtures/complaints";
import {
  visibleCases,
  assignCase,
  aggregate,
  reviewFinding,
  type Finding,
} from "./workspace";
import { staffAction, answerRequest } from "./transitions";
describe("V4 workflow boundaries", () => {
  it("Petugas keeps operational access after reassignment, without crossing tenants", () => {
    const c = fixture();
    expect(visibleCases("user", [c])).toEqual([]);
    expect(visibleCases("petugas", [{ ...c, tenantId: "other" }])).toEqual([]);
    const reassigned = assignCase(c, "petugas", "Raka", "Pemerataan kapasitas");
    expect(visibleCases("petugas", [reassigned])).toHaveLength(1);
    expect(reassigned.audit?.[0].note).toContain("Pemerataan");
    expect(reassigned.audit?.[0].actor).toBe("Nadia · Petugas");
    expect(reassigned.audit?.slice(1)).toEqual(c.audit ?? []);
    expect(() => assignCase(c, "user", "Raka", "alasan")).toThrow();
    expect(() => assignCase(c, "petugas", "Raka", " ")).toThrow();
    expect(() =>
      assignCase({ ...c, tenantId: "other" }, "petugas", "Raka", "alasan"),
    ).toThrow();
  });
  it("suppresses small batches and small groups without leaking counts", () => {
    expect(aggregate([fixture()])).toBeNull();
    const rows = aggregate(
      Array.from({ length: 8 }, (_, i) => ({
        ...fixture(),
        status: i < 6 ? ("Diterima" as const) : ("Ditutup" as const),
      })),
    );
    expect(rows).toEqual([
      { label: "Diterima", count: null },
      { label: "Ditutup", count: null },
    ]);
  });
  it("requires support, current source and rationale to accept findings", () => {
    const f: Finding = {
      id: "F",
      text: "20.00",
      source: "N",
      version: 1,
      quote: "Tidak diketahui",
      supported: false,
      decision: "Menunggu review",
      reason: "",
    };
    expect(() => reviewFinding(f, "Diterima internal", "setuju", 1)).toThrow();
    expect(reviewFinding(f, "Ditolak", "Waktu tidak ada pada sumber", 1).decision).toBe(
      "Ditolak",
    );
    expect(() =>
      reviewFinding({ ...f, supported: true }, "Diterima internal", "setuju", 2),
    ).toThrow();
    expect(() =>
      reviewFinding({ ...f, supported: true }, "Diterima internal", "", 1),
    ).toThrow();
    expect(
      reviewFinding({ ...f, supported: true }, "Diterima internal", "Sesuai narasi", 1)
        .decision,
    ).toBe("Diterima internal");
  });
  it("cancelled request is not marked answered and cannot accept an answer", () => {
    const c = {
      ...fixture(),
      request: { id: "req", questions: ["Kapan?"], answered: false },
    };
    const next = staffAction(c, {
      kind: "status",
      status: "Dalam tindak lanjut",
      note: "Pertanyaan tidak lagi diperlukan.",
    });
    expect(next.request?.answered).toBe(false);
    expect(next.request?.cancelled).toBe(true);
    expect(() => answerRequest(next, ["Kemarin"])).toThrow();
  });
  it("has twelve unique synthetic complaints", () => {
    const rows = [fixture(), ...staffFixtures(), ...extendedFixtures()];
    expect(rows).toHaveLength(12);
    expect(new Set(rows.map((c) => c.reference)).size).toBe(12);
  });
});
