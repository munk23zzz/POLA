import { classes } from "@/shared/styles/classes";
import { ArrowUpRight, History, LockKeyhole, LogOut } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

export function UserHeader({
  access,
  lock,
  exit,
  menuOpen,
  setMenuOpen,
}: {
  access: string | null;
  lock: () => void;
  exit: () => void;
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
}) {
  const nav = useNavigate();
  const isStaff = false;
  return (
    <header className={classes("header")}>
      <NavLink className={classes("logo")} to="/user" aria-label="POLA Beranda">
        <span className={classes("logo-symbol")}>
          <i />
          <i />
          <i />
        </span>
        pola<span className={classes("logo-point")}>.</span>
        <span className={classes("demo-brand")}>Demo</span>
      </NavLink>
      <button
        className={classes("mobile-menu-toggle")}
        aria-expanded={menuOpen}
        aria-controls="public-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        Menu
      </button>
      <nav
        id="public-navigation"
        className={classes(menuOpen ? "public-nav is-open" : "public-nav")}
        aria-label="Navigasi utama"
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setMenuOpen(false);
            document.querySelector<HTMLButtonElement>(".mobile-menu-toggle")?.focus();
          }
        }}
      >
        <NavLink to="/user/cara-melapor">Cara melapor</NavLink>
        <NavLink to="/user/bantuan">Bantuan</NavLink>
        <NavLink to="/user/personalisasi">Personalisasi</NavLink>
        <button
          className={classes("nav-history")}
          onClick={() => nav(access ? "/user/aduan/" + access : "/user/riwayat")}
        >
          <History size={17} />
          Riwayat
        </button>
      </nav>
      <div className={classes("header-actions")}>
        {access && !isStaff && (
          <button className={classes("quiet")} onClick={lock}>
            <LockKeyhole size={16} />
            Kunci riwayat
          </button>
        )}
        <button className={classes("quick-exit")} onClick={exit}>
          <LogOut size={16} />
          Keluar Cepat
        </button>
      </div>
    </header>
  );
}
export function UserFooter() {
  return (
    <footer className={classes("footer")}>
      <span>
        POLA <i /> Ruang cerita, langkah berarti.
      </span>
      <div>
        <span className={classes("demo-dot")} />
        Prototipe · Data fiktif · Bukan layanan darurat
      </div>
      <NavLink to="/admin">Coba ruang petugas ↗</NavLink>
      <NavLink to="/user/bantuan">
        Privasi & keamanan <ArrowUpRight size={13} />
      </NavLink>
    </footer>
  );
}
