import { describe, expect, it } from "vitest";
import { readStaffSession, writeStaffSession, STAFF_SESSION_KEY } from "./staff-session";
function storage() {
  const values = new Map<string, string>();
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => {
      values.set(key, value);
    },
    removeItem: (key: string) => {
      values.delete(key);
    },
  };
}
describe("versioned staff entry", () => {
  it.each(["petugas", "supervisor", "teknis", "unknown", "{broken"])(
    "rejects legacy %s without touching reporter data",
    (role) => {
      const s = storage();
      writeStaffSession(true, s);
      s.setItem("pola-staff", "1");
      s.setItem("pola-staff-role", role);
      s.setItem("reporter-draft", "keep");
      expect(readStaffSession(s)).toBe(false);
      expect(s.getItem(STAFF_SESSION_KEY)).toBeNull();
      expect(s.getItem("pola-staff-role")).toBeNull();
      expect(s.getItem("reporter-draft")).toBe("keep");
    },
  );
  it.each([
    "",
    "1",
    "null",
    "{broken",
    '{"version":1,"role":"petugas"}',
    '{"version":2,"role":"supervisor"}',
  ])("rejects invalid current marker %s", (value) => {
    const s = storage();
    s.setItem(STAFF_SESSION_KEY, value);
    expect(readStaffSession(s)).toBe(false);
  });
  it("starts closed, restores explicit entry on refresh and closes after logout", () => {
    const s = storage();
    expect(readStaffSession(s)).toBe(false);
    writeStaffSession(true, s);
    expect(readStaffSession(s)).toBe(true);
    writeStaffSession(false, s);
    expect(readStaffSession(s)).toBe(false);
    expect(readStaffSession(storage())).toBe(false);
  });
  it("fails closed if storage is blocked", () => {
    const s = {
      getItem() {
        throw Error("blocked");
      },
      setItem() {
        throw Error("blocked");
      },
      removeItem() {
        throw Error("blocked");
      },
    };
    expect(readStaffSession(s)).toBe(false);
    expect(() => writeStaffSession(true, s)).not.toThrow();
  });
});
