import { type Draft } from "@/entities/complaint/model/types";
import { validate } from "@/entities/complaint/model/validation";
import { Upload } from "@/features/reporting/components/EvidenceUpload";
import { RoleField } from "@/features/reporting/components/ReporterRoleField";
import { classes } from "@/shared/styles/classes";
import { Field } from "@/shared/ui/FormField";
import { PageTitle } from "@/shared/ui/PageTitle";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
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
  const [errors, setErrors] = useState<Record<string, string>>({});
  const labels = ["Tentang kejadian", "Hubungan & identitas", "Foto pendukung"];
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
              className={classes(step === i ? "active" : "")}
              onClick={() => {
                if (i < step) go(i);
              }}
              disabled={i > step}
            >
              <span>{i < step ? <Check size={16} /> : i + 1}</span>
              {s}
            </button>
          ))}
          <p>
            Data pada sesi ini belum menjadi aduan terdaftar. Jangan masukkan data nyata
            pada prototipe.
          </p>
        </aside>
        <section className={classes("form-card")}>
          <h2>{labels[step]}</h2>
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
                Nama bersifat opsional pada demo. Gunakan nama fiktif; NIK tidak diminta.
              </p>
              <Field
                label="Preferensi kontak yang aman"
                optional
                value={draft.contact}
                onChange={(contact) => edit({ contact })}
              />
              <p className={classes("help-text")}>
                Tidak ada pesan atau panggilan yang dikirim dari prototipe ini.
              </p>
            </>
          )}
          {step === 2 && (
            <>
              <p>Foto bersifat opsional. Anda dapat melanjutkan tanpa lampiran.</p>
              <Upload draft={draft} setDraft={setDraft} />
              <div className={classes("soft-note")}>
                Foto hanya ditampilkan pada sesi demo. Jangan unggah bukti atau identitas
                nyata. Metadata foto belum dihapus otomatis.
              </div>
            </>
          )}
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
      </div>
    </div>
  );
}
