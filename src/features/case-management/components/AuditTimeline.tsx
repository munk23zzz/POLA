import { type Complaint } from "@/entities/complaint/model/types";
import { classes } from "@/shared/styles/classes";
export function AuditTimeline({ c }: { c: Complaint }) {
  return (
    <section className={classes("staff-pane")}>
      <h2>Jejak tindakan</h2>
      <p className={classes("staff-source")}>
        Catatan internal tidak ditampilkan kepada pelapor.
      </p>
      {c.audit?.length ? (
        c.audit.map((a, i) => (
          <article className={classes("staff-audit")} key={i}>
            <span />
            <div>
              <small>
                {a.date} · {a.actor}
              </small>
              <h3>{a.title}</h3>
              <p>{a.note}</p>
            </div>
          </article>
        ))
      ) : (
        <p>Belum ada tindakan petugas pada sesi ini.</p>
      )}
      <h2 className={classes("staff-public-heading")}>Timeline yang dilihat pelapor</h2>
      {c.events.map((e, i) => (
        <article className={classes("staff-audit")} key={i}>
          <span />
          <div>
            <small>{e.date}</small>
            <h3>{e.title}</h3>
            <p>{e.detail}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
