import { demoReducer, initialDemoState, type Update } from "@/demo/demo-reducer";
import type { Complaint, Draft } from "@/entities/complaint/model/types";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  type ReactNode,
} from "react";

/* Aduan yang sudah dikirim tetap tersedia setelah halaman dimuat ulang.
   Hanya daftar aduan yang disimpan; draf percakapan tidak. Foto (blob URL)
   tidak valid antar-sesi sehingga tidak ikut disimpan. */
const STORE_KEY = "pola-demo-store-v1";
type Persisted = ReturnType<typeof initialDemoState>;
function loadState(): Persisted {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return initialDemoState();
    const parsed = JSON.parse(raw) as Pick<Persisted, "reports">;
    const base = initialDemoState();
    const saved = (parsed.reports ?? []).filter(
      (r) => !base.reports.some((seed) => seed.reference === r.reference),
    );
    return {
      ...base,
      reports: [...base.reports, ...saved.map((r) => ({ ...r, photos: [] }))],
    };
  } catch {
    return initialDemoState();
  }
}
const seedReferences = new Set(
  initialDemoState().reports.map((r) => r.reference),
);
function useStore() {
  const [state, dispatch] = useReducer(demoReducer, undefined, loadState);
  useEffect(() => {
    try {
      localStorage.setItem(
        STORE_KEY,
        JSON.stringify({
          reports: state.reports
            .filter((r) => !seedReferences.has(r.reference))
            .slice(-30)
            .map((r) => ({ ...r, photos: [] })),
        }),
      );
    } catch {
      /* penyimpanan bisa diblokir; aplikasi tetap berjalan di memori */
    }
  }, [state]);
  const setDraft = useCallback(
    (value: Update<Draft>) => dispatch({ type: "draft", value }),
    [],
  );
  const setReports = useCallback(
    (value: Update<Complaint[]>) => dispatch({ type: "reports", value }),
    [],
  );
  const setReceived = useCallback(
    (value: Update<Complaint | null>) => dispatch({ type: "received", value }),
    [],
  );
  return { ...state, setDraft, setReports, setReceived };
}
const Context = createContext<ReturnType<typeof useStore> | null>(null);
export function DemoStoreProvider({ children }: { children: ReactNode }) {
  const value = useStore();
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useDemoStore() {
  const value = useContext(Context);
  if (!value) throw Error("DemoStoreProvider is required");
  return value;
}
