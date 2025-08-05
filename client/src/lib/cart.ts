import { create } from "zustand";
import { persist } from "zustand/middleware";

interface CartStore {
  sessionId: string;
  itemCount: number;
  setSessionId: (sessionId: string) => void;
  setItemCount: (count: number) => void;
  incrementItemCount: () => void;
  decrementItemCount: () => void;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      sessionId: `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      itemCount: 0,
      setSessionId: (sessionId: string) => set({ sessionId }),
      setItemCount: (count: number) => set({ itemCount: count }),
      incrementItemCount: () => set({ itemCount: get().itemCount + 1 }),
      decrementItemCount: () => set({ itemCount: Math.max(0, get().itemCount - 1) }),
    }),
    {
      name: "cart-storage",
    }
  )
);
