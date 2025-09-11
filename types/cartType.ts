export interface CartItem {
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
  diskon_type?: string;
}

export interface CartState {
  items: CartItem[];
  addToCart: (item: Omit<CartItem, "jumlah" | "diskon" | "subTotal">) => void;
  updateCartItem: (code: string, updates: Partial<CartItem>) => void;
  removeFromCart: (code: string) => void;
  clearCart: () => void;
  getTotal: () => number;
}


