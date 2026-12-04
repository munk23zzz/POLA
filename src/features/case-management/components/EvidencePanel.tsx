import ui from "@/features/administration/Workspace.module.css";
import { type Complaint } from "@/entities/complaint/model/types";
import { classes } from "@/shared/styles/classes";
import { FileText } from "lucide-react";
export function EvidencePanel({ c }: { c: Complaint }) {
  return (
    <section className={classes("staff-pane")}>
      <h2>Lampiran pelapor</h2>
      <p className={classes("staff-source")}>
        Preview lokal. Metadata, keaslian, hash, dan dukungan klaim belum diverifikasi.
      </p>
      {c.reference === "POLA-2026" && (
        <article className={ui.panel}>
          <span className={ui.source}>
            E-001 v1 · Transkripsi pesan · Bukan berkas pelapor
          </span>
          <h3>Pesan yang dilaporkan</h3>
          <blockquote>“Saya akan datang lagi.”</blockquote>
          <p>
            Teks pesan yang dilaporkan. Identitas pengirim, waktu, dan konteks
            belum diverifikasi. Kutipan ini tidak membuktikan kapan kunjungan terjadi.
          </p>
          <details>
            <summary>Metadata sumber</summary>
            <dl>
              <dt>Jenis</dt>
              <dd>Transkripsi pesan</dd>
              <dt>Versi</dt>
              <dd>1 · immutable fixture</dd>
              <dt>Verifikasi</dt>
              <dd>Belum diverifikasi; hash tidak dihitung</dd>
            </dl>
          </details>
        </article>
      )}
      {c.draft.photos.length ? (
        <div className={classes("staff-evidence")}>
          <h3 className={classes("staff-source")}>
            Foto terlampir · belum diperiksa · terpisah dari E-001
          </h3>
          {c.draft.photos.map((p, i) => (
            <figure key={p.id}>
              <img src={p.url} alt={"Lampiran " + p.name} />
              <figcaption>
                <strong>E-{String(i + 1).padStart(3, "0")} · v1</strong>
                <span>{p.name}</span>
                <small>{Math.ceil(p.size / 1024)} KB · Belum diverifikasi</small>
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <div className={classes("staff-empty")}>
          <FileText size={32} />
          <h3>Belum ada lampiran</h3>
          <p>
            Bukti bukan syarat untuk menerima cerita. Jangan menyimpulkan aduan tidak
            benar karena belum ada lampiran.
          </p>
        </div>
      )}
    </section>
  );
}
