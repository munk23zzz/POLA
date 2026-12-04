import { type Complaint } from "@/entities/complaint/model/types";
import { classes } from "@/shared/styles/classes";
export function SupplementPanel({ c }: { c: Complaint }) {
  return (
    <section className={classes("staff-pane")}>
      <h2>Informasi tambahan</h2>
      {c.request && (
        <p className={classes("staff-source")}>
          Permintaan kelengkapan:{" "}
          {c.request.cancelled
            ? "dibatalkan karena status aduan berubah; jawaban tidak diminta"
            : c.request.answered
              ? "sudah dijawab pelapor"
              : "menunggu jawaban pelapor"}{" "}
          · {c.request.questions.length} pertanyaan.
        </p>
      )}
      {c.request && !c.request.answered && !c.request.cancelled && (
        <div className={classes("staff-uncertainty")}>
          <h3>Menunggu jawaban pelapor</h3>
          <ul>
            {c.request.questions.map((q, i) => (
              <li key={i}>{q}</li>
            ))}
          </ul>
        </div>
      )}
      {c.responses?.map((r, i) => (
        <article className={classes("staff-answer")} key={i}>
          <small>{r.date}</small>
          {r.questions.map((q, j) => (
            <div key={j}>
              <h3>{q}</h3>
              <p>{r.answers[j]}</p>
            </div>
          ))}
        </article>
      ))}
      {c.supplements?.map((r, i) => (
        <article className={classes("staff-answer")} key={i}>
          <small>{r.date}</small>
          <h3>Perkiraan waktu</h3>
          <p>{r.time}</p>
          <h3>Lokasi layanan</h3>
          <p>{r.location}</p>
        </article>
      ))}
      {!c.responses?.length && !c.supplements?.length && (
        <p>Belum ada jawaban tambahan. Cerita awal tetap disimpan terpisah.</p>
      )}
    </section>
  );
}
