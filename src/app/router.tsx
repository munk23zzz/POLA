import { PersonalizationPage } from "@/features/reporting/pages/PersonalizationPage";
import { questions } from "@/demo/conversation-script";
import { fresh } from "@/entities/complaint/model/draft";
import { Staff } from "@/features/case-management/pages/CaseQueuePage";
import { Help } from "@/features/information/pages/HelpPage";
import { Guide } from "@/features/information/pages/ReportingGuidePage";
import { Chat } from "@/features/reporting/pages/ChatPage";
import { Home } from "@/features/reporting/pages/HomePage";
import { Receipt } from "@/features/reporting/pages/ReceiptPage";
import { ReportForm } from "@/features/reporting/pages/ReportFormPage";
import { Review } from "@/features/reporting/pages/ReviewPage";
import { Detail } from "@/features/tracking/pages/ComplaintStatusPage";
import { Recovery } from "@/features/tracking/pages/RecoveryPage";
import { Supplement } from "@/features/tracking/pages/SupplementPage";
import { classes } from "@/shared/styles/classes";
import { Simple } from "@/shared/ui/EmptyState";
import { Navigate, Route, Routes, useLocation, useNavigate } from "react-router-dom";

import { useAppController } from "./providers/AppProviders";
export function AppRouter() {
  const {
    draft,
    setDraft,
    reports,
    setReports,
    staffEnabled,
    setStaffEnabled,
    access,
    setAccess,
    received,
    setReceived,
    notify,
    setConfirm,
    submit,
  } = useAppController();
  const nav = useNavigate();
  const loc = useLocation();
  const current = reports.find((c) => c.reference === access);
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/user" replace />} />
      <Route
        path="/petugas/*"
        element={<Navigate to={loc.pathname.replace(/^\/petugas/, "/admin")} replace />}
      />
      <Route
        path="/admin/*"
        element={
          <Simple
            title="Halaman admin tidak ditemukan"
            text="Kembali ke antrean untuk melanjutkan penanganan aduan demo."
            action="Ke dashboard admin"
            to="/admin"
          />
        }
      />

      {[
        "/admin",
        "/admin/masuk",
        "/admin/aduan/:reference",
        "/admin/aduan/:reference/:section",
        "/admin/penugasan",
        "/admin/eskalasi",
        "/admin/audit",
        "/admin/sop",
        "/admin/pengguna",
        "/admin/pengaturan",
        "/admin/intelijen",
        "/admin/temuan",
      ].map((path) => (
        <Route
          key={path}
          path={path}
          element={
            <Staff
              reports={reports}
              enabled={staffEnabled}
              enter={() => setStaffEnabled(true)}
              leave={() => {
                setStaffEnabled(false);
                nav("/admin");
              }}
              update={(c) =>
                setReports((rs) => rs.map((r) => (r.reference === c.reference ? c : r)))
              }
            />
          }
        />
      ))}
      <Route
        path="/user"
        element={
          <Home
            start={(text) => {
              setDraft({
                ...fresh(),
                story: text,
                messages: text
                  ? [
                      { role: "user", text },
                      { role: "assistant", text: questions[0] },
                    ]
                  : [],
              });
              nav("/user/chat");
            }}
          />
        }
      />
      <Route path="/user/personalisasi" element={<PersonalizationPage />} />
      <Route
        path="/user/chat"
        element={<Chat draft={draft} setDraft={setDraft} end={() => setConfirm(true)} />}
      />
      <Route
        path="/user/lapor/formulir"
        element={<ReportForm draft={draft} setDraft={setDraft} />}
      />
      <Route
        path="/user/lapor/tinjau"
        element={<Review draft={draft} setDraft={setDraft} submit={submit} />}
      />
      <Route
        path="/user/lapor/diterima"
        element={
          received ? (
            <Receipt report={received} notify={notify} />
          ) : (
            <Navigate
              to={sessionStorage.getItem("pola-expired") ? "/user/sesi-berakhir" : "/user/riwayat"}
              replace
            />
          )
        }
      />
      <Route
        path="/user/riwayat"
        element={
          <Recovery
            reports={reports}
            open={(r) => {
              setAccess(r);
              nav("/user/aduan/" + r);
            }}
          />
        }
      />
      <Route
        path="/user/aduan/:reference"
        element={
          current && loc.pathname === "/user/aduan/" + access ? (
            <Detail report={current} />
          ) : (
            <Navigate
              to={sessionStorage.getItem("pola-expired") ? "/user/sesi-berakhir" : "/user/riwayat"}
              replace
            />
          )
        }
      />
      <Route
        path="/user/aduan/:reference/lengkapi"
        element={
          current && loc.pathname === "/user/aduan/" + access + "/lengkapi" ? (
            <Supplement
              report={current}
              save={(c) => {
                setReports(reports.map((r) => (r.reference === c.reference ? c : r)));
                nav("/user/aduan/" + c.reference);
                notify("Kelengkapan demo berhasil dikirim.");
              }}
            />
          ) : (
            <Navigate
              to={sessionStorage.getItem("pola-expired") ? "/user/sesi-berakhir" : "/user/riwayat"}
              replace
            />
          )
        }
      />
      <Route path="/user/bantuan" element={<Help />} />
      <Route path="/user/cara-melapor" element={<Guide />} />
      <Route
        path="/user/sesi-berakhir"
        element={
          <Simple
            title="Sesi Anda telah berakhir."
            text="Isi aduan telah disembunyikan. Verifikasi kembali untuk membuka riwayat."
            action="Verifikasi ulang"
            to="/user/riwayat"
          />
        }
      />
      <Route
        path="/user/informasi-umum"
        element={
          <div className={classes("neutral")}>
            <small>Informasi umum</small>
            <h1>Luangkan waktu sejenak.</h1>
            <p>Temukan ruang untuk membaca, belajar, dan beristirahat.</p>
            <a href="https://www.wikipedia.org/" target="_blank" rel="noreferrer">
              Buka ensiklopedia
            </a>
            <a href="/user">Kembali ke beranda</a>
          </div>
        }
      />
      <Route
        path="*"
        element={
          <Simple
            title="Halaman tidak ditemukan"
            text="Anda dapat kembali ke beranda tanpa membuka riwayat aduan."
            action="Ke beranda"
            to="/user"
          />
        }
      />
    </Routes>
  );
}
