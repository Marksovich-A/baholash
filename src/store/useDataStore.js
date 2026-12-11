import { create } from "zustand"
import { items as initialItems } from "../data/items"
import { izohlar } from "../data/izohlar"

export const useDataStore = create((set) => ({
  items: initialItems,
  izohlar,

  isUser: true,
  toggleUser: () => set((state) => ({ isUser: !state.isUser })),

  query: "",
  setQuery: (value) => set({query: value}),
}))