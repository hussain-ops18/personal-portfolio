import { createContext, useCallback, useContext, useState } from 'react';
import { api } from '../services/api';

const AuthContext = createContext(null);
const TOKEN_KEY = 'portfolio_admin_token';

function readStoredToken() {
  try {
    return window.sessionStorage.getItem(TOKEN_KEY) || '';
  } catch {
    return '';
  }
}

function writeStoredToken(value) {
  try {
    if (value) {
      window.sessionStorage.setItem(TOKEN_KEY, value);
    } else {
      window.sessionStorage.removeItem(TOKEN_KEY);
    }
  } catch {
    // Ignore storage failures in restricted modes
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(readStoredToken);
  const [verified, setVerified] = useState(false);
  const [adminEmail, setAdminEmail] = useState('');
  const [checking, setChecking] = useState(() => Boolean(readStoredToken()));

  const verifySession = useCallback(async () => {
    if (!token) {
      setVerified(false);
      setChecking(false);
      return false;
    }
    setChecking(true);
    try {
      const res = await api.verifyAdmin(token);
      setAdminEmail(res.admin?.email || '');
      setVerified(true);
      return true;
    } catch {
      writeStoredToken('');
      setToken('');
      setVerified(false);
      setAdminEmail('');
      return false;
    } finally {
      setChecking(false);
    }
  }, [token]);

  const login = async (email, password) => {
    const res = await api.loginAdmin({ email, password });
    writeStoredToken(res.token);
    setToken(res.token);
    setVerified(true);
    setAdminEmail(res.admin?.email || email);
    return res;
  };

  const logout = () => {
    writeStoredToken('');
    setToken('');
    setVerified(false);
    setAdminEmail('');
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        adminEmail,
        isAuthenticated: Boolean(token && verified),
        checking,
        verifySession,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
