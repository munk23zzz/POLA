import { useEffect, useRef, useState } from "react";
import { useSessionState } from "@/app/providers/SessionProvider";
import { roleNames, type DemoRole } from "@/entities/complaint/model/workspace";
import { type Complaint } from "@/entities/complaint/model/types";
import { classes } from "@/shared/styles/classes";
import { ClipboardList, LockKeyhole, ShieldCheck } from "lucide-react";
import { NavLink } from "react-router-dom";

const staffName: Record<DemoRole, { name: string; initials: string }> = {
  petugas: { name: "Nadia Anindita", initials: "NA" },
  user: { name: "Pelapor", initials: "P" },
};
export function StaffSidebar({
  reports,
  leave,
}: {
  reports: Complaint[];
  leave: () => void;
}) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const { role } = useSessionState();

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 650px)");
    const onChange = () => {
      if (!mobile.matches) setOpen(false);
    };
    mobile.addEventListener("change", onChange);
    return () => mobile.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;
    const nav = navRef.current;
    const items = nav
      ? Array.from(nav.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"))
      : [];
    items[0]?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <aside
      className={classes("staff-sidebar")}
      aria-label="Ruang kerja petugas"
    >
      <div className={classes("staff-workspace-name")}>
        <ShieldCheck size={20} />
        <span>
          Ruang petugas<small>Unit pendampingan</small>
        </span>
      </div>
      <button
        ref={toggleRef}
        className={classes("staff-navigation-toggle")}
        aria-expanded={open}
        aria-controls="staff-navigation"
        onClick={() => setOpen(!open)}
      >
        {open ? "Tutup menu" : "Menu ruang kerja"}
      </button>
      <button
        type="button"
        className={classes(open ? "staff-nav-scrim is-open" : "staff-nav-scrim")}
        aria-label="Tutup menu ruang kerja"
        tabIndex={open ? 0 : -1}
        onClick={() => {
          setOpen(false);
          toggleRef.current?.focus();
        }}
      />
      <nav
        ref={navRef}
        id="staff-navigation"
        aria-label="Navigasi ruang kerja"
        className={classes(open ? "staff-navigation expanded" : "staff-navigation")}
        onClick={() => setOpen(false)}
      >
        <NavLink to="/petugas" end>
          <ClipboardList size={18} />
          Antrean aduan
          <span>{reports.filter((r) => r.status !== "Ditutup").length}</span>
        </NavLink>
        {[
          ["penugasan", "Penugasan"],
          ["eskalasi", "Perlu perhatian"],
          ["intelijen", "Intelijen agregat"],
          ["temuan", "Review temuan"],
          ["audit", "Jejak aktivitas"],
          ["sop", "Pedoman & SOP"],
        ].map(([path, label]) => (
          <NavLink key={path} to={"/petugas/" + path}>
            <ClipboardList size={17} />
            {label}
          </NavLink>
        ))}
        <NavLink to="/user">Buka portal pelapor</NavLink>
      </nav>
      <div className={classes("staff-sidebar-note")}>
        <LockKeyhole size={20} />
        <p>
          Review dengan cermat.
          <br />
          Keputusan tetap pada manusia.
        </p>
      </div>
      <div className={classes("staff-person")}>
        <span>{staffName[role].initials}</span>
        <div>
          <strong>{staffName[role].name}</strong>
          <small>{roleNames[role]}</small>
        </div>
      </div>
      <button className={classes("staff-session-end")} onClick={leave}>
        Akhiri sesi
      </button>
      <small className={classes("staff-build-note")}>
        Akses terbatas · ruang petugas
      </small>
    </aside>
  );
}
