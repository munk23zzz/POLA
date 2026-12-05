import { canUseStaffWorkspace } from "@/entities/complaint/model/workspace";
import { useState } from "react";
import { Link } from "react-router-dom";
import { GitBranch, ShieldCheck, FileSearch, AlertCircle, LockKeyhole } from "lucide-react";
import { useDemoStore } from "@/app/providers/DemoStoreProvider";
import { useSessionState } from "@/app/providers/SessionProvider";
import { useWorkspace } from "@/app/providers/WorkspaceProvider";
import {
  aggregate,
  visibleCases,
  reviewFinding,
  type Finding,
} from "@/entities/complaint/model/workspace";
import { PageHeading, Forbidden } from "@/features/administration/OperationsPages";
import s from "@/features/administration/Workspace.module.css";
export function FindingsPage() {
  const { role } = useSessionState();
  const w = useWorkspace();
  const [selected, setSelected] = useState("F-001");
  const [reason, setReason] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  if (!canUseStaffWorkspace(role)) return <Forbidden />;
  if (!w.p2)
    return (
      <div className={s.page}>
        <h1>Modul P2 dinonaktifkan</h1>
        <p>Modul ini belum tersedia dalam konfigurasi demo.</p>
      </div>
    );
  const f = w.findings.find((f) => f.id === selected)!;
  function decide(decision: Finding["decision"]) {
    try {
      const next = reviewFinding(f, decision, reason, w.sourceVersion);
      w.setFindings((fs) => fs.map((x) => (x.id === f.id ? next : x)));
      w.log("Review temuan", `${f.id}: ${decision} — ${reason}`);
      setError("");
      setReason("");
    } catch (e) {
      setError((e as Error).message);
    }
  }
  return (
    <div className={s.page}>
      <PageHeading
        title="Review temuan"
        description="Bandingkan klaim dengan sumbernya, pahami batas dukungannya, lalu ambil keputusan. Tidak ada publikasi atau putusan otomatis."
      />
      <div className={s.grid}>
        <section>
          <div className={s.controls}>
            {w.findings.map((f) => (
              <button
                key={f.id}
                aria-pressed={selected === f.id}
                className={selected === f.id ? s.primary : ""}
                onClick={() => {
                  setSelected(f.id);
                  setError("");
                  setReason("");
                }}
              >
                {f.id} · {f.supported ? "Didukung narasi" : "Tidak didukung"}
              </button>
            ))}
          </div>
          <article className={s.panel}>
            <span className={s.source}>SYN-001 / {f.id} / Klaim berdasarkan laporan</span>
            <h2>{f.text}</h2>
            <span className={s.badge}>{f.decision}</span>
            <h3>
              Kutipan sumber {f.source} v{f.version}
            </h3>
            <blockquote>“{f.quote}”</blockquote>
            <p>
              {f.supported
                ? "Kutipan mendukung bahwa pelapor menyampaikan kunjungan. Kejadian dan identitas pihak belum diverifikasi."
                : "Tidak ada keterangan pukul 20.00 di narasi. Klaim ini harus direvisi atau ditolak."}
            </p>
            <div className={s.controls}>
              <Link className={s.action} to="/petugas/aduan/POLA-2026">
                Buka narasi N-001
              </Link>
              <Link className={s.action} to="/petugas/aduan/POLA-2026/bukti">
                Buka E-001 v1
              </Link>
            </div>
            {f.version !== w.sourceVersion && (
              <p className={s.error}>
                Versi sumber berubah. Klaim perlu diperiksa ulang.
              </p>
            )}
            <p className={s.note}>
              Didukung sumber berarti selaras dengan isi sumber; bukan penetapan fakta
              hukum.
            </p>
            {f.reason && (
              <p>
                <strong>Alasan keputusan:</strong> {f.reason}
              </p>
            )}
          </article>
          <section className={s.panel}>
            <h2>Sumber tetap dapat ditelusuri</h2>
            <p>
              N-001 v1 tetap tersimpan sebagai acuan klaim. Versi aktif: v
              {w.sourceVersion}.
            </p>
            <button
              onClick={() => {
                w.setSourceVersion((v) => v + 1);
                w.log(
                  "Versi sumber baru ditambahkan",
                  "N-001: klaim versi sebelumnya perlu review ulang",
                );
              }}
            >
              Tambahkan versi sumber baru
            </button>
            <p className={s.source}>
              Perubahan versi tidak menimpa kutipan atau menerima ulang klaim secara
              otomatis.
            </p>
            <button
              onClick={() => {
                w.setFindings((fs) =>
                  fs.map((x) =>
                    x.id === f.id
                      ? {
                          ...x,
                          text: "Pelapor menyebut kunjungan mantan suami; waktunya belum diketahui.",
                          quote:
                            "Mantan suaminya datang ke rumah pada waktu yang tidak diingat.",
                          version: w.sourceVersion,
                          supported: true,
                          decision: "Menunggu review",
                          reason: "",
                        }
                      : x,
                  ),
                );
                w.log("Draft temuan disusun ulang", f.id + " menggunakan sumber aktif");
                setError("");
                setNotice(
                  `Draf disusun ulang dari sumber v${w.sourceVersion} · ${new Date().toLocaleTimeString(
                    "id-ID",
                    { hour: "2-digit", minute: "2-digit" },
                  )}`,
                );
              }}
            >
              Susun ulang draft dari sumber aktif
            </button>
            {notice && (
              <p className={s.source} role="status">
                {notice}
              </p>
            )}
          </section>
        </section>
        <aside className={s.panel}>
          <ShieldCheck size={28} />
          <h2>Keputusan reviewer</h2>
          <p className={s.intro}>
            Tuliskan alasan yang dapat ditinjau kembali. Klaim tanpa dukungan tidak dapat
            diterima.
          </p>
          <label>
            Alasan review
            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Jelaskan dukungan, batasan, atau perubahan yang diperlukan."
            />
          </label>
          {error && (
            <p role="alert" className={s.error}>
              {error}
            </p>
          )}
          <div className={s.controls}>
            <button
              className={s.primary}
              disabled={!f.supported || f.version !== w.sourceVersion}
              onClick={() => decide("Diterima internal")}
            >
              Terima untuk internal
            </button>
            <button onClick={() => decide("Perlu revisi")}>Minta revisi</button>
            <button onClick={() => decide("Ditolak")}>Tolak klaim</button>
          </div>
          {(!f.supported || f.version !== w.sourceVersion) && (
            <p className={s.source}>
              Penerimaan dinonaktifkan: dukungan tidak memadai atau versi sumber berubah.
            </p>
          )}
          <Link className={s.action} to="/petugas/aduan/POLA-2026">
            Buka konteks SYN-001
          </Link>
        </aside>
      </div>
    </div>
  );
}
export function IntelligencePage() {
  const { reports } = useDemoStore();
  const { role } = useSessionState();
  const { p2 } = useWorkspace();
  const [batch, setBatch] = useState("Semua");
  if (!canUseStaffWorkspace(role)) return <Forbidden />;
  if (!p2)
    return (
      <div className={s.page}>
        <h1>Modul P2 dinonaktifkan</h1>
        <p>Aktifkan melalui Pengaturan.</p>
      </div>
    );
  const authorized = visibleCases(role, reports);
  const selected = batch === "Kelompok kecil" ? authorized.slice(0, 3) : authorized;
  const rows = aggregate(selected);
  return (
    <div className={s.page}>
      <PageHeading
        title="Intelijen agregat"
        description="Pembacaan agregat pada data layanan ini. Indikasi berulang membantu menyusun pertanyaan; tidak menetapkan penyebab atau menilai individu."
      />
      <label>
        Batch analisis
        <select value={batch} onChange={(e) => setBatch(e.target.value)}>
          <option>Semua</option>
          <option>Tanpa pola</option>
          <option>Kelompok kecil</option>
        </select>
      </label>
      {!rows || rows.every((row) => row.count === null) ? (
        <div className={s.empty}>
          <ShieldCheck size={34} />
          <h2>Rincian kelompok ditahan</h2>
          <p>
            Batch atau salah satu kelompok berada di bawah ambang minimum 5 aduan. Total dan kelompok lain juga ditahan agar jumlah kecil tidak dapat dihitung balik. Tidak ada grafik atau rincian
            kelompok yang ditampilkan.
          </p>
        </div>
      ) : (
        <>
          <div className={s.strip}>
            <GitBranch size={42} />
            <div>
              <h2>
                {batch === "Tanpa pola"
                  ? "Belum ada pola yang dapat dirumuskan"
                  : "Mulai dari apa yang benar-benar tersedia"}
              </h2>
              <p>
                Desember 2026 · {selected.length} aduan · Analisis deskriptif
              </p>
            </div>
          </div>
          <div className={s.grid}>
            <section className={s.panel}>
              <h2>Distribusi status penanganan</h2>
              <p className={s.intro}>
                Kelompok dengan kurang dari 5 aduan disembunyikan. Ambang ini hanya
                ambang minimum, bukan jaminan privasi.
              </p>
              {rows
                .filter((r) => r.count !== null)
                .map((r) => (
                  <div key={r.label}>
                    <div className={s.row}>
                      <span>{r.label}</span>
                      <strong>{r.count}</strong>
                    </div>
                    <div className={s.bar} aria-hidden="true">
                      <span style={{ width: `${((r.count ?? 0) / selected.length) * 100}%` }} />
                    </div>
                  </div>
                ))}
              {rows.some((r) => r.count === null) && (
                <p className={s.suppressed}>
                  <LockKeyhole size={14} />
                  {rows.filter((r) => r.count === null).length} kategori lain ditahan
                  karena berisi &lt;5 aduan.
                </p>
              )}
              <details>
                <summary>Lihat tabel data yang diizinkan</summary>
                <table className={s.table}>
                  <thead>
                    <tr>
                      <th>Status</th>
                      <th>Jumlah</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows
                      .filter((r) => r.count !== null)
                      .map((r) => (
                        <tr key={r.label}>
                          <td>{r.label}</td>
                          <td>{r.count}</td>
                        </tr>
                      ))}
                    {rows.some((r) => r.count === null) && (
                      <tr>
                        <td>Kategori ditahan (&lt;5 aduan)</td>
                        <td>{rows.filter((r) => r.count === null).length}</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </details>
            </section>
            <aside>
              <section className={s.panel}>
                <FileSearch size={28} />
                <h2>
                  {batch === "Tanpa pola"
                    ? "Hasil: belum cukup dukungan"
                    : "Hipotesis untuk ditinjau"}
                </h2>
                <p>
                  {batch === "Tanpa pola"
                    ? "Fixture ini sengaja tidak menawarkan hipotesis. Jangan memaksakan pola pada data."
                    : "Kebutuhan klarifikasi dan penugasan mungkin memengaruhi alur penanganan. Perlu membandingkan konteks dan lama proses sebelum menyimpulkan."}
                </p>
                <h3>Penjelasan alternatif</h3>
                <p>
                  Perbedaan kelengkapan awal, kapasitas petugas, dan waktu masuk aduan
                  dapat menghasilkan distribusi yang serupa.
                </p>
                <Link className={s.action} to="/petugas/temuan">
                  Buka meja review temuan
                </Link>
              </section>
              <p className={s.note}>
                <AlertCircle size={18} /> Analisis ini tidak menggunakan model AI atau
                data korban nyata.
              </p>
            </aside>
          </div>
        </>
      )}
    </div>
  );
}
