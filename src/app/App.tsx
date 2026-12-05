import { useEffect, useRef, useState } from "react";
import { fresh } from "@/entities/complaint/model/draft";
import { classes } from "@/shared/styles/classes";
import { Modal } from "@/shared/ui/Modal";
import { Check } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

import { AdminHeader } from "./layouts/AdminLayout";
import { PortalSidebar, UserFooter, UserHeader } from "./layouts/UserLayout";
import { useAppController } from "./providers/AppProviders";
import { AppRouter } from "./router";
export function App() {
  const {
    confirm,
    setConfirm,
    toast,
    menuOpen,
    setMenuOpen,
    lock,
    exit,
    isStaff,
    neutral,
    access,
    setDraft,
  } = useAppController();
  const nav = useNavigate();
  const location = useLocation();
  const lastPath = useRef(location.pathname);
  const [animateRoute, setAnimateRoute] = useState(false);
  useEffect(() => {
    // Hanya animasikan navigasi berikutnya; muat pertama tidak dianimasikan
    // agar tidak ada pergeseran 7px saat pengukuran/axe berjalan.
    if (lastPath.current !== location.pathname) {
      lastPath.current = location.pathname;
      setAnimateRoute(true);
    }
  }, [location.pathname]);
  useEffect(() => {
    /* Navigasi SPA mempertahankan posisi gulir halaman sebelumnya. Pada
       portal pelapor, pengguna bisa mendarat di kaki halaman baru setelah
       menekan tautan footer. Setiap rute baru mulai dari atas. */
    if (location.pathname.startsWith("/user"))
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location.pathname]);
  const isChat = location.pathname.startsWith("/user/chat");
  const isHome = location.pathname === "/user" || location.pathname === "/user/";
  const showSidebar = !isStaff && !neutral && !isChat && !isHome;
  const content = (
    <main
      id="main"
      tabIndex={-1}
      key={location.pathname}
      className={animateRoute ? classes("route-transition") : undefined}
    >
      <AppRouter />
    </main>
  );
  return (
    <>
      <a className={classes("skip")} href="#main">
        Lewati ke konten
      </a>
      {isHome && !neutral && (
        <UserHeader
          access={access}
          lock={lock}
          exit={exit}
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
        />
      )}
      {isStaff && <AdminHeader />}
      {showSidebar ? (
        <div className={classes("portal-shell")}>
          <PortalSidebar access={access} lock={lock} exit={exit} />
          <div className={classes("portal-content")}>
            {content}
            <UserFooter />
          </div>
        </div>
      ) : (
        <>
          {content}
          {isHome && !neutral && <UserFooter />}
        </>
      )}
      {confirm && (
        <Modal title="Akhiri percakapan?" close={() => setConfirm(false)}>
          <p>
            Cerita dan lampiran dalam percakapan ini akan dilepas. Percakapan belum menjadi
            aduan terdaftar.
          </p>
          <div className={classes("actions")}>
            <button
              onClick={() => {
                setConfirm(false);
                exit();
              }}
            >
              Keluar Cepat
            </button>
            <button onClick={() => setConfirm(false)}>Lanjut bercerita</button>
            <button
              className={classes("primary")}
              onClick={() => {
                setDraft(fresh());
                setConfirm(false);
                nav("/user");
              }}
            >
              Akhiri sesi
            </button>
          </div>
        </Modal>
      )}
      {toast && (
        <div role="status" className={classes("toast")}>
          <Check size={17} />
          {toast}
        </div>
      )}
    </>
  );
}
