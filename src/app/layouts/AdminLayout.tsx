import { useEffect, useState } from "react";
import { classes } from "@/shared/styles/classes";
import logoMark from "@/assets/logo-mark.png";
import { NavLink } from "react-router-dom";

export function AdminHeader() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={classes(scrolled ? "admin-header is-scrolled" : "admin-header")}>
      <NavLink to="/petugas" className={classes("admin-logo")} aria-label="POLA Petugas — ruang kerja">
        <img className={classes("logo-mark")} src={logoMark} alt="" width={28} height={28} />
        <span className={classes("logo-word")}>POLA</span>
        <small>Petugas</small>
      </NavLink>
      <span className={classes("admin-header-caption")}>Workspace penanganan aduan</span>
    </header>
  );
}
