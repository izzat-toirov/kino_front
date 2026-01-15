import type { User } from '../types';

export const authService = {
  login: async (email: string, password: string) => {
    // Implementation will be added later
    return {} as User;
  },

  register: async (email: string, password: string, name: string) => {
    // Implementation will be added later
    return {} as User;
  },

  logout: async () => {
    // Implementation will be added later
  },

  getCurrentUser: async () => {
    // Implementation will be added later
    return {} as User | null;
  },
};
