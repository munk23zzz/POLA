import { classes } from "@/shared/styles/classes";
import React, { useEffect } from "react";
export function Field({
  label,
  value,
  onChange,
  area = false,
  error,
  optional = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  area?: boolean;
  error?: string;
  optional?: boolean;
}) {
  const id = React.useId();
  useEffect(() => {
    if (error) document.getElementById(id)?.focus();
  }, [error, id]);
  return (
    <label className={classes("field")} htmlFor={id}>
      {label}
      {optional && <span> · opsional</span>}
      {area ? (
        <textarea
          id={id}
          aria-label={label}
          value={value}
          maxLength={10000}
          rows={5}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? id + "-error" : undefined}
        />
      ) : (
        <input
          id={id}
          aria-label={label}
          value={value}
          maxLength={500}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? id + "-error" : undefined}
        />
      )}
      {error && (
        <small id={id + "-error"} className={classes("error-text")}>
          {error}
        </small>
      )}
    </label>
  );
}
