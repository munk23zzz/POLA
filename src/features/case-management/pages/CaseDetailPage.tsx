import { useParams } from "react-router-dom";
import ui from "@/features/administration/Workspace.module.css";
import { type Complaint } from "@/entities/complaint/model/types";
import { Badge } from "@/entities/complaint/ui/ComplaintStatusBadge";
import { classes } from "@/shared/styles/classes";
import { AlertCircle, ArrowLeft, CheckCircle2, CircleDot, Clock3, TriangleAlert } from "lucide-react";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useSessionState } from "@/app/providers/SessionProvider";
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
  const { role } = useSessionState();
  const { section } = useParams();
  const [tab, setTab] = useState(section === "bukti" ? "Bukti" : "Ringkasan");
  return (
    <div className={classes("staff-detail")}>
      <NavLink className={classes("staff-back")} to="/admin">
        <ArrowLeft size={16} />
        Kembali ke antrean
      </NavLink>
      <header className={classes("staff-case-heading")}>
        <div>
          <p>Detail aduan · Data sintetis</p>
          <h1>{c.reference}</h1>
          <span className={classes("staff-case-excerpt")}>{c.draft.story}</span>
          <span>Ditangani oleh {c.assignee ?? "Nadia"} · Petugas demo</span>
        </div>
        <span className={classes("staff-status-line")}>
          {c.status === "Perlu dilengkapi" ? (
            <TriangleAlert size={15} />
          ) : c.status === "Ditutup" ? (
            <CheckCircle2 size={15} />
          ) : c.status === "Diterima" ? (
            <Clock3 size={15} />
          ) : (
            <CircleDot size={15} />
          )}
          <Badge status={c.status} />
        </span>
      </header>
      <nav className={ui.caseTabs} aria-label="Alur pemeriksaan">
        <NavLink to={"/admin/aduan/" + c.reference} end>
          Review aduan
        </NavLink>
        <NavLink to={"/admin/aduan/" + c.reference + "/bukti"}>Verifikasi bukti</NavLink>
        <NavLink to={"/admin/aduan/" + c.reference + "/analisis"}>Analisis kasus</NavLink>
        {(c.reference === "POLA-DEMO-2026" && role === "supervisor") && (
          <NavLink to={"/admin/aduan/" + c.reference + "/temuan"}>Temuan SYN-001</NavLink>
        )}
        <NavLink to={"/admin/aduan/" + c.reference + "/tindak-lanjut"}>
          Tindak lanjut
        </NavLink>
      </nav>
      <div className={classes("staff-detail-grid")}>
        <div className={classes("staff-document")}>
          <div className={classes("staff-case-note")}>
            <AlertCircle size={19} />
            <p>
              <strong>Periksa konteks sebelum mengambil langkah.</strong> Informasi yang
              belum diketahui bukan penilaian atas kebenaran laporan. Tidak ada
              klasifikasi risiko otomatis pada demo ini.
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
