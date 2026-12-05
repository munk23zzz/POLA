import { canUseStaffWorkspace } from "@/entities/complaint/model/workspace";
import { Badge } from "@/entities/complaint/ui/ComplaintStatusBadge";
import { type Complaint } from "@/entities/complaint/model/types";
import { useSessionState } from "@/app/providers/SessionProvider";
import { classes } from "@/shared/styles/classes";
import ui from "@/features/administration/Workspace.module.css";
import {
  ArrowLeft,
  CheckCircle2,
  CircleDot,
  Clock3,
  TriangleAlert,
} from "lucide-react";
import { NavLink } from "react-router-dom";

/**
 * Kepala kasus yang tetap terlihat di semua bagian: ringkasan, bukti,
 * analisis, dan tindak lanjut. Mencegah petugas kehilangan konteks saat
 * berpindah tab.
 */
export function CaseHeader({ c }: { c: Complaint }) {
  const { role } = useSessionState();
  return (
    <>
      <NavLink className={classes("staff-back")} to="/petugas">
        <ArrowLeft size={16} />
        Kembali ke antrean
      </NavLink>
      <header className={classes("staff-case-heading")}>
        <div>
          <p>Detail aduan</p>
          <h1>{c.reference}</h1>
          <span className={classes("staff-case-excerpt")}>{c.draft.story}</span>
          <span>Ditangani oleh {c.assignee ?? "Nadia"} · Petugas</span>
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
      <nav
        className={`${ui.caseTabs} ${classes("staff-route-tabs")}`}
        aria-label="Alur pemeriksaan"
      >
        <NavLink
          to={"/petugas/aduan/" + c.reference}
          end
        >
          Review aduan
        </NavLink>
        <NavLink
          to={"/petugas/aduan/" + c.reference + "/bukti"}
        >
          Verifikasi bukti
        </NavLink>
        <NavLink
          to={"/petugas/aduan/" + c.reference + "/analisis"}
        >
          Analisis kasus
        </NavLink>
        {c.reference === "POLA-2026" && canUseStaffWorkspace(role) && (
          <NavLink to={"/petugas/aduan/" + c.reference + "/temuan"}>
            Temuan SYN-001
          </NavLink>
        )}
        <NavLink
          to={"/petugas/aduan/" + c.reference + "/tindak-lanjut"}
        >
          Tindak lanjut
        </NavLink>
      </nav>
    </>
  );
}
