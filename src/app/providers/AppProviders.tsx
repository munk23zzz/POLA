import { WorkspaceProvider } from "./WorkspaceProvider";
import { fresh } from "@/entities/complaint/model/draft";
import { type Complaint } from "@/entities/complaint/model/types";
import { useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { DemoStoreProvider, useDemoStore } from "./DemoStoreProvider";
import { SessionProvider, useSessionState } from "./SessionProvider";

import { useRef, createContext, useContext } from "react";
function useController() {
  useEffect(() => {
    const pointer = () => {
      document.documentElement.dataset.input = "pointer";
    };
    const keyboard = () => {
      document.documentElement.dataset.input = "keyboard";
    };
    document.documentElement.dataset.input = "keyboard";
    window.addEventListener("pointerdown", pointer, true);
    window.addEventListener("keydown", keyboard, true);
    return () => {
      window.removeEventListener("pointerdown", pointer, true);
      window.removeEventListener("keydown", keyboard, true);
    };
  }, []);
  const { draft, setDraft, reports, setReports, received, setReceived } = useDemoStore();
  const { access, setAccess, staffEnabled, setStaffEnabled } = useSessionState();
  const [toast, setToast] = useState("");
  const [confirm, setConfirm] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const nav = useNavigate();
  const loc = useLocation();

  const notify = (s: string) => setToast(s);
  useEffect(() => {
    if (toast) {
      const t = setTimeout(() => setToast(""), 4000);
      return () => clearTimeout(t);
    }
  }, [toast]);
  const lastFocusPath = useRef(loc.pathname);
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
    setMenuOpen(false);
    // Fokus hanya dipindah saat rute BENAR-BENAR berubah. Pada muat pertama
    // Tab pertama harus skip link, bukan judul.
    if (lastFocusPath.current !== loc.pathname) {
      lastFocusPath.current = loc.pathname;
      const heading = document.querySelector<HTMLElement>("#main h1, #main h2");
      heading?.setAttribute("tabindex", "-1");
      heading?.focus({ preventScroll: true });
    }
    const titles: [RegExp, string][] = [
      [/^\/user\/aduan\//, "Status aduan · POLA"],
      [/^\/user\/chat/, "Percakapan · POLA"],
      [/^\/user\/lapor\/formulir/, "Formulir aduan · POLA"],
      [/^\/user\/lapor\/tinjau/, "Tinjau aduan · POLA"],
      [/^\/user\/riwayat/, "Riwayat aduan · POLA"],
      [/^\/user\/bantuan/, "Bantuan · POLA"],
      [/^\/user\/cara-melapor/, "Cara melapor · POLA"],
      [/^\/user\/sesi-berakhir/, "Sesi berakhir · POLA"],
      [/^\/user\/informasi-umum/, "Informasi umum · POLA"],
      [/^\/petugas\/audit/, "Audit · POLA Petugas"],
      [/^\/petugas\/sop/, "SOP · POLA Petugas"],
      [/^\/petugas\/penugasan/, "Penugasan · POLA Petugas"],
      [/^\/petugas\/intelijen/, "Intelijen agregat · POLA Petugas"],
      [/^\/petugas\/temuan/, "Review temuan · POLA Petugas"],
      [/^\/petugas\/pengguna/, "Halaman tidak tersedia · POLA Petugas"],
      [/^\/petugas\/pengaturan/, "Halaman tidak tersedia · POLA Petugas"],
      [/^\/petugas\/aduan\/[^/]+\/analisis/, "Analisis aduan · POLA Petugas"],
      [/^\/petugas\/aduan\/[^/]+\/bukti/, "Bukti aduan · POLA Petugas"],
      [/^\/petugas\/aduan\/[^/]+/, "Detail aduan · POLA Petugas"],
      [/^\/petugas/, "Antrean aduan · POLA Petugas"],
    ];
    document.title =
      titles.find(([re]) => re.test(loc.pathname))?.[1] ??
      (/^\/(petugas|admin)(\/|$)/.test(loc.pathname)
        ? "POLA Petugas — Workspace Petugas"
        : "POLA — Portal Pelapor");
  }, [loc.pathname]);
  function exit() {
    try {
      localStorage.removeItem("pola-demo-store-v1");
    } catch {
      /* diabaikan */
    }
    draft.photos.forEach((p) => URL.revokeObjectURL(p.url));
    setDraft(fresh());
    setReports([]);
    setAccess(null);
    setReceived(null);
    setConfirm(false);
    setToast("");
    if (location.protocol === "file:") {
      location.hash = "/user/informasi-umum";
      location.reload();
    } else window.location.replace(import.meta.env.BASE_URL + "user/informasi-umum");
  }
  function lock() {
    setAccess(null);
    setReceived(null);
    nav("/user/riwayat", { replace: true });
  }
  function submit(c: Complaint) {
    setReports((r) =>
      r.some((existing) => existing.reference === c.reference) ? r : [...r, c],
    );
    setReceived(c);
    setAccess(c.reference);
    setDraft(fresh());
    nav("/user/lapor/diterima");
  }
  const current = reports.find((c) => c.reference === access);
  const isStaff = /^\/(petugas|admin)(\/|$)/.test(loc.pathname);
  const neutral = loc.pathname === "/user/informasi-umum";
  return {
    draft,
    setDraft,
    reports,
    setReports,
    staffEnabled,
    setStaffEnabled,
    access,
    setAccess,
    received,
    setReceived,
    notify,
    setConfirm,
    submit,
    confirm,
    toast,
    menuOpen,
    setMenuOpen,
    lock,
    exit,
    isStaff,
    neutral,
  };
}
const ControllerContext = createContext<ReturnType<typeof useController> | null>(null);
function ControllerProvider({ children }: { children: ReactNode }) {
  const value = useController();
  return (
    <ControllerContext.Provider value={value}>{children}</ControllerContext.Provider>
  );
}
export function useAppController() {
  const value = useContext(ControllerContext);
  if (!value) throw new Error("AppProviders is required");
  return value;
}

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <DemoStoreProvider>
      <SessionProvider>
        <WorkspaceProvider>
          <ControllerProvider>{children}</ControllerProvider>
        </WorkspaceProvider>
      </SessionProvider>
    </DemoStoreProvider>
  );
}
