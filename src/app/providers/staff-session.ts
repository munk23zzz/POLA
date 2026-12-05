// Only a demo entry marker is stored; report data stays in memory.
export const STAFF_SESSION_KEY = "pola-staff-session-v2";
const marker = JSON.stringify({ version: 2, role: "petugas" });
type SessionStorage = Pick<Storage, "getItem" | "setItem" | "removeItem">;
export function readStaffSession(storage?: SessionStorage): boolean {
  try {
    const target = storage ?? window.sessionStorage;
    const legacy = ["pola-staff", "pola-staff-role"];
    const hasLegacy = legacy.some((key) => target.getItem(key) !== null);
    legacy.forEach((key) => target.removeItem(key));
    const valid = !hasLegacy && target.getItem(STAFF_SESSION_KEY) === marker;
    if (!valid) target.removeItem(STAFF_SESSION_KEY);
    return valid;
  } catch {
    return false;
  }
}
export function writeStaffSession(enabled: boolean, storage?: SessionStorage) {
  try {
    const target = storage ?? window.sessionStorage;
    target.removeItem("pola-staff");
    target.removeItem("pola-staff-role");
    if (enabled) target.setItem(STAFF_SESSION_KEY, marker);
    else target.removeItem(STAFF_SESSION_KEY);
  } catch {
    // Blocked storage keeps the explicitly entered session in memory only.
  }
}
