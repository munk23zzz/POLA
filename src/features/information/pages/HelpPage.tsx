import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { classes } from "@/shared/styles/classes";
import { PageTitle } from "@/shared/ui/PageTitle";
import { Plus } from "lucide-react";
import { faqs } from "../content/help-content";
export function Help() {
  const nav = useNavigate();
  return (
    <div className={classes("content-shell narrow")}>
      <PageTitle
        label="Bantuan & privasi"
        title="Pahami setiap langkahnya."
        description="Informasi yang jelas membantu Anda menentukan apa yang ingin dilakukan."
      />
      <div className={classes("faq-list")}>
        {faqs.map(([q, a]) => (
          <details key={q}>
            <summary>
              {q}
              <Plus size={18} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
      <section className={classes("support-card")}>
        <h2>Masih ada yang ingin ditanyakan?</h2>
        <p>
          Tanyakan langsung lewat percakapan — asisten demo akan membantu menyusun cerita,
          dan Anda tetap yang memutuskan untuk mengirim.
        </p>
        <div className={classes("actions")}>
          <button className={classes("primary")} onClick={() => nav("/user/chat")}>
            Tanya asisten <ArrowRight size={16} />
          </button>
          <button onClick={() => nav("/user/cara-melapor")}>Baca cara melapor</button>
        </div>
      </section>
    </div>
  );
}
