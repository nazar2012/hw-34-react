import { create } from "zustand";

export const useContactsStore = create((set) => ({
    isOpen: true,
    openModal: () => set({ isOpen: true }),
    closeModal: () => set({ isOpen: false }),
}));
