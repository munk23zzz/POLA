import { createComplaint } from "@/entities/complaint/model/transitions";
import { type Complaint, type Draft } from "@/entities/complaint/model/types";
import { validate } from "@/entities/complaint/model/validation";
import { Upload } from "@/features/reporting/components/EvidenceUpload";
import { RoleField } from "@/features/reporting/components/ReporterRoleField";
import { classes } from "@/shared/styles/classes";
import { Field } from "@/shared/ui/FormField";
import { PageTitle } from "@/shared/ui/PageTitle";
import { ArrowLeft, ArrowUpRight, ShieldCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
export function Review({
  draft,
  setDraft,
  submit,
}: {
  draft: Draft;
  setDraft: (d: Draft) => void;
  submit: (c: Complaint) => void;
}) {
  const nav = useNavigate();
  const [edit, setEdit] = useState(false);
  const [consent, setConsent] = useState(false);
  const consentRef = useRef<HTMLInputElement>(null);
  const [transcript, setTranscript] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [timeout, setTimeoutMode] = useState(false);
  const [failed, setFailed] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sending = useRef(false);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  function send() {
    if (busy || sending.current) return;
    if (!consent) {
      setErrors({ consent: "Centang persetujuan sebelum mengirim aduan." });
      consentRef.current?.focus();
      return;
    }
    const e = validate(draft);
    setErrors(e);
    if (Object.keys(e).length) {
      setEdit(true);
      return;
    }
    sending.current = true;
    setBusy(true);
    timer.current = setTimeout(() => {
      setBusy(false);
      if (timeout) {
        sending.current = false;
        setFailed(true);
        return;
      }
      submit(createComplaint(draft, consent, transcript));
    }, 600);
  }
  return (
    <div className={classes("content-shell review-workspace")}>
      <PageTitle
        label="Periksa sebelum mengirim"
        title="Cerita Anda, tetap milik Anda."
        description="Pastikan informasi berikut sesuai. Anda dapat mengubah bagian mana pun sebelum aduan didaftarkan."
      />
      <div className={classes("review-layout")}>
        <section className={classes("review-document")}>
          <div className={classes("section-line")}>
            <h2>Ringkasan aduan</h2>
            <button className={classes("quiet")} onClick={() => setEdit(!edit)}>
              {edit ? "Tutup edit" : "Ubah informasi"}
            </button>
          </div>
          <span className={classes("source-label")}>
            {draft.source === "chat"
              ? "Disusun dari cerita Anda · Asisten AI"
              : "Diisi melalui formulir"}
          </span>
          {edit ? (
            <>
              <Field
                label="Cerita kejadian"
                area
                value={draft.story}
                error={errors.story}
                onChange={(story) => setDraft({ ...draft, story })}
              />
              <div className={classes("two-fields")}>
                <Field
                  label="Perkiraan waktu kejadian"
                  value={draft.time}
                  onChange={(time) => setDraft({ ...draft, time })}
                />
                <Field
                  label="Lokasi umum kejadian"
                  value={draft.location}
                  onChange={(location) => setDraft({ ...draft, location })}
                />
              </div>
            </>
          ) : (
            <>
              <p className={classes("story-text")}>
                {draft.story ||
                  "Belum ada cerita. Pilih Ubah informasi untuk melengkapi."}
              </p>
              <div className={classes("facts")}>
                <div>
                  <small>Perkiraan waktu</small>
                  <p>{draft.time || "Belum diketahui"}</p>
                </div>
                <div>
                  <small>Lokasi umum</small>
                  <p>{draft.location || "Belum diketahui"}</p>
                </div>
              </div>
            </>
          )}
          <hr />
          <h2>Data pelapor</h2>
          <p className={classes("help-text")}>
            Nama dan kontak opsional. Anda dapat melanjutkan tanpa keduanya.
          </p>
          <RoleField draft={draft} setDraft={setDraft} error={errors.role} />
          <Field
            label="Nama pelapor"
            optional
            value={draft.name}
            error={errors.name}
            onChange={(name) => setDraft({ ...draft, name })}
          />
          <Field
            label="Preferensi kontak yang aman"
            optional
            value={draft.contact}
            onChange={(contact) => setDraft({ ...draft, contact })}
          />
          <hr />
          <h2>Foto pendukung</h2>
          <Upload draft={draft} setDraft={setDraft} />
          {draft.source === "chat" && (
            <>
              <hr />
              <details className={classes("transcript")}>
                <summary>
                  Percakapan yang dapat disertakan{" "}
                  <span>{draft.messages.length} pesan</span>
                </summary>
                {draft.messages.map((m, i) => (
                  <div key={i}>
                    <strong>{m.role === "user" ? "Anda" : "Asisten AI POLA"}</strong>
                    <p>{m.text}</p>
                  </div>
                ))}
              </details>
            </>
          )}
        </section>
        <aside className={classes("review-aside")}>
          <div className={classes("consent-card")}>
            <ShieldCheck size={27} />
            <h2>Sebelum Anda mengirim</h2>
            <p>
              Informasi Anda disimpan untuk menangani aduan dan tidak dibagikan ke penyedia AI tanpa izin.
            </p>
            <p>
              Pada layanan nyata, akses dan penyimpanan mengikuti kebijakan pengelola yang
              perlu ditetapkan.
            </p>
            <label className={classes("checkbox")}>
              <input
                type="checkbox"
                ref={consentRef}
                checked={consent}
                aria-invalid={!!errors.consent}
                onChange={(e) => {
                  setConsent(e.target.checked);
                  setErrors((prev) => {
                    const next = { ...prev };
                    delete next.consent;
                    return next;
                  });
                }}
              />
              <span>
                Saya telah memeriksa informasi dan setuju mendaftarkan aduan ini.
              </span>
            </label>
            {draft.source === "chat" && (
              <label className={classes("checkbox")}>
                <input
                  type="checkbox"
                  checked={transcript}
                  onChange={(e) => setTranscript(e.target.checked)}
                />
                <span>
                  Saya setuju seluruh percakapan pada tinjauan disertakan dalam aduan
                  (opsional).
                </span>
              </label>
            )}
            {errors.consent && (
              <p role="alert" className={classes("form-error-summary")}>
                <strong>{errors.consent}</strong>
              </p>
            )}
            <button
              className={classes("primary full")}
              disabled={busy}
              onClick={send}
            >
              {busy ? "Mengirim…" : "Kirim aduan"}
              <ArrowUpRight size={17} />
            </button>
            {!consent && (
              <small className={classes("help-text")}>
                Persetujuan Anda diperlukan sebelum mengirim.
              </small>
            )}
            {draft.source === "chat" && !transcript && (
              <p className={classes("help-text")}>
                Hanya isi tinjauan dan lampiran yang dikirim. Percakapan tidak disertakan.
              </p>
            )}
            {failed && (
              <div className={classes("error")} role="alert">
                <strong>Penerimaan belum dapat dikonfirmasi.</strong>
                <p>Pengiriman gagal tidak membuat aduan. Data tetap ada.</p>
                <button
                  onClick={() => {
                    setFailed(false);
                    setTimeoutMode(false);
                  }}
                >
                  Kembali ke tinjauan
                </button>
              </div>
            )}
          </div>
          {import.meta.env.DEV && (
            <details className={classes("demo-controls")}>
              <summary>Alat uji</summary>
              <label>
                <input
                  type="checkbox"
                  checked={timeout}
                  onChange={(e) => setTimeoutMode(e.target.checked)}
                />
                Uji kegagalan pengiriman
              </label>
            </details>
          )}
          <button
            className={classes("text-button")}
            onClick={() =>
              nav(draft.source === "chat" ? "/user/chat" : "/user/lapor/formulir")
            }
          >
            <ArrowLeft size={15} />
            Kembali ke cerita
          </button>
        </aside>
      </div>
    </div>
  );
}
