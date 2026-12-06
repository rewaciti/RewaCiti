import { create } from "zustand";
import { persist } from "zustand/middleware";
import { LISTER_AUTH_STORAGE_KEY } from "@/shared/lib/listerSession";

interface ListerAuthState {
  token: string | null;
  setToken: (token: string | null) => void;
  logout: () => void;
}

export const useListerAuthStore = create<ListerAuthState>()(
  persist(
    (set) => ({
      token: null,
      setToken: (token) => set({ token }),
      logout: () => set({ token: null }),
    }),
    { name: LISTER_AUTH_STORAGE_KEY }
  )
);
