import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartStore } from "../types/category";

export const useCartStore = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      ready: false,

      addItem: (productId) =>
        set((state) => {
          const existing = state.items.find(
            (item) => item.productId === productId,
          );

          if (existing) {
            return {
              items: state.items.map((item) =>
                item.productId === productId
                  ? { ...item, quantity: item.quantity + 1 }
                  : item,
              ),
            };
          }

          return {
            items: [...state.items, { productId, quantity: 1 }],
          };
        }),

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.productId !== productId),
        })),

      increaseQuantity: (productId) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.productId === productId
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          ),
        })),

      decreaseQuantity: (productId) =>
        set((state) => ({
          items: state.items
            .map((item) =>
              item.productId === productId
                ? { ...item, quantity: item.quantity - 1 }
                : item,
            )
            .filter((item) => item.quantity > 0),
        })),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: "tanini-cart",
      skipHydration: true,
      partialize: (state) => ({
        items: state.items,
      }),
    },
  ),
);
