import { classes } from "@/shared/styles/classes";
import { ShieldCheck } from "lucide-react";
import { NavLink } from "react-router-dom";

export function AdminHeader() {
  return (
    <header className={classes("admin-header")}>
      <NavLink to="/admin" className={classes("admin-logo")} aria-label="pola. Admin — ruang kerja">
        <span className={classes("logo-symbol")}>
          <i />
          <i />
          <i />
        </span>
        pola<span>.</span>
        <small>Admin</small>
      </NavLink>
      <span className={classes("admin-header-caption")}>Workspace penanganan aduan</span>
      <span className={classes("admin-environment")}>
        <ShieldCheck size={15} /> Data demo
      </span>
    </header>
  );
}
