import { classes } from "@/shared/styles/classes";
export function Badge({ status }: { status: string }) {
  return (
    <span
      className={classes(
        "staff-badge " +
          (status === "Perlu dilengkapi" ? "amber" : status === "Ditutup" ? "green" : ""),
      )}
    >
      {status}
    </span>
  );
}
