import { type Complaint } from "@/entities/complaint/model/types";
import { classes } from "@/shared/styles/classes";
import { Search } from "lucide-react";
const statuses: Complaint["status"][] = [
  "Diterima",
  "Sedang diperiksa",
  "Perlu dilengkapi",
  "Dalam tindak lanjut",
  "Ditutup",
];
export function QueueFilters({
  query,
  setQuery,
  filter,
  setFilter,
}: {
  query: string;
  setQuery: (v: string) => void;
  filter: string;
  setFilter: (v: string) => void;
}) {
  return (
    <div className={classes("staff-filters")}>
      <label>
        <Search size={17} />
        <input
          aria-label="Cari aduan"
          placeholder="Cari referensi atau isi cerita…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      <select
        aria-label="Filter status"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option>Semua</option>
        {statuses.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>
    </div>
  );
}
