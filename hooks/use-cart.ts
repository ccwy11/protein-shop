import { create } from "zustand";
import { MenuItemType } from "@/lib/constants";

type CartItem = MenuItemType & {
  quantity: number;
  note?: string;
};

type CartStore = {
  items: CartItem[];
  pickupSlot: string | null;
  addToCart: (item: MenuItemType, note?: string) => void;
  removeFromCart: (itemId: string) => void;
  setPickupSlot: (slot: string) => void;
  clearCart: () => void;
};

export const useCart = create<CartStore>((set) => ({
  items: [],
  pickupSlot: null,
  addToCart: (item, note = "") =>
    set((state) => {
      const existingItem = state.items.find((i) => i.id === item.id);
      if (existingItem) {
        return {
          items: state.items.map((i) =>
            i.id === item.id
              ? { ...i, quantity: i.quantity + 1, note: note || i.note }
              : i
          ),
        };
      } else {
        return {
          items: [...state.items, { ...item, quantity: 1, note }],
        };
      }
    }),
  removeFromCart: (itemId) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== itemId),
    })),
  setPickupSlot: (slot) => set({ pickupSlot: slot }),
  clearCart: () => set({ items: [], pickupSlot: null }),
}));
