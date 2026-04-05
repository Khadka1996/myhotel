import { create } from "zustand";
import { persist } from "zustand/middleware";

type LocationState = "idle" | "loading" | "granted" | "denied" | "unsupported" | "error";

export interface InquiryLocation {
  latitude: number;
  longitude: number;
  mapsLink: string;
  updatedAt: string;
}

interface InquiryState {
  items: Record<string, number>;
  note: string;
  location: InquiryLocation | null;
  locationState: LocationState;
  locationError: string | null;
  addItem: (productId: string, quantity?: number) => void;
  removeItem: (productId: string) => void;
  increment: (productId: string) => void;
  decrement: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
  setNote: (note: string) => void;
  requestLocation: () => Promise<void>;
  clearLocation: () => void;
  clear: () => void;
}

export const useInquiryStore = create<InquiryState>()(
  persist(
    (set) => ({
      items: {},
      note: "",
      location: null,
      locationState: "idle",
      locationError: null,
      addItem: (productId, quantity = 1) =>
        set((state) => ({
          items: {
            ...state.items,
            [productId]: (state.items[productId] ?? 0) + quantity,
          },
        })),
      removeItem: (productId) =>
        set((state) => {
          const nextItems = { ...state.items };
          delete nextItems[productId];

          return { items: nextItems };
        }),
      increment: (productId) =>
        set((state) => ({
          items: {
            ...state.items,
            [productId]: (state.items[productId] ?? 0) + 1,
          },
        })),
      decrement: (productId) =>
        set((state) => {
          const currentQuantity = state.items[productId] ?? 0;
          if (currentQuantity <= 1) {
            const nextItems = { ...state.items };
            delete nextItems[productId];
            return { items: nextItems };
          }

          return {
            items: {
              ...state.items,
              [productId]: currentQuantity - 1,
            },
          };
        }),
      setQuantity: (productId, quantity) =>
        set((state) => {
          if (quantity <= 0) {
            const nextItems = { ...state.items };
            delete nextItems[productId];
            return { items: nextItems };
          }

          return {
            items: {
              ...state.items,
              [productId]: quantity,
            },
          };
        }),
      setNote: (note) => set(() => ({ note })),
      requestLocation: async () => {
        if (typeof window === "undefined") {
          return;
        }

        if (!("geolocation" in navigator)) {
          set(() => ({
            locationState: "unsupported",
            locationError: "Location is unavailable in this browser.",
          }));
          return;
        }

        set(() => ({
          locationState: "loading",
          locationError: null,
        }));

        if ("permissions" in navigator && navigator.permissions?.query) {
          try {
            const permissionStatus = await navigator.permissions.query({ name: "geolocation" });

            if (permissionStatus.state === "denied") {
              set(() => ({
                locationState: "denied",
                locationError: "Location permission denied. Enable location permission in your browser settings.",
              }));
              return;
            }
          } catch {
            // Continue with direct geolocation request when Permissions API is unavailable.
          }
        }

        await new Promise<void>((resolve) => {
          navigator.geolocation.getCurrentPosition(
            (position) => {
              const latitude = position.coords.latitude;
              const longitude = position.coords.longitude;
              const mapsLink = `https://maps.google.com/?q=${latitude},${longitude}`;

              set(() => ({
                location: {
                  latitude,
                  longitude,
                  mapsLink,
                  updatedAt: new Date().toISOString(),
                },
                locationState: "granted",
                locationError: null,
              }));

              resolve();
            },
            (error) => {
              if (error.code === error.PERMISSION_DENIED) {
                set(() => ({
                  locationState: "denied",
                  locationError: "Location permission denied. Sending inquiry without location is still available.",
                }));
                resolve();
                return;
              }

              set(() => ({
                locationState: "error",
                locationError: "Unable to fetch location. Please try again.",
              }));
              resolve();
            },
            {
              enableHighAccuracy: true,
              timeout: 10000,
              maximumAge: 0,
            },
          );
        });
      },
      clearLocation: () =>
        set(() => ({
          location: null,
          locationState: "idle",
          locationError: null,
        })),
      clear: () =>
        set(() => ({
          items: {},
          note: "",
          location: null,
          locationState: "idle",
          locationError: null,
        })),
    }),
    {
      name: "himalaya-haven-inquiry",
      partialize: (state) => ({
        items: state.items,
        note: state.note,
        location: state.location,
        locationState: state.locationState,
        locationError: state.locationError,
      }),
    },
  ),
);

export const getInquiryCount = (items: Record<string, number>) =>
  Object.values(items).reduce((sum, quantity) => sum + quantity, 0);
