import { type Complaint } from "@/entities/complaint/model/types";
import { classes } from "@/shared/styles/classes";
import { PageTitle } from "@/shared/ui/PageTitle";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  FileText,
  History,
  LockKeyhole,
} from "lucide-react";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
export function Detail({ report }: { report: Complaint }) {
  const nav = useNavigate();
  const [tab, setTab] = useState("Ringkasan");
  return (
    <div className={classes("content-shell tracking-workspace")}>
      <PageTitle
        label="Perkembangan aduan"
        title="Setiap langkah, lebih jelas."
        description="Lihat pembaruan dan informasi yang perlu Anda lengkapi."
      />
      <div className={classes("case-layout")}>
        <section>
          <div className={classes("case-header")}>
            <div>
              <small>Nomor referensi</small>
              <h2>{report.reference}</h2>
            </div>
            <span
              className={classes(
                "status-badge " + (report.status === "Perlu dilengkapi" ? "warning" : ""),
              )}
            >
              {report.status === "Perlu dilengkapi" ? (
                <AlertCircle size={16} />
              ) : (
                <Clock size={16} />
              )}{" "}
              {report.status}
            </span>
          </div>
          {report.status === "Perlu dilengkapi" ? (
            <div className={classes("request-panel")}>
              <span className={classes("round-icon")}>
                <FileText size={23} />
              </span>
              <div>
                <h2>Ada informasi yang perlu dilengkapi.</h2>
                <p>Tambahan ini membantu memperjelas aduan demo Anda.</p>
                <ul>
                  {(
                    report.request?.questions || [
                      "Perkiraan waktu kejadian",
                      "Lokasi layanan",
                    ]
                  ).map((q, i) => (
                    <li key={i}>{q}</li>
                  ))}
                </ul>
                <button
                  className={classes("primary")}
                  onClick={() => nav("/user/aduan/" + report.reference + "/lengkapi")}
                >
                  Lengkapi aduan <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ) : (
            <div className={classes("soft-note")}>
              <CheckCircle2 size={22} />
              <div>
                <strong>
                  {report.status === "Diterima"
                    ? "Informasi diterima. Menunggu review demo."
                    : report.status === "Ditutup"
                      ? "Aduan demo telah ditutup. Lihat alasan pada timeline."
                      : report.status === "Dalam tindak lanjut"
                        ? "Aduan dalam tindak lanjut demo."
                        : "Aduan sedang diperiksa dalam simulasi."}
                </strong>
                <p>
                  Belum ada tindakan yang perlu Anda lakukan. Tidak ada petugas nyata yang
                  menerima data demo ini.
                </p>
              </div>
            </div>
          )}
          <div className={classes("timeline-panel")}>
            <h2>Perjalanan aduan Anda</h2>
            <div className={classes("timeline")}>
              {report.events.map((e, i) => (
                <div key={i}>
                  <span className={classes(i === 0 ? "active" : "")} />
                  <small>{e.date}</small>
                  <h3>{e.title}</h3>
                  <p>{e.detail}</p>
                </div>
              ))}
            </div>
          </div>
          <div className={classes("case-record")}>
            <div className={classes("tabs")} role="tablist" aria-label="Isi aduan">
              {["Ringkasan", "Lampiran", "Percakapan"].map((t) => (
                <button
                  key={t}
                  role="tab"
                  id={"case-tab-" + t}
                  aria-controls="case-tab-panel"
                  tabIndex={tab === t ? 0 : -1}
                  aria-selected={tab === t}
                  onKeyDown={(e) => {
                    const names = ["Ringkasan", "Lampiran", "Percakapan"];
                    if (["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) {
                      e.preventDefault();
                      const index =
                        e.key === "Home"
                          ? 0
                          : e.key === "End"
                            ? 2
                            : (names.indexOf(t) + (e.key === "ArrowRight" ? 1 : 2)) % 3;
                      setTab(names[index]);
                      document.getElementById("case-tab-" + names[index])?.focus();
                    }
                  }}
                  onClick={() => setTab(t)}
                >
                  {t}
                </button>
              ))}
            </div>
            <div
              role="tabpanel"
              id="case-tab-panel"
              aria-labelledby={"case-tab-" + tab}
              tabIndex={0}
            >
              {tab === "Ringkasan" && (
                <>
                  <p className={classes("story-text")}>{report.draft.story}</p>
                  <div className={classes("facts")}>
                    <div>
                      <small>Perkiraan waktu</small>
                      <p>{report.draft.time || "Belum disampaikan"}</p>
                    </div>
                    <div>
                      <small>Lokasi</small>
                      <p>{report.draft.location || "Belum disampaikan"}</p>
                    </div>
                  </div>
                  <details>
                    <summary>Data pelapor</summary>
                    <p>
                      {report.draft.name} · {report.draft.role}
                    </p>
                    <p>{report.draft.contact || "Tidak ada preferensi kontak."}</p>
                  </details>
                </>
              )}
              {tab === "Lampiran" && (
                <>
                  {report.draft.photos.length ? (
                    <div className={classes("photos")}>
                      {report.draft.photos.map((p) => (
                        <div key={p.id}>
                          <img src={p.url} alt={"Foto demo " + p.name} />
                          <span>{p.name}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p>Tidak ada foto yang disertakan.</p>
                  )}
                </>
              )}
              {tab === "Percakapan" && (
                <>
                  {report.draft.messages.length ? (
                    report.draft.messages.map((m, i) => (
                      <div className={classes("transcript-line")} key={i}>
                        <strong>{m.role === "user" ? "Anda" : "Asisten AI POLA"}</strong>
                        <p>{m.text}</p>
                      </div>
                    ))
                  ) : (
                    <p>Aduan ini tidak menyertakan transkrip percakapan.</p>
                  )}
                </>
              )}
            </div>
          </div>
        </section>
        <aside className={classes("case-aside")}>
          <div className={classes("workspace-label")}>Riwayat aduan</div>
          <div className={classes("current-chat")}>
            <History size={17} />
            Perkembangan aduan
            <span />
          </div>
          <p className={classes("workspace-caption")}>
            Akses terverifikasi pada sesi ini.
          </p>
          <div className={classes("rail-note")}>
            <LockKeyhole size={23} />
            <h3>Jaga akses cerita Anda.</h3>
            <p>
              Gunakan Kunci riwayat sebelum meninggalkan perangkat. Keluar Cepat membuka
              halaman netral, tetapi tidak menghapus riwayat browser.
            </p>
          </div>
          <NavLink className={classes("text-link")} to="/user/bantuan">
            Butuh penjelasan? <ArrowUpRight size={15} />
          </NavLink>
        </aside>
      </div>
    </div>
  );
}
