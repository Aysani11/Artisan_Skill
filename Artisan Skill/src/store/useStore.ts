import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { UserRole } from "@/constants";
import type { Artisan, Booking } from "@/lib/mockData";

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
}

interface StoreState {
  user: User | null;
  artisans: Artisan[];
  bookings: Booking[];
  favorites: string[];
  setUser: (user: User | null) => void;
  addBooking: (booking: Booking) => void;
  updateBookingStatus: (id: string, status: Booking["status"]) => void;
  toggleFavorite: (artisanId: string) => void;
  updateArtisan: (id: string, updates: Partial<Artisan>) => void;
  verifyArtisan: (id: string, verified: boolean) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      user: null,
      artisans: [],
      bookings: [],
      favorites: [],
      setUser: (user) => set({ user }),
      addBooking: (booking) =>
        set((state) => ({ bookings: [...state.bookings, booking] })),
      updateBookingStatus: (id, status) =>
        set((state) => ({
          bookings: state.bookings.map((b) =>
            b.id === id ? { ...b, status } : b
          ),
        })),
      toggleFavorite: (artisanId) =>
        set((state) => ({
          favorites: state.favorites.includes(artisanId)
            ? state.favorites.filter((id) => id !== artisanId)
            : [...state.favorites, artisanId],
        })),
      updateArtisan: (id, updates) =>
        set((state) => ({
          artisans: state.artisans.map((a) =>
            a.id === id ? { ...a, ...updates } : a
          ),
        })),
      verifyArtisan: (id, verified) =>
        set((state) => ({
          artisans: state.artisans.map((a) =>
            a.id === id ? { ...a, verified } : a
          ),
        })),
    }),
    {
      name: "prohand-storage",
    }
  )
);
