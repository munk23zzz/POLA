import { classes } from "@/shared/styles/classes";
import { PageTitle } from "@/shared/ui/PageTitle";
import { Plus } from "lucide-react";
import { faqs } from "../content/help-content";
export function Help() {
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
    </div>
  );
}
