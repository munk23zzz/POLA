import { classes } from "@/shared/styles/classes";
import React, { type ReactNode } from "react";
export class Boundary extends React.Component<
  { children: ReactNode },
  { error: boolean }
> {
  state = { error: false };
  static getDerivedStateFromError() {
    return { error: true };
  }
  render() {
    return this.state.error ? (
      <div className={classes("simple")}>
        <h1>Halaman belum dapat ditampilkan.</h1>
        <p>Muat ulang halaman untuk mencoba lagi.</p>
        <button onClick={() => location.reload()}>Muat ulang</button>
        <button onClick={() => location.replace(import.meta.env.BASE_URL + "user/informasi-umum")}>
          Keluar Cepat
        </button>
      </div>
    ) : (
      this.props.children
    );
  }
}
