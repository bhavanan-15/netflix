import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { storage, StoredUser } from '../utils/storage';

export interface AuthUser {
  email: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, confirmPassword: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // Initialize auth state from localStorage on mount
  useEffect(() => {
    const storedUser = storage.getUser();
    if (storedUser) {
      setUser(storedUser);
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<void> => {
    // Frontend-only validation - in a real app, this would call an API
    // For demo purposes, any email/password combination works
    const userData: StoredUser = { email };
    setUser(userData);
    storage.setUser(userData);
    // Navigation is handled by the calling component
  };

  const signup = async (
    email: string,
    password: string,
    confirmPassword: string
  ): Promise<void> => {
    // Frontend-only validation - in a real app, this would call an API
    // For demo purposes, any email/password combination works
    const userData: StoredUser = { email };
    setUser(userData);
    storage.setUser(userData);
    // Navigation is handled by the calling component
  };

  const logout = () => {
    setUser(null);
    storage.removeUser();
    navigate('/login');
  };

  const value: AuthContextValue = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    signup,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
