// hooks/useCart.ts
import { create } from "zustand";

interface CartItem {
  mtrl_code: string;
  mtrl_name: string;
  mtrl_category: string;
  harga_jual: number;
  harga_modal: number;
  satuan: string;
  jumlah: number;
  diskon: number;
  subTotal: number;
  description?: string;
}

interface CartState {
  items: CartItem[];
  addToCart: (item: Omit<CartItem, "jumlah" | "diskon" | "subTotal">) => void;
  updateCartItem: (code: string, updates: Partial<CartItem>) => void;
  removeFromCart: (code: string) => void;
  clearCart: () => void;
  getTotal: () => number;
}

export const useCart = create<CartState>((set, get) => ({
  items: [],

  addToCart: (item) => {
    const { items } = get();
    const existingItem = items.find((i) => i.mtrl_code === item.mtrl_code);

    if (existingItem) {
      get().updateCartItem(item.mtrl_code, {
        jumlah: existingItem.jumlah + 1,
      });
    } else {
      set({
        items: [
          ...items,
          {
            ...item,
            jumlah: 1,
            diskon: 0,
            subTotal: item.harga_jual,
          },
        ],
      });
    }
  },

  updateCartItem: (code, updates) => {
    set((state) => {
      const updatedItems = state.items.map((item) => {
        if (item.mtrl_code === code) {
          const newJumlah = updates.jumlah ?? item.jumlah;
          const newDiskon = updates.diskon ?? item.diskon;
          const newPrice = updates.harga_jual ?? item.harga_jual;
          
          return {
            ...item,
            ...updates,
            subTotal: (newPrice * newJumlah) * (1 - newDiskon / 100),
          };
        }
        return item;
      }).filter(item => item.jumlah > 0); // Remove items with quantity <= 0

      return { items: updatedItems };
    });
  },

  removeFromCart: (code) => {
    set((state) => ({
      items: state.items.filter((item) => item.mtrl_code !== code),
    }));
  },

  clearCart: () => {
    set({ items: [] });
  },

  getTotal: () => {
    return get().items.reduce((total, item) => total + item.subTotal, 0);
  },
}));