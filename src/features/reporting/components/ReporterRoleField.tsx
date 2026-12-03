import { type Draft } from "@/entities/complaint/model/types";
import { classes } from "@/shared/styles/classes";
export function RoleField({
  draft,
  setDraft,
  error,
}: {
  draft: Draft;
  setDraft: (d: Draft) => void;
  error?: string;
}) {
  return (
    <label className={classes("field")}>
      Anda mengirim aduan sebagai <span> · opsional</span>
      <select
        value={draft.role}
        onChange={(e) => setDraft({ ...draft, role: e.target.value })}
        aria-invalid={!!error}
      >
        <option value="">Pilih hubungan dengan kejadian</option>
        {["Korban", "Pendamping", "Keluarga", "Saksi", "Lainnya"].map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select>
      {error && <small className={classes("error-text")}>{error}</small>}
    </label>
  );
}
