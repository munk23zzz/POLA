import { fixture, staffFixtures } from "@/demo/fixtures/complaints";
import { fresh } from "@/entities/complaint/model/draft";
import {
  answerRequest,
  complete,
  createComplaint,
  staffAction,
} from "@/entities/complaint/model/transitions";
import { photoError, validate } from "@/entities/complaint/model/validation";
import { describe, expect, it } from "vitest";
describe("Portal pelapor", () => {
  it("meminta data minimum tanpa NIK", () => {
    expect(Object.keys(validate(fresh()))).toEqual(["story"]);
    expect(
      validate({
        ...fresh(),
        story: "Cerita fiktif",
        role: "Saksi",
        name: "Dina",
      }),
    ).toEqual({});
  });
  it("memisahkan consent dan transkrip", () => {
    const d = { ...fresh(), story: "Cerita", name: "Dina", role: "Korban" };
    expect(() => createComplaint(d, false, true)).toThrow();
    expect(
      createComplaint({ ...d, messages: [{ role: "user", text: "Privat" }] }, true, false)
        .draft.messages,
    ).toEqual([]);
    const c = createComplaint(d, true, true);
    expect(c.reference).not.toBe(c.code);
    expect(c.code.length).toBe(24);
    expect(c.status).toBe("Diterima");
  });
  it("form tidak memerlukan transkrip", () => {
    expect(
      createComplaint(
        {
          ...fresh(),
          source: "form",
          story: "Cerita",
          name: "Dina",
          role: "Saksi",
        },
        true,
        false,
      ).draft.messages,
    ).toEqual([]);
  });
  it("validasi foto", () => {
    expect(photoError({ type: "application/pdf", size: 10 }, 0)).not.toBe("");
    expect(photoError({ type: "image/png", size: 11 * 1024 * 1024 }, 0)).not.toBe("");
    expect(photoError({ type: "image/png", size: 10 }, 5)).not.toBe("");
    expect(photoError({ type: "image/png", size: 10 }, 0)).toBe("");
  });
  it("kelengkapan tetap pada aduan sama", () => {
    const c = fixture();
    expect(() => complete(c, "", "")).toThrow();
    const n = complete(c, "Belum ingat", "Lokasi umum");
    expect(n.reference).toBe(c.reference);
    expect(n.draft).toEqual(c.draft);
    expect(n.supplements?.[0].location).toBe("Lokasi umum");
    expect(n.events[0].title).toBe("Pelengkapan diterima");
    expect(n.status).toBe("Diterima");
  });
});

describe("tindakan petugas", () => {
  it("menjaga catatan internal, validasi pertanyaan, dan cerita awal", () => {
    const c = staffFixtures()[0];
    expect(() =>
      staffAction(c, { kind: "status", status: "Ditutup", note: "Selesai" }),
    ).toThrow();
    const reviewed = staffAction(c, { kind: "review", note: "internal only" });
    expect(reviewed.events[0].detail).not.toContain("internal only");
    expect(reviewed.audit?.[0].note).toBe("internal only");
    expect(() =>
      staffAction(reviewed, { kind: "request", questions: [" "], note: "Cek" }),
    ).toThrow();
    const requested = staffAction(reviewed, {
      kind: "request",
      questions: ["Kapan?"],
      note: "Cek waktu",
    });
    expect(() => answerRequest(requested, [""])).toThrow();
    const answered = answerRequest(requested, ["Belum diketahui"]);
    expect(answered.draft).toEqual(c.draft);
    expect(answered.responses?.[0].answers).toEqual(["Belum diketahui"]);
    expect(() => answerRequest(answered, ["Lagi"])).toThrow();
    const cancelled = staffAction(requested, {
      kind: "status",
      status: "Dalam tindak lanjut",
      note: "Permintaan dihentikan karena status berubah.",
    });
    expect(cancelled.request?.cancelled).toBe(true);
    expect(() => answerRequest(cancelled, ["Tidak dijawab"])).toThrow();
  });
  it("menutup hanya dengan alasan dan menolak tindakan setelah ditutup", () => {
    const c = staffAction(staffFixtures()[0], { kind: "review", note: "Review" });
    expect(() =>
      staffAction(c, { kind: "status", status: "Ditutup", note: "" }),
    ).toThrow();
    const closed = staffAction(c, {
      kind: "status",
      status: "Ditutup",
      note: "Simulasi selesai",
    });
    expect(closed.events[0].detail).toBe("Simulasi selesai");
    expect(() => staffAction(closed, { kind: "review", note: "Ulang" })).toThrow();
  });
});
