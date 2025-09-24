import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: number;
  name: string;
  email: string;
}

interface AuthStore {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      login: async (email: string, password: string) => {
        // TODO: Integrar com API real
        console.log('Login attempt:', { email, password });
        
        // Mock de login bem-sucedido
        const mockUser = { id: 1, name: 'Usuário Demo', email };
        const mockToken = 'mock-jwt-token';
        
        set({ 
          user: mockUser, 
          token: mockToken, 
          isAuthenticated: true 
        });
      },

      register: async (name: string, email: string, password: string) => {
        // TODO: Integrar com API real
        console.log('Register attempt:', { name, email, password });
        
        // Mock de registro bem-sucedido
        const mockUser = { id: 2, name, email };
        const mockToken = 'mock-jwt-token';
        
        set({ 
          user: mockUser, 
          token: mockToken, 
          isAuthenticated: true 
        });
      },

      logout: () => {
        set({ 
          user: null, 
          token: null, 
          isAuthenticated: false 
        });
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);
