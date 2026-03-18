import { create } from 'zustand';
import { User } from '@/types';

interface AuthState {
  token: string | null;
  user: User | null;
  isLoggedIn: boolean;
  setToken: (token: string | null) => void;
  setUser: (user: User | null) => void;
  login: (token: string, user: User) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: typeof window !== 'undefined' ? localStorage.getItem('kafe_token') : null,
  user: typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('kafe_user') || 'null') : null,
  isLoggedIn: typeof window !== 'undefined' ? !!localStorage.getItem('kafe_token') : false,

  setToken: (token) => {
    if (typeof window !== 'undefined' && token) localStorage.setItem('kafe_token', token);
    set({ token, isLoggedIn: !!token });
  },

  setUser: (user) => {
    if (typeof window !== 'undefined' && user) localStorage.setItem('kafe_user', JSON.stringify(user));
    set({ user });
  },

  login: (token, user) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('kafe_token', token);
      localStorage.setItem('kafe_user', JSON.stringify(user));
    }
    set({ token, user, isLoggedIn: true });
  },

  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('kafe_token');
      localStorage.removeItem('kafe_user');
    }
    set({ token: null, user: null, isLoggedIn: false });
  },
}));