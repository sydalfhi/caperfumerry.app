
import { create } from "zustand";
import { CartState } from "../types/cartType";



export const useCartStore = create<CartState>((set, get) => ({
  items: [],

  addToCart: (item) => {
  const { items } = get();
  const existingItem = items.find((i) => i.mtrl_code === item.mtrl_code);

  // Calculate subtotal based on discount type
  const calculateSubtotal = (item) => {
    if (item.diskon_type === 'Rp') {
      // For nominal discount, subtract directly
      const discountAmount = Math.min(item.diskon, item.harga_jual * item.jumlah);
      return (item.harga_jual * item.jumlah) - discountAmount;
    } else {
      // For percentage discount
      return item.harga_jual * item.jumlah * (1 - item.diskon/100);
    }
  };

  if (existingItem) {
    // If item exists, update quantity and recalculate
    const newJumlah = existingItem.jumlah + item.jumlah;
    get().updateCartItem(item.mtrl_code, {
      jumlah: newJumlah,
      diskon: item.diskon,
      diskon_type: item.diskon_type,
      subTotal: calculateSubtotal({
        ...item,
        jumlah: newJumlah
      })
    });
  } else {
    // If new item, add with original quantity
    set({
      items: [
        ...items,
        {
          ...item,
          jumlah: item.jumlah,
          subTotal: calculateSubtotal(item)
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
        const newDiskonType = updates.diskon_type ?? item.diskon_type;
        const newPrice = updates.harga_jual ?? item.harga_jual;
        
        // Calculate subtotal based on discount type
        let newSubTotal;
        if (newDiskonType === 'Rp') {
          // For nominal discount
          const discountAmount = Math.min(newDiskon, newPrice * newJumlah);
          newSubTotal = (newPrice * newJumlah) - discountAmount;
        } else {
          // For percentage discount
          newSubTotal = (newPrice * newJumlah) * (1 - newDiskon / 100);
        }

        return {
          ...item,
          ...updates,
          subTotal: newSubTotal,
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