import { create } from 'zustand';
import { FreeItemsType } from '../types/FreeItemsType';



interface SelectedFreeItem extends FreeItemsType {
  quantity: number;
}

interface FreeItemsState {
  selectedItems: SelectedFreeItem[];
  addItem: (item: FreeItemsType, quantity: number) => void;
  updateItem: (mtrl_code: string, quantity: number) => void;
  removeItem: (mtrl_code: string) => void;
  clearItems: () => void;
}

export const useFreeItemsStore = create<FreeItemsState>((set) => ({
  selectedItems: [],
  addItem: (item, quantity) => 
    set((state) => ({
      selectedItems: [...state.selectedItems, { ...item, quantity }]
    })),
  updateItem: (mtrl_code, quantity) =>
    set((state) => ({
      selectedItems: state.selectedItems.map((item) =>
        item.mtrl_code === mtrl_code ? { ...item, quantity } : item
      )
    })),
  removeItem: (mtrl_code) =>
    set((state) => ({
      selectedItems: state.selectedItems.filter((item) => item.mtrl_code !== mtrl_code)
    })),
  clearItems: () => set({ selectedItems: [] })
}));