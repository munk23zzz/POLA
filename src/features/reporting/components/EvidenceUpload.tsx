import { type Draft } from "@/entities/complaint/model/types";
import { photoError } from "@/entities/complaint/model/validation";
import { classes } from "@/shared/styles/classes";
import { ImagePlus, X } from "lucide-react";
import { useRef, useState } from "react";
export function Upload({
  draft,
  setDraft,
}: {
  draft: Draft;
  setDraft: (d: Draft) => void;
}) {
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className={classes("upload")}>
      <input
        ref={input}
        className={classes("sr-only")}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        aria-label="Pilih foto bukti"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          const err = photoError(f, draft.photos.length);
          setError(err);
          if (!err)
            setDraft({
              ...draft,
              photos: [
                ...draft.photos,
                {
                  id: crypto.randomUUID(),
                  name: f.name,
                  size: f.size,
                  url: URL.createObjectURL(f),
                },
              ],
            });
          e.target.value = "";
        }}
      />
      <button
        type="button"
        className={classes("quiet")}
        onClick={() => input.current?.click()}
      >
        <ImagePlus size={17} />
        Tambah foto opsional
      </button>
      <small>JPEG, PNG, WebP · Maks. 5 foto, 10 MB/foto · Pratinjau lokal sebelum dikirim</small>
      {error && (
        <p className={classes("error")} role="alert">
          {error}
        </p>
      )}
      <div className={classes("photos")}>
        {draft.photos.map((p) => (
          <div key={p.id}>
            <img src={p.url} alt={"Preview " + p.name} />
            <span>{p.name}</span>
            <button
              type="button"
              className={classes("icon")}
              aria-label={"Hapus foto " + p.name}
              onClick={() => {
                URL.revokeObjectURL(p.url);
                setDraft({
                  ...draft,
                  photos: draft.photos.filter((x) => x.id !== p.id),
                });
              }}
            >
              <X size={15} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
