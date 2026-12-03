import { demoReducer, initialDemoState, type Update } from "@/demo/demo-reducer";
import type { Complaint, Draft } from "@/entities/complaint/model/types";
import {
  createContext,
  useCallback,
  useContext,
  useReducer,
  type ReactNode,
} from "react";
function useStore() {
  const [state, dispatch] = useReducer(demoReducer, undefined, initialDemoState);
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
