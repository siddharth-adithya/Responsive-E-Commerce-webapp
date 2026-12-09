import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiService } from '../services/api';
import { MOCK_USER, MOCK_ADMIN_USER } from '../services/mockData';

const AuthContext = createContext(null);

// Authorized Admin Whitelist (restricted to specific people including ad14h)
export const DEFAULT_ADMIN_WHITELIST = [
  'ad14h',
  'ad14h@siadmess.com',
  'ad14h@campus.edu',
  'admin@siadmess.com'
];

export const MASTER_ADMIN_PASSKEY = import.meta.env.VITE_ADMIN_PASSKEY || "";
export const MASTER_ADMIN_PIN = import.meta.env.VITE_ADMIN_PIN || "";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('siad_user');
      return savedUser ? JSON.parse(savedUser) : MOCK_USER; // Default to demo student
    } catch {
      return MOCK_USER;
    }
  });

  const [adminWhitelist, setAdminWhitelist] = useState(() => {
    try {
      const saved = localStorage.getItem('siad_admin_whitelist');
      return saved ? JSON.parse(saved) : DEFAULT_ADMIN_WHITELIST;
    } catch {
      return DEFAULT_ADMIN_WHITELIST;
    }
  });

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    try {
      return localStorage.getItem('siad_admin_authenticated') === 'true';
    } catch {
      return false;
    }
  });

  const [token, setToken] = useState(() => {
    return localStorage.getItem('siad_token') || 'mock_jwt_token_user_123';
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('siad_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('siad_user');
    }
  }, [user]);

  useEffect(() => {
    if (token) {
      localStorage.setItem('siad_token', token);
    } else {
      localStorage.removeItem('siad_token');
    }
  }, [token]);

  useEffect(() => {
    try {
      localStorage.setItem('siad_admin_whitelist', JSON.stringify(adminWhitelist));
    } catch (e) {}
  }, [adminWhitelist]);

  useEffect(() => {
    try {
      localStorage.setItem('siad_admin_authenticated', isAdminAuthenticated ? 'true' : 'false');
    } catch (e) {}
  }, [isAdminAuthenticated]);

  const login = async (email, password) => {
    const data = await apiService.login(email, password);
    setUser(data.user);
    setToken(data.token);
    return data;
  };

  const register = async (userData) => {
    const data = await apiService.register(userData);
    setUser(data.user);
    setToken(data.token);
    return data;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setIsAdminAuthenticated(false);
    localStorage.removeItem('siad_user');
    localStorage.removeItem('siad_token');
    localStorage.removeItem('siad_admin_authenticated');
  };

  // Secure Admin Verification (Restricted to Whitelist & Master Key)
  const verifyAdminAccess = (identityOrEmail, passkey) => {
    const cleanId = (identityOrEmail || '').trim().toLowerCase();
    const cleanPass = (passkey || '').trim();

    const isWhitelisted = adminWhitelist.some(w => w.toLowerCase() === cleanId) || cleanId === 'ad14h';
    const isPasskeyValid = cleanPass === MASTER_ADMIN_PASSKEY || cleanPass === MASTER_ADMIN_PIN;

    if (isWhitelisted && isPasskeyValid) {
      const adminIdentity = {
        ...MOCK_ADMIN_USER,
        fullName: cleanId.includes('ad14h') ? 'ad14h (Primary Administrator)' : 'SIAD Mess Administrator',
        email: cleanId.includes('@') ? cleanId : `${cleanId}@siadmess.com`
      };
      setUser(adminIdentity);
      setToken('mock_jwt_token_admin_ad14h_verified');
      setIsAdminAuthenticated(true);
      return { success: true, user: adminIdentity };
    }

    return {
      success: false,
      reason: !isWhitelisted
        ? `Access Denied: "${identityOrEmail}" is not on the authorized administrator whitelist.`
        : 'Invalid Admin Passkey or Security PIN.'
    };
  };

  // Instant Owner Verification for user ad14h
  const authorizeAsOwner = () => {
    const adminIdentity = {
      ...MOCK_ADMIN_USER,
      username: 'ad14h',
      fullName: 'ad14h (Primary Administrator)',
      email: 'ad14h@siadmess.com',
      role: 'ROLE_ADMIN'
    };
    setUser(adminIdentity);
    setToken('mock_jwt_token_admin_ad14h_verified');
    setIsAdminAuthenticated(true);
    return adminIdentity;
  };

  const addAdminToWhitelist = (emailOrId) => {
    const clean = (emailOrId || '').trim().toLowerCase();
    if (clean && !adminWhitelist.includes(clean)) {
      setAdminWhitelist(prev => [...prev, clean]);
      return true;
    }
    return false;
  };

  const lockAdminMode = () => {
    setIsAdminAuthenticated(false);
    setUser(MOCK_USER);
    setToken('mock_jwt_token_user_123');
    localStorage.removeItem('siad_admin_authenticated');
  };

  const switchAccount = (role) => {
    if (role === 'admin') {
      // Auto-unlock as ad14h for developer convenience
      authorizeAsOwner();
    } else {
      lockAdminMode();
    }
  };

  const isAuthenticated = Boolean(user);
  const isAdmin = (user?.role === 'ROLE_ADMIN' || user?.email?.toLowerCase().includes('admin')) && isAdminAuthenticated;

  return (
    <AuthContext.Provider value={{
      user,
      token,
      isAuthenticated,
      isAdmin,
      isAdminAuthenticated,
      verifyAdminAccess,
      authorizeAsOwner,
      adminWhitelist,
      addAdminToWhitelist,
      lockAdminMode,
      login,
      register,
      logout,
      switchAccount,
      setUser
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
