import { createContext, useCallback, useContext, useState } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => authService.getCurrentUser());
  const [authModalMode, setAuthModalMode] = useState(null); // 'login' | 'register' | null

  const openAuthModal = useCallback((mode = 'login') => setAuthModalMode(mode), []);
  const closeAuthModal = useCallback(() => setAuthModalMode(null), []);

  const login = async (credentials) => {
    const data = await authService.login(credentials);
    setUser(data.user);
    return data;
  };

  const register = async (payload) => {
    const data = await authService.register(payload);
    setUser(data.user);
    return data;
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const hasRole = (allowedRoles = []) => {
    if (!user) return false;
    return allowedRoles.includes(user.role);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role || null,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === 'ADMIN',
        isOrganizer: user?.role === 'ORGANIZER',
        isAttendee: user?.role === 'ATTENDEE',
        hasRole,
        login,
        register,
        logout,
        authModalMode,
        openAuthModal,
        closeAuthModal,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return context;
}
