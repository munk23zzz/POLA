import { useParams } from "react-router-dom";
import { type Complaint } from "@/entities/complaint/model/types";
import { classes } from "@/shared/styles/classes";
import { AlertCircle } from "lucide-react";
import { useState } from "react";
import { CaseHeader } from "../components/CaseHeader";
import { AuditTimeline } from "../components/AuditTimeline";
import { CaseActionPanel } from "../components/CaseActionPanel";
import { CaseNarrative } from "../components/CaseNarrative";
import { EvidencePanel } from "../components/EvidencePanel";
import { SupplementPanel } from "../components/SupplementPanel";
export function CaseDetail({
  c,
  update,
}: {
  c: Complaint;
  update: (c: Complaint) => void;
}) {
  const { section } = useParams();
  const [tab, setTab] = useState(section === "bukti" ? "Lampiran" : "Ringkasan");
  return (
    <div className={classes("staff-detail")}>
      <CaseHeader c={c} />
      <div className={classes("staff-detail-grid")}>
        <div className={classes("staff-document")}>
          <div className={classes("staff-case-note")}>
            <AlertCircle size={19} />
            <p>
              <strong>Perlu ditinjau petugas.</strong> {c.reference === "POLA-2026" && "Sumber: narasi N-001 menyebut pesan ancaman; waktu belum diketahui."} Tidak ada petugas nyata yang diberi tahu. Informasi yang
              belum diketahui bukan penilaian atas kebenaran laporan. Tidak ada
              klasifikasi risiko otomatis pada layanan ini.
            </p>
          </div>
          <div className={classes("staff-tabs")} role="group" aria-label="Bagian detail aduan">
            {["Ringkasan", "Lampiran", "Pelengkapan", "Riwayat"].map((t) => (
              <button key={t} aria-pressed={tab === t} onClick={() => setTab(t)}>
                {t}
                {t === "Pelengkapan" && (
                  <span>{(c.responses?.length || 0) + (c.supplements?.length || 0)}</span>
                )}
              </button>
            ))}
          </div>
          {tab === "Ringkasan" && <CaseNarrative c={c} />}
          {tab === "Lampiran" && <EvidencePanel c={c} />}
          {tab === "Pelengkapan" && <SupplementPanel c={c} />}
          {tab === "Riwayat" && <AuditTimeline c={c} />}
        </div>
        <CaseActionPanel c={c} update={update} />
      </div>
    </div>
  );
}
