import { create } from "zustand";

type AuthStore = {
  token: string | null;
  isAuth: boolean;
  login: (token: string) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthStore>((set) => ({
  token: localStorage.getItem("token"),
  isAuth: !!localStorage.getItem("token"),

  login: (token) => {
    localStorage.setItem("token", token);

    set({
      token,
      isAuth: true,
    });
  },

  logout: () => {
    localStorage.removeItem("token");

    set({
      token: null,
      isAuth: false,
    });
  },
}));