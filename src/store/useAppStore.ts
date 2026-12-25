import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Booking, BookingStatus } from "@/types/hall";

interface AppState {
  favorites: string[];
  bookings: Booking[];
  toggleFavorite: (hallId: string) => void;
  isFavorite: (hallId: string) => boolean;
  addBooking: (booking: Omit<Booking, "id" | "createdAt" | "status">) => Booking;
  setBookingStatus: (bookingId: string, status: BookingStatus) => void;
  removeBooking: (bookingId: string) => void;
}

const makeId = () =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      favorites: [],
      bookings: [],

      toggleFavorite: (hallId) =>
        set((state) => ({
          favorites: state.favorites.includes(hallId)
            ? state.favorites.filter((id) => id !== hallId)
            : [...state.favorites, hallId],
        })),

      isFavorite: (hallId) => get().favorites.includes(hallId),

      addBooking: (input) => {
        const booking: Booking = {
          ...input,
          id: makeId(),
          status: "confirmed",
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ bookings: [booking, ...state.bookings] }));
        return booking;
      },

      setBookingStatus: (bookingId, status) =>
        set((state) => ({
          bookings: state.bookings.map((b) =>
            b.id === bookingId ? { ...b, status } : b
          ),
        })),

      removeBooking: (bookingId) =>
        set((state) => ({
          bookings: state.bookings.filter((b) => b.id !== bookingId),
        })),
    }),
    {
      name: "wedding-halls-store",
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        favorites: state.favorites,
        bookings: state.bookings,
      }),
    }
  )
);
