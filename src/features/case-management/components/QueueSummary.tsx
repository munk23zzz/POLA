import { type Complaint } from "@/entities/complaint/model/types";
import { classes } from "@/shared/styles/classes";

export function QueueSummary({
  reports,
  filter,
  setFilter,
}: {
  reports: Complaint[];
  filter: string;
  setFilter: (v: string) => void;
}) {
  return (
    <section className={classes("staff-metrics")} aria-label="Ringkasan antrean">
      {[
        ["Menunggu review", "Diterima", "Cerita baru & pelengkapan"],
        ["Sedang diperiksa", "Sedang diperiksa", "Review oleh petugas"],
        ["Menunggu pelapor", "Perlu dilengkapi", "Kelengkapan telah diminta"],
        ["Dalam tindak lanjut", "Dalam tindak lanjut", "Langkah berikutnya tercatat"],
      ].map(([label, status, sub]) => (
        <button
          key={status}
          onClick={() => setFilter(status)}
          aria-pressed={filter === status}
        >
          <span>{label}</span>
          <strong>
            {reports
              .filter((r) => r.status === status)
              .length.toString()
              .padStart(2, "0")}
          </strong>
          <small>{sub}</small>
        </button>
      ))}
    </section>
  );
}
