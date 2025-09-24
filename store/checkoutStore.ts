import { create } from "zustand";
import { FreeItemsType } from "../types/FreeItemsType";
import { CheckoutItem } from "../types/CheckoutItem";

interface CheckoutState {
  id_where_get_from_scan: any;
  setIdWhereGetFromScan: any;
  items: CheckoutItem[];
  items_gratis: FreeItemsType[];
  setCheckoutData: (data: {
    items: CheckoutItem[];
    items_gratis: FreeItemsType[];
  }) => void;
  removeItem: (mtrlCode: string) => void;
  removeFreeItem: (mtrlCode: string) => void;
  clearAll: () => void;
}

const useCheckoutStore = create<CheckoutState>((set) => ({
  items: [],
  items_gratis: [],
  id_where_get_from_scan: "",

  setIdWhereGetFromScan: (id: string) => {
    set({ id_where_get_from_scan: id });
  },
  // Fungsi untuk set data checkout (remove all lalu add new data)
  setCheckoutData: (data) => {
    set(() => ({
      items: data.items || [],
      items_gratis: data.items_gratis || [],
    }));
  },

  // Fungsi untuk remove item regular
  removeItem: (mtrlCode) => {
    set((state) => ({
      items: state.items.filter((item) => item.mtrl_code_detail !== mtrlCode),
    }));
  },

  // Fungsi untuk remove item gratis
  removeFreeItem: (mtrlCode) => {
    set((state) => ({
      items_gratis: state.items_gratis.filter(
        (item) => item.mtrl_code_bonus !== mtrlCode
      ),
    }));
  },

  // Fungsi untuk clear semua data
  clearAll: () => {
    set(() => ({
      items: [],
      items_gratis: [],
    }));
  },
}));

export default useCheckoutStore;
