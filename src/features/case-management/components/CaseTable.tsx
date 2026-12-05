import { type Complaint } from "@/entities/complaint/model/types";
import { Badge } from "@/entities/complaint/ui/ComplaintStatusBadge";
import { classes } from "@/shared/styles/classes";
import { ArrowUpRight } from "lucide-react";
import { NavLink } from "react-router-dom";

export function CaseTable({ visible }: { visible: Complaint[] }) {
  return (
    <>
      <div className={classes("staff-table-wrap")}>
        <table>
          <thead>
            <tr>
              <th>Aduan</th>
              <th>Status</th>
              <th>Bukti &amp; kelengkapan</th>
              <th>Penanggung jawab</th>
              <th>
                <span className={classes("sr-only")}>Aksi</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {visible.map((r) => (
              <tr key={r.reference}>
                <td>
                  <strong>{r.reference}</strong>
                  <p>{r.draft.story}</p>
                </td>
                <td>
                  <Badge status={r.status} />
                </td>
                <td>
                  {(() => {
                    const photos = r.draft.photos.length;
                    const extra =
                      (r.responses?.length || 0) + (r.supplements?.length || 0);
                    if (!photos && !extra) {
                      return <span className={classes("staff-none")}>Tanpa bukti</span>;
                    }
                    return (
                      <>
                        <span>{photos ? `${photos} foto` : "Tanpa foto"}</span>
                        <small>
                          {extra ? `${extra} kelengkapan` : "Tanpa kelengkapan"}
                        </small>
                      </>
                    );
                  })()}
                </td>
                <td>
                  <span className={classes("staff-owner")}>
                    {(r.assignee ?? "Nadia").slice(0, 2).toUpperCase()}
                  </span>{" "}
                  {r.assignee ?? "Nadia"}
                </td>
                <td>
                  <NavLink
                    className={classes("staff-open")}
                    to={"/petugas/aduan/" + r.reference}
                    aria-label={"Tinjau " + r.reference}
                  >
                    Tinjau <ArrowUpRight size={15} />
                  </NavLink>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className={classes("staff-cards")} aria-label="Antrean aduan">
        {visible.map((r) => {
          const photos = r.draft.photos.length;
          const extra = (r.responses?.length || 0) + (r.supplements?.length || 0);
          return (
            <li key={r.reference} className={classes("staff-card")}>
              <div className={classes("staff-card-top")}>
                <strong className={classes("staff-card-ref")}>{r.reference}</strong>
                <Badge status={r.status} />
              </div>
              <p className={classes("staff-card-story")}>{r.draft.story}</p>
              <div className={classes("staff-card-meta")}>
                <span className={classes("staff-card-owner")}>
                  <span className={classes("staff-owner")}>
                    {(r.assignee ?? "Nadia").slice(0, 2).toUpperCase()}
                  </span>
                  {r.assignee ?? "Nadia"}
                </span>
                <span className={classes("staff-card-evidence")}>
                  {photos ? `${photos} foto` : "Tanpa foto"} ·{" "}
                  {extra ? `${extra} kelengkapan` : "Tanpa kelengkapan"}
                </span>
              </div>
              <NavLink
                className={classes("staff-card-action")}
                to={"/petugas/aduan/" + r.reference}
                aria-label={"Tinjau " + r.reference}
              >
                Tinjau <ArrowUpRight size={16} />
              </NavLink>
            </li>
          );
        })}
      </ul>
    </>
  );
}
