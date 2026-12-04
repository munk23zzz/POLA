import { type Complaint } from "@/entities/complaint/model/types";
import { classes } from "@/shared/styles/classes";
import { Eyebrow } from "@/shared/ui/Eyebrow";
import { ArrowRight, CheckCheck, Copy, Eye, EyeOff, LockKeyhole } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
export function Receipt({
  report,
  notify,
}: {
  report: Complaint;
  notify: (s: string) => void;
}) {
  const [show, setShow] = useState(false);
  const nav = useNavigate();
  async function copy() {
    try {
      await navigator.clipboard.writeText(
        `Nomor referensi: ${report.reference}\nKode pemulihan: ${report.code}`,
      );
      notify("Informasi akses disalin.");
    } catch {
      notify("Belum dapat menyalin. Tampilkan kode dan salin secara manual.");
    }
  }
  return (
    <div className={classes("receipt content-shell")}>
      <span className={classes("success-icon")}>
        <CheckCheck size={32} />
      </span>
      <Eyebrow>Pengiriman demo berhasil</Eyebrow>
      <h1>Aduan Anda telah diterima.</h1>
      <p>
        Terima kasih sudah menyusun cerita Anda.
        <br />
        Simpan informasi berikut untuk membuka aduan kembali pada sesi demo ini.
      </p>
      <div className={classes("credential-card")}>
        <label>
          Nomor referensi<strong>{report.reference}</strong>
        </label>
        <hr />
        <label>
          Kode pemulihan
          <div className={classes("code-row")}>
            <code>{show ? report.code : "•••• •••• •••• ••••"}</code>
            <button
              className={classes("icon")}
              aria-label={show ? "Sembunyikan kode" : "Tampilkan kode"}
              onClick={() => setShow(!show)}
            >
              {show ? <EyeOff size={19} /> : <Eye size={19} />}
            </button>
          </div>
        </label>
        <button className={classes("full")} onClick={copy}>
          <Copy size={16} />
          Salin informasi akses
        </button>
      </div>
      <div className={classes("soft-note")}>
        <LockKeyhole size={18} />
        <span>
          Kode adalah rahasia akses, berbeda dari nomor referensi. Simpan di tempat yang
          hanya dapat Anda akses. Aduan demo ini tersimpan di perangkat Anda; buka lagi
dengan nomor referensi dan kode.
        </span>
      </div>
      <button
        className={classes("primary")}
        onClick={() => nav("/user/aduan/" + report.reference)}
      >
        Lihat status aduan <ArrowRight size={17} />
      </button>
      <p className={classes("demo-caption")}>
        Data fiktif. Belum diteruskan ke lembaga atau petugas nyata.
      </p>
    </div>
  );
}
