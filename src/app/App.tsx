import { fresh } from "@/entities/complaint/model/draft";
import { classes } from "@/shared/styles/classes";
import { Modal } from "@/shared/ui/Modal";
import { Check } from "lucide-react";
import { useNavigate } from "react-router-dom";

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
      <main id="main">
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
