import { classes } from "@/shared/styles/classes";
import { type ReactNode } from "react";
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <div className={classes("eyebrow")}>
      <span />
      {children}
    </div>
  );
}
