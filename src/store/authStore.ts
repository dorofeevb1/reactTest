import { create } from 'zustand';
import { authService } from '../services/auth';
import type { LoginCredentials } from '../shared/types';

interface AuthState {
  token: string | null;
  isAuthenticated: boolean;
}

interface AuthActions {
  login: (credentials: LoginCredentials, remember: boolean) => Promise<void>;
  logout: () => void;
  restoreSession: () => void;
}

type AuthStore = AuthState & AuthActions;

export const useAuthStore = create<AuthStore>((set) => ({
  token: null,
  isAuthenticated: false,

  login: async (credentials, remember) => {
    const data = await authService.login(credentials, remember);
    set({ token: data.accessToken, isAuthenticated: true });
  },

  logout: () => {
    authService.logout();
    set({ token: null, isAuthenticated: false });
  },

  restoreSession: () => {
    const token = authService.restoreSession();
    if (token) {
      set({ token, isAuthenticated: true });
    }
  },
}));
