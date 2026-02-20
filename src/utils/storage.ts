const AUTH_STORAGE_KEY = 'app_auth_user';

export interface StoredUser {
  email: string;
}

export const storage = {
  getUser: (): StoredUser | null => {
    try {
      const item = localStorage.getItem(AUTH_STORAGE_KEY);
      return item ? JSON.parse(item) : null;
    } catch {
      return null;
    }
  },

  setUser: (user: StoredUser): void => {
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } catch (error) {
      console.error('Failed to save user to localStorage:', error);
    }
  },

  removeUser: (): void => {
    try {
      localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch (error) {
      console.error('Failed to remove user from localStorage:', error);
    }
  },
};
