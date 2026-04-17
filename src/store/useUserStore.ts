import { create } from "zustand";

type UserState = {
  selectedUser: any;
  setSelectedUser: (user: any) => void;
};

export const useUserStore = create<UserState>((set) => ({
  selectedUser: null,
  setSelectedUser: (user) => set({ selectedUser: user }),
}));
