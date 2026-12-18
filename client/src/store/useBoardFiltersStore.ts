import { create } from "zustand";

type BoardFiltersState = {
  hideDone: boolean;
  setHideDone: (value: boolean) => void;
};

export const useBoardFiltersStore = create<BoardFiltersState>((set) => ({
  hideDone: false,
  setHideDone: (value) => set({ hideDone: value }),
}));
