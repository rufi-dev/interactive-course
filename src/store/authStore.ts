import { create } from 'zustand';
import { getStoredUser, setStoredUser, clearStoredUser, type StoredUser } from './localStorage';

interface AuthStore {
  user: StoredUser | null;
  hydrate: () => void;
  signIn: (email: string, password: string, name?: string) => void;
  signUp: (email: string, password: string, name?: string) => void;
  signOut: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  hydrate: () => set({ user: getStoredUser() }),
  signIn: (email, _password, name) => {
    const user: StoredUser = { email, name, token: 'local-' + Date.now() };
    setStoredUser(user);
    set({ user });
  },
  signUp: (email, _password, name) => {
    const user: StoredUser = { email, name, token: 'local-' + Date.now() };
    setStoredUser(user);
    set({ user });
  },
  signOut: () => {
    clearStoredUser();
    set({ user: null });
  },
}));
