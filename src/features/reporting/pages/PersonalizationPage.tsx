import { Bot, Flower2, HeartHandshake, Cat, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSessionState } from "@/app/providers/SessionProvider";
import s from "@/features/administration/Workspace.module.css";
import r from "@/features/reporting/styles/Reporting.module.css";
import { Eyebrow } from "@/shared/ui/Eyebrow";
export function PersonalizationPage() {
  const { persona, setPersona, reduceMotion, setReduceMotion } = useSessionState();
  const nav = useNavigate();
  return (
    <div
      className={`${s.page} ${r["personal-page"]}`}
      style={{ maxWidth: 1100, paddingTop: 64 }}
    >
      <Eyebrow>Ruang cerita Anda</Eyebrow>
      <h1>Pilih teman visual untuk bercerita.</h1>
      <p className={s.intro}>
        Pilih tampilan yang terasa nyaman. Semua pilihan menggunakan asisten demo yang
        sama; bukan manusia atau tenaga profesional.
      </p>
      <div className={s.personaGrid}>
        {[
          { name: "Standar", Icon: HeartHandshake },
          { name: "Ilustrasi", Icon: Flower2 },
          { name: "Robot", Icon: Bot },
          { name: "Hewan", Icon: Cat },
        ].map(({ name, Icon }) => (
          <button
            key={name}
            className={s.persona}
            aria-pressed={persona === name}
            onClick={() => setPersona(name)}
          >
            <Icon />
            {name}
            {persona === name && <small>Dipilih</small>}
          </button>
        ))}
      </div>
      <label style={{ display: "flex", alignItems: "center" }}>
        <input
          type="checkbox"
          checked={reduceMotion}
          onChange={(e) => setReduceMotion(e.target.checked)}
        />
        Kurangi gerakan antarmuka
      </label>
      <p className={`${s.note} ${r["personal-note"]}`}>
        Boleh melewati langkah ini. Cerita tetap milik Anda dan belum menjadi aduan
        sebelum Anda meninjau serta mengirimnya.
      </p>
      <div className={s.controls}>
        <button className={s.primary} onClick={() => nav("/user/chat")}>
          Lanjut bercerita <ArrowRight size={16} />
        </button>
        <button
          onClick={() => {
            setPersona("Standar");
            nav("/user/chat");
          }}
        >
          Lewati personalisasi
        </button>
      </div>
    </div>
  );
}
