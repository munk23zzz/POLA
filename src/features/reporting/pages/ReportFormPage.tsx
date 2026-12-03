import { type Draft } from "@/entities/complaint/model/types";
import { validate } from "@/entities/complaint/model/validation";
import { Upload } from "@/features/reporting/components/EvidenceUpload";
import { RoleField } from "@/features/reporting/components/ReporterRoleField";
import { classes } from "@/shared/styles/classes";
import { Field } from "@/shared/ui/FormField";
import { PageTitle } from "@/shared/ui/PageTitle";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
export function ReportForm({
  draft,
  setDraft,
}: {
  draft: Draft;
  setDraft: (d: Draft) => void;
}) {
  const nav = useNavigate();
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const labels = ["Tentang kejadian", "Hubungan & identitas", "Foto pendukung"];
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
    } else setStep(step + 1);
  }
  return (
    <div className={classes("content-shell form-workspace")}>
      <PageTitle
        label="Formulir aduan"
        title="Sampaikan dengan cara Anda."
        description="Isi bertahap. Jika belum ingat detailnya, Anda dapat menjelaskannya sebagai perkiraan."
      />
      <div className={classes("form-layout")}>
        <aside className={classes("step-rail")}>
          <div className={classes("workspace-label")}>Buat aduan</div>
          {labels.map((s, i) => (
            <button
              key={s}
              className={classes(step === i ? "active" : "")}
              onClick={() => {
                if (i < step) setStep(i);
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
          {step === 0 && (
            <>
              <Field
                label="Cerita kejadian"
                value={draft.story}
                area
                error={errors.story}
                onChange={(story) => setDraft({ ...draft, story })}
              />
              <Field
                label="Perkiraan waktu kejadian"
                value={draft.time}
                optional
                onChange={(time) => setDraft({ ...draft, time })}
              />
              <Field
                label="Lokasi umum kejadian"
                value={draft.location}
                optional
                onChange={(location) => setDraft({ ...draft, location })}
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
                onChange={(name) => setDraft({ ...draft, name })}
              />
              <p className={classes("help-text")}>
                Nama bersifat opsional pada demo. Gunakan nama fiktif; NIK tidak diminta.
              </p>
              <Field
                label="Preferensi kontak yang aman"
                optional
                value={draft.contact}
                onChange={(contact) => setDraft({ ...draft, contact })}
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
            <button onClick={() => (step ? setStep(step - 1) : nav("/user"))}>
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
