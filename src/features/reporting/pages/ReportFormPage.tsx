import { type Draft } from "@/entities/complaint/model/types";
import { validate } from "@/entities/complaint/model/validation";
import { Upload } from "@/features/reporting/components/EvidenceUpload";
import { RoleField } from "@/features/reporting/components/ReporterRoleField";
import { classes } from "@/shared/styles/classes";
import { Field } from "@/shared/ui/FormField";
import { PageTitle } from "@/shared/ui/PageTitle";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  FileText,
  ImagePlus,
  LockKeyhole,
  UserRound,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

const labels = ["Tentang kejadian", "Hubungan & identitas", "Foto pendukung"];
const descriptions = [
  "Ceritakan dengan kata-kata sendiri. Detail boleh berupa perkiraan.",
  "Anda boleh tetap anonim. Isi hanya yang Anda siap bagikan.",
  "Lampiran tidak wajib. Cerita tetap dapat dikirim tanpa foto.",
];
const hints = ["± 3 menit", "± 2 menit", "± 1 menit"];
const guides: { title: string; body: string }[][] = [
  [
    { title: "Tulis dengan kata sendiri", body: "Tidak perlu urut atau lengkap." },
    { title: "Perkiraan cukup", body: "“Belum ingat” adalah jawaban yang sah." },
    { title: "Bisa berhenti kapan saja", body: "Keluar Cepat selalu tersedia di atas." },
  ],
  [
    { title: "Anonim diperbolehkan", body: "Nama dan kontak sepenuhnya opsional." },
    { title: "Tanpa NIK", body: "Kami tidak meminta NIK atau data identitas." },
    { title: "Tidak ada panggilan", body: "Tidak ada panggilan tanpa persetujuan Anda." },
  ],
  [
    { title: "Foto tidak wajib", body: "Anda dapat langsung meninjau aduan." },
    { title: "Metadata belum dihapus", body: "Jangan unggah bukti atau identitas nyata." },
    { title: "Tinjau sebelum kirim", body: "Anda dapat memperbaiki ringkasan." },
  ],
];

