import { create } from 'zustand';

export type QuizState = 'idle' | 'loading' | 'question' | 'answering' | 'feedback' | 'result';

export interface QuizStore {
  state: QuizState;
  currentIndex: number;
  selectedIds: string[];
  correct: boolean | null;
  totalXP: number;
  streak: number;
  maxStreak: number;
  correctCount: number;
  perfectRun: boolean;
  setState: (s: QuizState) => void;
  setCurrentIndex: (i: number) => void;
  setSelectedIds: (ids: string[]) => void;
  setCorrect: (c: boolean | null) => void;
  addXP: (n: number) => void;
  advanceStreak: () => void;
  resetStreak: () => void;
  addCorrect: () => void;
  setPerfectRun: (v: boolean) => void;
  reset: () => void;
}

const initialState = {
  state: 'idle' as QuizState,
  currentIndex: 0,
  selectedIds: [] as string[],
  correct: null as boolean | null,
  totalXP: 0,
  streak: 0,
  maxStreak: 0,
  correctCount: 0,
  perfectRun: false,
};

export const useQuizStore = create<QuizStore>((set) => ({
  ...initialState,
  setState: (state) => set({ state }),
  setCurrentIndex: (currentIndex) => set({ currentIndex }),
  setSelectedIds: (selectedIds) => set({ selectedIds }),
  setCorrect: (correct) => set({ correct }),
  addXP: (n) => set((s) => ({ totalXP: s.totalXP + n })),
  advanceStreak: () =>
    set((s) => {
      const next = s.streak + 1;
      return { streak: next, maxStreak: Math.max(s.maxStreak, next) };
    }),
  resetStreak: () => set({ streak: 0 }),
  addCorrect: () => set((s) => ({ correctCount: s.correctCount + 1 })),
  setPerfectRun: (perfectRun) => set({ perfectRun }),
  reset: () => set(initialState),
}));
