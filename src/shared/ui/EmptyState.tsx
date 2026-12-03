import { classes } from "@/shared/styles/classes";
import { LockKeyhole } from "lucide-react";
import { NavLink } from "react-router-dom";
export function Simple({
  title,
  text,
  action,
  to,
}: {
  title: string;
  text: string;
  action: string;
  to: string;
}) {
  return (
    <div className={classes("content-shell narrow simple")}>
      <LockKeyhole size={35} />
      <h1>{title}</h1>
      <p>{text}</p>
      <NavLink className={classes("button primary")} to={to}>
        {action}
      </NavLink>
    </div>
  );
}
