import { classes } from "@/shared/styles/classes";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
export function StaffDemoEntryPage({ enter }: { enter: () => void }) {
  return (
    <div className={classes("staff-entry")}>
      <span className={classes("staff-entry-icon")}>
        <ShieldCheck size={32} />
      </span>
      <p>Workspace petugas</p>
      <h1>
        Di balik setiap aduan,
        <br />
        ada langkah yang berarti.
      </h1>
      <p>
        Antrean, cerita, dan tindak lanjut tersusun dalam satu ruang kerja yang dapat
        ditelusuri.
      </p>
      <div className={classes("staff-entry-person")}>
        <span>NA</span>
        <div>
          <strong>Nadia Anindita</strong>
          <small>Unit pendampingan</small>
        </div>
      </div>
      <button className={classes("primary")} onClick={enter}>
        Masuk ke ruang petugas
        <ArrowUpRight size={17} />
      </button>
      <small>
        Pintu masuk ini berlaku untuk tab ini dan bukan autentikasi produksi.
      </small>
    </div>
  );
}
