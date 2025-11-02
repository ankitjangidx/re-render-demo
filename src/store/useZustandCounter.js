import { create } from 'zustand';

// Two counters to demonstrate selector-based re-rendering
export const useZustandCounter = create((set) => ({
  countA: 0,
  countB: 0,
  incA: () => set((s) => ({ countA: s.countA + 1 })),
  incB: () => set((s) => ({ countB: s.countB + 1 })),
  reset: () => set({ countA: 0, countB: 0 }),
}));
