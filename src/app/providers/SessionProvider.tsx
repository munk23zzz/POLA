import type { DemoRole } from "@/entities/complaint/model/workspace";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useNavigate } from "react-router-dom";
import { useDemoStore } from "./DemoStoreProvider";
function useSession() {
  const [reduceMotion, setReduceMotion] = useState(false);
  useEffect(() => {
    document.documentElement.dataset.reduceMotion = String(reduceMotion);
  }, [reduceMotion]);
  const [persona, setPersona] = useState("Standar");
  // Sesi demo staf bertahan saat halaman dimuat ulang (demo, bukan auth nyata).
  const [staffEnabled, setStaffEnabled] = useState(
    () => sessionStorage.getItem("pola-staff") === "1",
  );
  useEffect(() => {
    try {
      if (staffEnabled) sessionStorage.setItem("pola-staff", "1");
      else sessionStorage.removeItem("pola-staff");
    } catch {
      /* diabaikan */
    }
  }, [staffEnabled]);

  const [role, setRole] = useState<DemoRole>(
    () => (sessionStorage.getItem("pola-staff-role") as DemoRole) || "petugas",
  );
  useEffect(() => {
    try {
      if (staffEnabled) sessionStorage.setItem("pola-staff-role", role);
    } catch {
      /* diabaikan */
    }
  }, [role, staffEnabled]);
  const [access, setAccess] = useState<string | null>(null);
  const { setReceived } = useDemoStore();
  const nav = useNavigate();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (!access) return;
    const reset = () => {
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(
        () => {
          try {
            sessionStorage.setItem("pola-expired", "1");
          } catch {
            /* storage bisa diblokir */
          }
          setAccess(null);
          setReceived(null);
          nav("/user/sesi-berakhir", { replace: true });
        },
        15 * 60 * 1000,
      );
    };
    reset();
    window.addEventListener("pointerdown", reset);
    window.addEventListener("keydown", reset);
    return () => {
      if (timer.current) clearTimeout(timer.current);
      window.removeEventListener("pointerdown", reset);
      window.removeEventListener("keydown", reset);
    };
  }, [access, nav, setReceived]);
  return {
    role,
    setRole,
    reduceMotion,
    setReduceMotion,
    persona,
    setPersona,
    staffEnabled,
    setStaffEnabled,
    access,
    setAccess,
  };
}
const Context = createContext<ReturnType<typeof useSession> | null>(null);
export function SessionProvider({ children }: { children: ReactNode }) {
  const value = useSession();
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useSessionState() {
  const value = useContext(Context);
  if (!value) throw Error("SessionProvider is required");
  return value;
}
