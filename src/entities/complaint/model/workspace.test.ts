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
  it("technical administrator cannot read reports; reassignment changes staff scope", () => {
    const c = fixture();
    expect(visibleCases("teknis", [c])).toEqual([]);
    expect(visibleCases("supervisor", [{ ...c, tenantId: "other" }])).toEqual([]);
    expect(visibleCases("petugas", [c])).toHaveLength(1);
    const reassigned = assignCase(c, "supervisor", "Raka", "Pemerataan kapasitas");
    expect(visibleCases("petugas", [reassigned])).toHaveLength(0);
    expect(visibleCases("supervisor", [reassigned])).toHaveLength(1);
    expect(reassigned.audit?.[0].note).toContain("Pemerataan");
    expect(() => assignCase(c, "petugas", "Raka", "alasan")).toThrow();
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
