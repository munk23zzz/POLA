import { fresh } from "@/entities/complaint/model/draft";
import type { Complaint, Draft } from "@/entities/complaint/model/types";
import { fixture, staffFixtures, extendedFixtures } from "./fixtures/complaints";
export type DemoState = {
  draft: Draft;
  reports: Complaint[];
  received: Complaint | null;
};
export type Update<T> = T | ((previous: T) => T);
export type DemoAction =
  | { type: "draft"; value: Update<Draft> }
  | { type: "reports"; value: Update<Complaint[]> }
  | { type: "received"; value: Update<Complaint | null> };
export const initialDemoState = (): DemoState => ({
  draft: fresh(),
  reports: [fixture(), ...staffFixtures(), ...extendedFixtures()],
  received: null,
});
function resolve<T>(previous: T, value: Update<T>): T {
  return typeof value === "function" ? (value as (p: T) => T)(previous) : value;
}
export function demoReducer(state: DemoState, action: DemoAction): DemoState {
  switch (action.type) {
    case "draft":
      return { ...state, draft: resolve(state.draft, action.value) };
    case "reports":
      return { ...state, reports: resolve(state.reports, action.value) };
    case "received":
      return { ...state, received: resolve(state.received, action.value) };
  }
}
