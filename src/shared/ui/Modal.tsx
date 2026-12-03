import { classes } from "@/shared/styles/classes";
import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
export function Modal({
  title,
  children,
  close,
}: {
  title: string;
  children: ReactNode;
  close: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prior = document.activeElement as HTMLElement;
    const animate =
      document.documentElement.dataset.input === "pointer" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const motion = animate
      ? ref.current?.animate(
          [
            { opacity: 0, transform: "scale(.96)" },
            { opacity: 1, transform: "scale(1)" },
          ],
          { duration: 250, easing: "cubic-bezier(.23,1,.32,1)" },
        )
      : undefined;

    ref.current?.querySelector<HTMLElement>("button,input")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab") {
        const a = Array.from(
          ref.current?.querySelectorAll<HTMLElement>("button,input,a[href]") || [],
        );
        if (e.shiftKey && document.activeElement === a[0]) {
          e.preventDefault();
          a.at(-1)?.focus();
        }
        if (!e.shiftKey && document.activeElement === a.at(-1)) {
          e.preventDefault();
          a[0]?.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      motion?.cancel();
      document.removeEventListener("keydown", onKey);
      prior?.focus();
    };
  }, []);
  return (
    <div className={classes("modal-wrap")}>
      <section
        role="dialog"
        aria-modal="true"
        aria-label={title}
        ref={ref}
        className={classes("modal")}
      >
        <div className={classes("section-line")}>
          <h2>{title}</h2>
          <button className={classes("icon")} aria-label="Tutup dialog" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}
