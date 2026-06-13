import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { User, UserRole } from '../types';
import { DEMO_USERS, DEMO_PASSWORD } from '../data/users';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (email: string, password: string, full_name: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem('auth_user');
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch {}
    }
  }, []);

  const login = async (email: string, password: string) => {
    // Demo users
    const demo = DEMO_USERS.find(u => u.email === email);
    if (demo && password === DEMO_PASSWORD) {
      setUser(demo);
      localStorage.setItem('auth_user', JSON.stringify(demo));
      return { success: true };
    }
    // Registered users from localStorage
    const allUsers: User[] = JSON.parse(localStorage.getItem('all_users') || '[]');
    const storedPass: Record<string, string> = JSON.parse(localStorage.getItem('user_passwords') || '{}');
    const found = allUsers.find(u => u.email === email);
    if (found && storedPass[found.id] === password) {
      setUser(found);
      localStorage.setItem('auth_user', JSON.stringify(found));
      return { success: true };
    }
    return { success: false, error: 'Email yoki parol noto\'g\'ri' };
  };

  const register = async (email: string, password: string, full_name: string) => {
    const allUsers: User[] = JSON.parse(localStorage.getItem('all_users') || '[]');
    const demo = DEMO_USERS.find(u => u.email === email);
    if (demo || allUsers.find(u => u.email === email)) {
      return { success: false, error: 'Bu email allaqachon ro\'yxatdan o\'tgan' };
    }
    const newUser: User = {
      id: `user-${Date.now()}`,
      email,
      full_name,
      role: 'student' as UserRole,
      created_at: new Date().toISOString(),
    };
    const updated = [...allUsers, newUser];
    localStorage.setItem('all_users', JSON.stringify(updated));
    const passwords: Record<string, string> = JSON.parse(localStorage.getItem('user_passwords') || '{}');
    passwords[newUser.id] = password;
    localStorage.setItem('user_passwords', JSON.stringify(passwords));
    setUser(newUser);
    localStorage.setItem('auth_user', JSON.stringify(newUser));
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('auth_user');
  };

  const updateProfile = (data: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...data };
    setUser(updated);
    localStorage.setItem('auth_user', JSON.stringify(updated));
    const allUsers: User[] = JSON.parse(localStorage.getItem('all_users') || '[]');
    const idx = allUsers.findIndex(u => u.id === user.id);
    if (idx >= 0) {
      allUsers[idx] = updated;
      localStorage.setItem('all_users', JSON.stringify(allUsers));
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateProfile, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
