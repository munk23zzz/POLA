import { useEffect, useState } from "react";
import { classes } from "@/shared/styles/classes";
import logoMark from "@/assets/logo-mark.png";
import { History, LockKeyhole, LogOut } from "lucide-react";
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
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={classes(scrolled ? "header is-scrolled" : "header")}
      onKeyDown={(e) => {
        if (e.key === "Escape" && menuOpen) {
          setMenuOpen(false);
          (e.currentTarget.querySelector(".mobile-menu-toggle") as HTMLButtonElement | null)?.focus();
        }
      }}
    >
      <NavLink className={classes("logo")} to="/user" aria-label="POLA — beranda">
        <img className={classes("logo-mark")} src={logoMark} alt="" width={36} height={36} />
        <span className={classes("logo-word")}>POLA</span>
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
          <button className={classes("quiet")} onClick={lock} title="Kunci riwayat">
            <LockKeyhole size={16} />
            Kunci riwayat
          </button>
        )}
        <button className={classes("quick-exit")} onClick={exit} title="Keluar Cepat">
          <LogOut size={16} />
          Keluar Cepat
        </button>
      </div>
    </header>
  );
}
export function PortalSidebar({
  access,
  lock,
  exit,
}: {
  access: string | null;
  lock: () => void;
  exit: () => void;
}) {
  const nav = useNavigate();
  return (
    <aside className={classes("portal-sidebar")} aria-label="Navigasi portal">
      <NavLink className={classes("portal-brand")} to="/user" aria-label="POLA — beranda">
        <img src={logoMark} alt="" width={30} height={30} />
        <span>POLA</span>
      </NavLink>
      <nav className={classes("portal-nav")} aria-label="Navigasi utama">
        <NavLink to="/user/cara-melapor">Cara melapor</NavLink>
        <NavLink to="/user/bantuan">Bantuan</NavLink>
        <button onClick={() => nav(access ? "/user/aduan/" + access : "/user/riwayat")}>
          <History size={15} />
          Riwayat
        </button>
      </nav>
      <div className={classes("portal-sidebar-foot")}>
        {access && (
          <button onClick={lock}>
            <LockKeyhole size={15} />
            Kunci riwayat
          </button>
        )}
        <button className={classes("portal-exit")} onClick={exit}>
          <LogOut size={15} />
          Keluar Cepat
        </button>
        <small>Bukan layanan darurat.</small>
      </div>
    </aside>
  );
}
export function UserFooter() {
  return (
    <footer className={classes("footer v3-footer")}>
      <div className={classes("footer-inner")}>
        <div className={classes("footer-brand")}>
          <span className={classes("footer-wordmark")}>
            <img
              className={classes("footer-mark")}
              src={logoMark}
              alt=""
              width={24}
              height={24}
            />
            POLA
          </span>
          <p className={classes("footer-tagline")}>Ruang cerita, langkah berarti.</p>
          <p className={classes("footer-note")}>
            POLA membantu pelapor menyampaikan cerita dan mengikuti tindak lanjut
dengan kendali atas data mereka.
          </p>
        </div>
        <nav className={classes("footer-col")} aria-label="Mulai">
          <h2>Mulai</h2>
          <NavLink to="/user">Mulai bercerita</NavLink>
          <NavLink to="/user/lapor/formulir">Isi formulir aduan</NavLink>
          <NavLink to="/user/riwayat">Riwayat aduan</NavLink>
        </nav>
        <nav className={classes("footer-col")} aria-label="Pelajari">
          <h2>Pelajari</h2>
          <NavLink to="/user/cara-melapor">Cara melapor</NavLink>
          <NavLink to="/user/bantuan">Bantuan &amp; privasi</NavLink>
          </nav>
      </div>
      <div className={classes("footer-meta")}>
        <p>Bukan layanan darurat.</p>
        <p>© 2026 POLA.</p>
      </div>
    </footer>
  );
}
