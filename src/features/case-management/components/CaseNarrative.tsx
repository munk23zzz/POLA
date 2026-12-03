import { type Complaint } from "@/entities/complaint/model/types";
import { classes } from "@/shared/styles/classes";
import { MessageCircle } from "lucide-react";
export function CaseNarrative({ c }: { c: Complaint }) {
  return (
    <section className={classes("staff-pane")}>
      <div className={classes("staff-section-title")}>
        <MessageCircle size={19} />
        <h2>Cerita pelapor</h2>
      </div>
      <p className={classes("staff-source")}>
        N-001 · Narasi yang dikonfirmasi pelapor · Bukan temuan terverifikasi
      </p>
      <blockquote>{c.draft.story}</blockquote>
      <div className={classes("staff-facts")}>
        <div>
          <small>Waktu kejadian</small>
          <p>{c.draft.time || "Belum diketahui"}</p>
        </div>
        <div>
          <small>Lokasi umum</small>
          <p>{c.draft.location || "Belum diketahui"}</p>
        </div>
        <div>
          <small>Hubungan dengan kejadian</small>
          <p>{c.draft.role || "Belum disampaikan"}</p>
        </div>
        <div>
          <small>Penanggung jawab</small>
          <p>Nadia · Petugas demo</p>
        </div>
      </div>
      <div className={classes("staff-uncertainty")}>
        <h3>Catatan untuk review</h3>
        <p>
          Narasi ini merupakan laporan pelapor. Periksa sumber sebelum membuat kesimpulan.
          Jika waktu, pihak, atau bukti belum diketahui, pertahankan ketidakpastiannya.
        </p>
      </div>
      <details className={classes("staff-transcript")}>
        <summary>
          Percakapan yang disetujui untuk disertakan ({c.draft.messages.length})
        </summary>
        {c.draft.messages.length ? (
          c.draft.messages.map((m, i) => (
            <div key={i}>
              <strong>{m.role === "user" ? "Pelapor" : "Asisten AI demo"}</strong>
              <p>{m.text}</p>
            </div>
          ))
        ) : (
          <p>Tidak ada transkrip yang disertakan.</p>
        )}
      </details>
    </section>
  );
}
