import { createContext, useContext, useState, type ReactNode } from "react";
import type { Finding } from "@/entities/complaint/model/workspace";
export type FollowUp = {
  id: string;
  reference: string;
  owner: string;
  due: string;
  note: string;
  done: boolean;
};
const seed: Finding[] = [
  {
    id: "F-001",
    text: "Pelapor menyebut kunjungan mantan suami; waktunya belum diketahui.",
    quote: "Mantan suaminya datang ke rumah pada waktu yang tidak diingat.",
    source: "N-001",
    version: 1,
    supported: true,
    decision: "Menunggu review",
    reason: "",
  },
  {
    id: "F-002",
    text: "Kunjungan terjadi pukul 20.00.",
    quote: "Waktu tidak diingat.",
    source: "N-001",
    version: 1,
    supported: false,
    decision: "Menunggu review",
    reason: "",
  },
];
function useWorkspaceState() {
  const [findings, setFindings] = useState(seed);
  const [sourceVersion, setSourceVersion] = useState(1);
  const [followUps, setFollowUps] = useState<FollowUp[]>([]);
  const [p2, setP2] = useState(true);
  const [hours, setHours] = useState("Senin–Jumat, 09.00–16.00 (simulasi)");
  const [accounts, setAccounts] = useState([
    { name: "Nadia", role: "Petugas", active: true },
    { name: "Raka", role: "Petugas", active: true },
    { name: "Sari", role: "Supervisor", active: true },
  ]);
  const [audit, setAudit] = useState<{ title: string; note: string; date: string }[]>([]);
  const log = (title: string, note: string) =>
    setAudit((a) => [{ title, note, date: new Date().toLocaleString("id-ID") }, ...a]);
  return {
    findings,
    setFindings,
    sourceVersion,
    setSourceVersion,
    followUps,
    setFollowUps,
    p2,
    setP2,
    hours,
    setHours,
    accounts,
    setAccounts,
    audit,
    log,
  };
}
const Context = createContext<ReturnType<typeof useWorkspaceState> | null>(null);
export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const value = useWorkspaceState();
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useWorkspace() {
  const value = useContext(Context);
  if (!value) throw Error("WorkspaceProvider required");
  return value;
}
