import { create } from "zustand";

export const useRouteStore = create((set) => ({
  from: "",
  to: "",
  routeCoords: [],
  greenScore: 0,
  routeMeta: null, // 👈 FULL backend response

  setFrom: (from: string) => set({ from }),
  setTo: (to: string) => set({ to }),

  setRouteData: (coords: any[], greenScore: number, meta: any) =>
    set({
      routeCoords: coords,
      greenScore,
      routeMeta: meta,
    }),
}));
