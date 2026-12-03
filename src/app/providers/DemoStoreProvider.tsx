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

/* Data demo disimpan di localStorage agar aduan yang baru dikirim tidak
   hilang saat halaman dimuat ulang. Hanya data sintetis yang boleh lewat
   sini; foto (blob URL) tidak disimpan karena tidak valid antar-sesi. */
const STORE_KEY = "pola-demo-store-v1";
type Persisted = ReturnType<typeof initialDemoState>;
function loadState(): Persisted {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return initialDemoState();
    const parsed = JSON.parse(raw) as Pick<Persisted, "reports">;
    return {
      ...initialDemoState(),
      reports: (parsed.reports ?? []).map((r) => ({ ...r, photos: [] })),
    };
  } catch {
    return initialDemoState();
  }
}
function useStore() {
  const [state, dispatch] = useReducer(demoReducer, undefined, loadState);
  useEffect(() => {
    try {
      // Hanya daftar aduan yang disimpan. Draf percakapan sengaja tidak
      // dipersistensi: memuat ulang berarti memulai cerita bersih.
      localStorage.setItem(
        STORE_KEY,
        JSON.stringify({
          reports: state.reports.slice(-30).map((r) => ({ ...r, photos: [] })),
        }),
      );
    } catch {
      /* penyimpanan bisa diblokir; demo tetap berjalan di memori */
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
