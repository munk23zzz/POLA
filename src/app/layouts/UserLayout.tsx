import { useEffect, useState } from "react";
import { classes } from "@/shared/styles/classes";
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
      <NavLink className={classes("logo")} to="/user" aria-label="pola. Demo — beranda">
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
export function UserFooter() {
  return (
    <footer className={classes("footer v3-footer")}>
      <div className={classes("footer-inner")}>
        <div className={classes("footer-brand")}>
          <span className={classes("footer-wordmark")}>
            <span className={classes("footer-mark")} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            pola<span className={classes("footer-dot")}>.</span>
          </span>
          <p className={classes("footer-tagline")}>Ruang cerita, langkah berarti.</p>
          <p className={classes("footer-note")}>
            Halaman ini adalah prototipe untuk demo. Tidak ada aduan yang benar-benar
            diteruskan.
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
          <NavLink to="/user/personalisasi">Personalisasi</NavLink>
        </nav>
        <nav className={classes("footer-col")} aria-label="Peninjau">
          <h2>Peninjau</h2>
          <NavLink to="/admin">Coba ruang petugas</NavLink>
          <NavLink to="/user/informasi-umum">Halaman netral</NavLink>
        </nav>
      </div>
      <div className={classes("footer-meta")}>
        <p>Prototipe. Data sintetis. Bukan layanan darurat.</p>
        <p>Demo kompetisi, 2026.</p>
      </div>
    </footer>
  );
}
