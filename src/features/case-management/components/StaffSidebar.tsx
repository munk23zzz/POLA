import { useState } from "react";
import { useSessionState } from "@/app/providers/SessionProvider";
import { roleNames, type DemoRole } from "@/entities/complaint/model/workspace";
import styles from "@/features/administration/Workspace.module.css";
import { type Complaint } from "@/entities/complaint/model/types";
import { classes } from "@/shared/styles/classes";
import { ClipboardList, LockKeyhole, ShieldCheck } from "lucide-react";
import { NavLink } from "react-router-dom";

export function StaffSidebar({
  reports,
  leave,
}: {
  reports: Complaint[];
  leave: () => void;
}) {
  const [open, setOpen] = useState(false);
  const { role, setRole } = useSessionState();
  return (
    <aside
      className={classes("staff-sidebar")}
      aria-label="Ruang kerja petugas"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          (e.currentTarget.querySelector("button") as HTMLButtonElement | null)?.focus();
        }
      }}
    >
      <div className={classes("staff-workspace-name")}>
        <ShieldCheck size={20} />
        <span>
          Ruang petugas<small>Unit pendampingan demo</small>
        </span>
      </div>
      <label className={styles.roleSelect}>
        Simulasi peran
        <select value={role} onChange={(e) => setRole(e.target.value as DemoRole)}>
          {Object.entries(roleNames).map(([id, name]) => (
            <option value={id} key={id}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <button
        className={classes("staff-navigation-toggle")}
        aria-expanded={open}
        aria-controls="staff-navigation"
        onClick={() => setOpen(!open)}
      >
        Menu ruang kerja
      </button>
      <nav
        id="staff-navigation"
        aria-label="Navigasi ruang kerja"
        className={classes(open ? "staff-navigation expanded" : "staff-navigation")}
        onClick={() => setOpen(false)}
      >
        {role !== "teknis" && (
          <NavLink to="/admin" end>
            <ClipboardList size={18} />
            Antrean aduan
            <span>{reports.filter((r) => r.status !== "Ditutup").length}</span>
          </NavLink>
        )}
        {(role === "teknis"
          ? [
              ["pengguna", "Pengguna"],
              ["pengaturan", "Pengaturan"],
            ]
          : [
              ...(role === "supervisor"
                ? [
                    ["penugasan", "Penugasan"],
                    ["eskalasi", "Perlu perhatian"],
                    ["intelijen", "Intelijen agregat"],
                    ["temuan", "Review temuan"],
                  ]
                : []),
              ["audit", "Jejak aktivitas"],
              ["sop", "Pedoman & SOP"],
            ]
        ).map(([path, label]) => (
          <NavLink key={path} to={"/admin/" + path}>
            <ClipboardList size={17} />
            {label}
          </NavLink>
        ))}
        <a href="/user" target="_blank" rel="noreferrer">Buka portal pelapor ↗</a>
      </nav>
      <div className={classes("staff-sidebar-note")}>
        <LockKeyhole size={20} />
        <p>
          Review dengan cermat.
          <br />
          Keputusan tetap pada manusia.
        </p>
        <small>Akses berdasarkan peran demo. Jangan masukkan data nyata.</small>
      </div>
      <div className={classes("staff-person")}>
        <span>NA</span>
        <div>
          <strong>{role === "petugas" ? "Nadia Anindita" : roleNames[role]}</strong>
          <small>{roleNames[role]} demo</small>
        </div>
      </div>
      <button onClick={leave}>Akhiri sesi petugas</button>
    </aside>
  );
}
