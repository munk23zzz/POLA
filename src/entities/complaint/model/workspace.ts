import type { Complaint } from "./types";
export type DemoRole = "user" | "petugas";
export const roleNames: Record<DemoRole, string> = {
  user: "Pelapor",
  petugas: "Petugas",
};
export function canUseStaffWorkspace(role: DemoRole) {
  return role === "petugas";
}
export function canReadCase(role: DemoRole, c: Complaint) {
  return canUseStaffWorkspace(role) && (!c.tenantId || c.tenantId === "demo");
}
export function visibleCases(role: DemoRole, cases: Complaint[]) {
  return cases.filter((c) => canReadCase(role, c));
}
export function assignCase(
  c: Complaint,
  role: DemoRole,
  assignee: string,
  reason: string,
): Complaint {
  if (!canReadCase(role, c)) throw Error("Hanya Petugas dapat mengubah penugasan.");
  if (!reason.trim()) throw Error("Tuliskan alasan penugasan.");
  if (!["Nadia", "Raka", "Belum ditugaskan"].includes(assignee))
    throw Error("Pilih petugas yang tersedia.");
  return {
    ...c,
    assignee,
    audit: [
      {
        title: "Penugasan diperbarui",
        date: new Date().toLocaleString("id-ID"),
        actor: "Nadia · Petugas",
        note: `${assignee}: ${reason.trim()}`,
      },
      ...(c.audit ?? []),
    ],
  };
}
export function aggregate(cases: Complaint[], minimum = 5) {
  if (cases.length < minimum) return null;
  const counts = new Map<string, number>();
  cases.forEach((c) => counts.set(c.status, (counts.get(c.status) ?? 0) + 1));
  const rows = [...counts].map(([label, count]) => ({
    label,
    count: count >= minimum ? count : null,
  }));
  if (rows.filter((r) => r.count === null).length === 1) {
    const complementary = rows
      .filter((r) => r.count !== null)
      .sort((a, b) => a.count! - b.count!)[0];
    if (complementary) complementary.count = null;
  }
  return rows;
}
export type Finding = {
  id: string;
  text: string;
  quote: string;
  source: string;
  version: number;
  supported: boolean;
  decision: "Menunggu review" | "Diterima internal" | "Ditolak" | "Perlu revisi";
  reason: string;
};
export function reviewFinding(
  f: Finding,
  decision: Finding["decision"],
  reason: string,
  currentVersion: number,
): Finding {
  if (!reason.trim()) throw Error("Alasan review wajib diisi.");
  if (decision === "Diterima internal" && (!f.supported || f.version !== currentVersion))
    throw Error(
      "Klaim tidak didukung atau versi sumber berubah. Periksa ulang sumber sebelum menerima.",
    );
  return { ...f, decision, reason: reason.trim() };
}
