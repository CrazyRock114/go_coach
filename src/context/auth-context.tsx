'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  UserAccount,
  getAccounts,
  getCurrentUsername,
  register as authRegister,
  login as authLogin,
  logout as authLogout,
  updateSolvedIds as authUpdateSolvedIds,
  updateNickname as authUpdateNickname,
} from '@/lib/auth';

interface AuthState {
  user: UserAccount | null;
  loading: boolean;
}

interface AuthContextValue extends AuthState {
  register: (username: string, password: string, nickname: string) => { success: boolean; error?: string };
  login: (username: string, password: string) => { success: boolean; error?: string };
  logout: () => void;
  markSolved: (problemId: string) => void;
  changeNickname: (nickname: string) => void;
  refresh: () => void;
  showAuthDialog: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({ user: null, loading: true });

  const loadUser = useCallback(() => {
    const username = getCurrentUsername();
    if (username) {
      const accounts = getAccounts();
      const account = accounts[username];
      if (account) {
        setState({ user: account, loading: false });
        return;
      }
    }
    setState({ user: null, loading: false });
  }, []);

  useEffect(() => {
    loadUser();
  }, [loadUser]);

  const register = useCallback((username: string, password: string, nickname: string) => {
    const result = authRegister(username, password, nickname);
    if (result.success) {
      loadUser();
    }
    return result;
  }, [loadUser]);

  const login = useCallback((username: string, password: string) => {
    const result = authLogin(username, password);
    if (result.success) {
      loadUser();
    }
    return result;
  }, [loadUser]);

  const logout = useCallback(() => {
    authLogout();
    setState({ user: null, loading: false });
  }, []);

  const markSolved = useCallback((problemId: string) => {
    if (!state.user) return;
    const solved = [...state.user.solvedIds];
    if (!solved.includes(problemId)) {
      solved.push(problemId);
      authUpdateSolvedIds(solved);
      setState(prev => prev.user ? { ...prev, user: { ...prev.user, solvedIds: solved } } : prev);
    }
  }, [state.user]);



  const changeNickname = useCallback((nickname: string) => {
    if (!state.user) return;
    authUpdateNickname(nickname);
    setState(prev => prev.user ? { ...prev, user: { ...prev.user, nickname: nickname.trim() } } : prev);
  }, [state.user]);

  const showAuthDialog = useCallback(() => {
    window.dispatchEvent(new CustomEvent('show-auth-dialog'));
  }, []);

  return (
    <AuthContext.Provider value={{ ...state, register, login, logout, markSolved, changeNickname, refresh: loadUser, showAuthDialog }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