export function ReportForm({
  draft,
  setDraft,
}: {
  draft: Draft;
  setDraft: (d: Draft) => void;
}) {
  const nav = useNavigate();
  const [params, setParams] = useSearchParams();
  const urlStep = Math.min(2, Math.max(0, Number(params.get("langkah") || 1) - 1));
  const [step, setStep] = useState(urlStep);
  // Langkah disimpan di URL supaya tombol Back dan muat ulang tetap di tempat
  // yang sama, bukan melempar pengguna keluar dari formulir.
  const go = (n: number) => {
    setStep(n);
    setParams(n === 0 ? {} : { langkah: String(n + 1) });
  };
  useEffect(() => {
    setStep(urlStep);
  }, [urlStep]);
  useEffect(() => {
    /* Langkah baru dimulai dari atas dan fokus pindah ke judul langkah;
       tanpa ini pengguna mendarat di panduan/kaki kartu setelah menekan
       Lanjut dari bagian bawah formulir. */
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    document.getElementById("form-step-title")?.focus({ preventScroll: true });
  }, [step]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  /* Ringkasan memakai nama field, bukan pesan galat, agar pesan yang sama
     tidak muncul dua kali di halaman. Pesan lengkap tetap di bawah field. */
  const errorLabels: Record<string, string> = {
    story: "Cerita kejadian belum diisi",
    role: "Hubungan dengan kejadian belum dipilih",
    name: "Nama pelapor belum diisi",
  };
  /* Mengubah isian menghapus ringkasan galat: pesan lama tidak boleh
     menggantung di atas field yang sudah diperbaiki. */
  function edit(patch: Partial<Draft>) {
    setErrors({});
    setDraft({ ...draft, ...patch });
  }
  function next() {
    const e = validate(draft);
    if (step === 0 && e.story) {
      setErrors({ story: e.story });
      return;
    }
    if (step === 1 && (e.name || e.role)) {
      setErrors(e);
      return;
    }
    setErrors({});
    if (step === 2) {
      setDraft({ ...draft, source: "form" });
      nav("/user/lapor/tinjau");
    } else go(step + 1);
  }
  const StepIcon = step === 0 ? FileText : step === 1 ? UserRound : ImagePlus;
  return (
    <div className={classes("content-shell form-workspace")}>
      <PageTitle
        label="Formulir aduan"
        title="Sampaikan dengan cara Anda."
        description="Isi bertahap. Jika belum ingat detailnya, Anda dapat menjelaskannya sebagai perkiraan."
      />
      <div className={classes("form-layout")}>
        <aside className={classes("step-rail form-steps")}>
          <div className={classes("workspace-label")}>Buat aduan</div>
          {labels.map((s, i) => (
            <button
              key={s}
              aria-label={`Langkah ${i + 1}: ${s}`}
              aria-current={step === i ? "step" : undefined}
              className={classes(
                [step === i ? "active" : "", i < step ? "is-done" : ""]
                  .filter(Boolean)
                  .join(" "),
              )}
              onClick={() => {
                if (i < step) go(i);
              }}
              disabled={i > step}
            >
              <span className={classes("step-number")} aria-hidden="true">
                {i < step ? <Check size={16} /> : i + 1}
              </span>
              <span className={classes("step-name")}>{s}</span>
            </button>
          ))}
          <p>
            Data ini belum menjadi aduan terdaftar. Isi hanya informasi yang
            diperlukan.
          </p>
          <button
            className={classes("text-button form-help")}
            onClick={() => nav("/user/cara-melapor")}
          >
            Panduan sebelum mengisi
            <ArrowRight size={14} />
          </button>
        </aside>
        <section className={classes("form-card")}>
          <div className={classes("form-scroll")}>
          <div
            className={classes("form-progress")}
            role="group"
            aria-label={`Langkah ${step + 1} dari 3`}
          >
            <div className={classes("form-progress-meta")}>
              <strong>
                Langkah {step + 1} <span>/ 3</span>
              </strong>
              <span>{hints[step]}</span>
            </div>
            <div className={classes("form-progress-track")} aria-hidden="true">
              <span style={{ width: `${((step + 1) / 3) * 100}%` }} />
            </div>
          </div>
          <header className={classes("form-card-head")}>
            <span className={classes("form-icon")} aria-hidden="true">
              <StepIcon size={22} />
            </span>
            <div>
              <h2 id="form-step-title" tabIndex={-1}>
                {labels[step]}
              </h2>
              <p>{descriptions[step]}</p>
            </div>
          </header>
          {Object.keys(errors).length > 0 && (
            <div className={classes("form-error-summary")} role="alert">
              <strong>Periksa isian berikut</strong>
              <ul>
                {Object.keys(errors).map((field) => (
                  <li key={field}>{errorLabels[field] ?? field}</li>
                ))}
              </ul>
            </div>
          )}
          <div className={classes("form-body")}>
            <div className={classes("form-fields")}>
              {step === 0 && (
                <>
                  <Field
                    label="Cerita kejadian"
                    value={draft.story}
                    area
                    error={errors.story}
                    onChange={(story) => edit({ story })}
                  />
                  <Field
                    label="Perkiraan waktu kejadian"
                    value={draft.time}
                    optional
                    onChange={(time) => edit({ time })}
                  />
                  <Field
                    label="Lokasi umum kejadian"
                    value={draft.location}
                    optional
                    onChange={(location) => edit({ location })}
                  />
                  <p className={classes("help-text")}>
                    “Belum ingat” atau “Tidak yakin” boleh dituliskan. Tidak perlu menebak
                    detail.
                  </p>
                </>
              )}
              {step === 1 && (
                <>
                  <RoleField draft={draft} setDraft={setDraft} error={errors.role} />
                  <Field
                    label="Nama pelapor"
                    optional
                    value={draft.name}
                    error={errors.name}
                    onChange={(name) => edit({ name })}
                  />
                  <p className={classes("help-text")}>
                    Nama bersifat opsional. Anda boleh memakai nama samaran; NIK tidak diminta.
                  </p>
                  <Field
                    label="Preferensi kontak yang aman"
                    optional
                    value={draft.contact}
                    onChange={(contact) => edit({ contact })}
                  />
                  <p className={classes("help-text")}>
                    Kami tidak akan mengirim pesan atau menelepon tanpa persetujuan Anda.
                  </p>
                </>
              )}
              {step === 2 && (
                <>
                  <p>Foto bersifat opsional. Anda dapat melanjutkan tanpa lampiran.</p>
                  <Upload draft={draft} setDraft={setDraft} />
                  <div className={classes("soft-note")}>
                    Foto hanya dapat dilihat oleh petugas berwenang. Metadata foto belum dihapus
                    otomatis.
                  </div>
                </>
              )}
            </div>
            <aside className={classes("form-guide")} aria-label="Panduan singkat">
              <h3>Yang memudahkan</h3>
              <ul>
                {guides[step].map((g) => (
                  <li key={g.title}>
                    <Check size={15} aria-hidden="true" />
                    <div>
                      <strong>{g.title}</strong>
                      <span>{g.body}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <p className={classes("form-guide-note")}>
                <LockKeyhole size={14} aria-hidden="true" />
                Data Anda dilindungi. Tidak dibagikan ke penyedia AI tanpa izin.
              </p>
            </aside>
          </div>
          </div>
          <div className={classes("form-navigation")}>
            <button onClick={() => (step ? go(step - 1) : nav("/user"))}>
              <ArrowLeft size={16} />
              Kembali
            </button>
            <button className={classes("primary")} onClick={next}>
              {step === 2 ? "Tinjau aduan" : "Lanjut"}
              <ArrowRight size={16} />
            </button>
          </div>
        </section>
        <aside className={classes("form-aside")} aria-label="Panduan pengiriman">
          <div className={classes("aside-card")}>
            <h3>Setelah dikirim</h3>
            <ol>
              <li>
                <span>1</span>
                <div>
                  <strong>Periksa ringkasan</strong>
                  <p>Anda dapat memperbaiki cerita sebelum mengirim.</p>
                </div>
              </li>
              <li>
                <span>2</span>
                <div>
                  <strong>Simpan nomor dan kode</strong>
                  <p>Keduanya membuka status aduan.</p>
                </div>
              </li>
              <li>
                <span>3</span>
                <div>
                  <strong>Ikuti perkembangan</strong>
                  <p>Pembaruan hanya tampil setelah verifikasi.</p>
                </div>
              </li>
            </ol>
          </div>
          <div className={classes("aside-card aside-quiet")}>
            <LockKeyhole size={18} aria-hidden="true" />
            <div>
              <strong>Kendali tetap di tangan Anda</strong>
              <p>
                Keluar Cepat dan kunci riwayat selalu ada di kepala halaman. Tidak ada
                pesan yang dikirim tanpa persetujuan Anda.
              </p>
            </div>
          </div>
          <button
            className={classes("text-button form-aside-help")}
            onClick={() => nav("/user/bantuan")}
          >
            Baca bantuan &amp; privasi
            <ArrowRight size={14} />
          </button>
        </aside>
      </div>
    </div>
  );
}
