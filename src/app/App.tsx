import { useEffect, useRef, useState } from "react";
import { fresh } from "@/entities/complaint/model/draft";
import { classes } from "@/shared/styles/classes";
import { Modal } from "@/shared/ui/Modal";
import { Check } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

import { AdminHeader } from "./layouts/AdminLayout";
import { UserFooter, UserHeader } from "./layouts/UserLayout";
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
  return (
    <>
      <a className={classes("skip")} href="#main">
        Lewati ke konten
      </a>
      {!neutral && !isStaff && (
        <UserHeader
          access={access}
          lock={lock}
          exit={exit}
          menuOpen={menuOpen}
          setMenuOpen={setMenuOpen}
        />
      )}
      {isStaff && <AdminHeader />}
      <main
        id="main"
        tabIndex={-1}
        key={location.pathname}
        className={animateRoute ? classes("route-transition") : undefined}
      >
        <AppRouter />
      </main>
      {!neutral && !isStaff && <UserFooter />}
      {confirm && (
        <Modal title="Akhiri percakapan sementara?" close={() => setConfirm(false)}>
          <p>
            Cerita dan lampiran pada sesi ini akan dilepas. Percakapan belum menjadi aduan
            terdaftar.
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
