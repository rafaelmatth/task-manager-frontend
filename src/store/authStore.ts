import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authService, LoginData, RegisterData } from '../services/authService';

interface User {
  id: number;
  name: string;
  email: string;
  createdAt?: string;
}

interface AuthStore {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      loading: false,
      error: null,

      login: async (email: string, password: string) => {
        set({ loading: true, error: null });
        try {
          const loginData: LoginData = { email, password };
          const response = await authService.login(loginData);

          // Salvar token no localStorage para o interceptor do axios
          localStorage.setItem('auth-token', response.access_token);

          set({
            user: response.user,
            token: response.access_token,
            isAuthenticated: true,
            loading: false
          });
        } catch (error: any) {
          const errorMessage = error.response?.data?.message || 'Erro ao fazer login';
          set({
            error: errorMessage,
            loading: false
          });
          throw error;
        }
      },

      register: async (name: string, email: string, password: string) => {
        set({ loading: true, error: null });
        try {
          const registerData: RegisterData = { name, email, password };
          const response = await authService.register(registerData);

          // Salvar token no localStorage para o interceptor do axios
          localStorage.setItem('auth-token', response.access_token);

          set({
            user: response.user,
            token: response.access_token,
            isAuthenticated: true,
            loading: false
          });
        } catch (error: any) {
          const errorMessage = error.response?.data?.message || 'Erro ao criar conta';
          set({
            error: errorMessage,
            loading: false
          });
          throw error;
        }
      },

      logout: () => {
        localStorage.removeItem('auth-token');
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          error: null
        });
      },

      clearError: () => {
        set({ error: null });
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);
