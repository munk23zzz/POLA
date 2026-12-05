import { type Complaint } from "@/entities/complaint/model/types";
import { classes } from "@/shared/styles/classes";
import { Eyebrow } from "@/shared/ui/Eyebrow";
import { Field } from "@/shared/ui/FormField";
import { ArrowRight, Eye, EyeOff, History, LockKeyhole } from "lucide-react";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
export function Recovery({
  reports,
  open,
}: {
  reports: Complaint[];
  open: (s: string) => void;
}) {
  const [reference, setReference] = useState("");
  const [code, setCode] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [missing, setMissing] = useState<{ reference?: string; code?: string }>({});
  const [tries, setTries] = useState(0);
  const [wait, setWait] = useState(0);
  useEffect(() => {
    if (wait > 0) {
      const t = setTimeout(() => setWait(wait - 1), 1000);
      return () => clearTimeout(t);
    }
  }, [wait]);
  return (
    <div className={classes("recovery content-shell")}>
      <div className={classes("recovery-intro")}>
        <Eyebrow>Ruang cerita Anda</Eyebrow>
        <h1>
          Lanjutkan langkah
          <br />
          yang sudah dimulai.
        </h1>
        <p>
          Masukkan informasi akses untuk melihat perkembangan aduan. Isi riwayat hanya
          ditampilkan setelah verifikasi.
        </p>
        <div className={classes("privacy-illustration")}>
          <LockKeyhole size={48} />
          <i />
          <i />
        </div>
        <span className={classes("subtle-caption")}>
          Nomor referensi mengenali aduan.
          <br />
          Kode pemulihan membuka aksesnya.
        </span>
      </div>
      <section className={classes("recovery-card")}>
        <span className={classes("round-icon")}>
          <History size={24} />
        </span>
        <h2>Buka aduan sebelumnya</h2>
        <p>Gunakan nomor dan kode yang Anda simpan setelah pengiriman.</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (wait) return;
            setMissing({});
            setError("");
            if (!reference.trim()) {
              setMissing({ reference: "Masukkan nomor referensi aduan Anda." });
              return;
            }
            if (!code.trim()) {
              setMissing({ code: "Masukkan kode pemulihan yang Anda simpan." });
              requestAnimationFrame(() =>
                document.getElementById("recovery-code")?.focus(),
              );
              return;
            }
            const c = reports.find(
              (c) => c.reference === reference.trim() && c.code === code.trim(),
            );
            if (c) {
              setCode("");
              open(c.reference);
            } else {
              setError(
                "Riwayat belum bisa dibuka. Periksa nomor referensi dan kode pemulihan Anda.",
              );
              setTries(tries + 1);
              if (tries >= 4) {
                setWait(30);
                setTries(0);
              }
            }
          }}
        >
          <Field
            label="Nomor referensi"
            value={reference}
            error={missing.reference}
            onChange={(v) => {
              setReference(v);
              setMissing((m) => ({ ...m, reference: undefined }));
            }}
          />
          <label className={classes("field")} htmlFor="recovery-code">
            Kode pemulihan
            <div className={classes("secret-input")}>
              <input
                id="recovery-code"
                value={code}
                type={show ? "text" : "password"}
                onChange={(e) => {
                  setCode(e.target.value);
                  setMissing((m) => ({ ...m, code: undefined }));
                }}
                aria-invalid={!!missing.code}
                aria-describedby={missing.code ? "recovery-code-error" : undefined}
                autoComplete="off"
              />
              <button
                type="button"
                className={classes("icon")}
                aria-label={show ? "Sembunyikan kode" : "Tampilkan kode"}
                onClick={() => setShow(!show)}
              >
                {show ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </label>
          {missing.code && (
            <p id="recovery-code-error" className={classes("error")} role="alert">
              {missing.code}
            </p>
          )}
          {error && (
            <p className={classes("error")} role="alert">
              {error}
            </p>
          )}
          {wait > 0 && <p role="status">Coba kembali dalam {wait} detik.</p>}
          <button className={classes("primary full")} disabled={wait > 0}>
            Buka aduan <ArrowRight size={17} />
          </button>
        </form>
        <NavLink className={classes("text-link")} to="/user/bantuan">
          Kode pemulihan hilang?
        </NavLink>
      </section>
    </div>
  );
}
