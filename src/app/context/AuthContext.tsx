import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import * as authService from "../services/authService";

export type User = authService.User;

type AuthState = {
  user: User | null;
  token: string | null;
  loading: boolean;
  isAuthenticated: boolean;
};

type AuthContextValue = AuthState & {
  login: (email: string, password: string) => Promise<{ error?: string }>;
  register: (name: string, email: string, password: string) => Promise<{ error?: string }>;
  logout: () => void;
};

const STORAGE_TOKEN = "token";
const STORAGE_USER = "user";

function loadStored(): { token: string | null; user: User | null } {
  try {
    const token = localStorage.getItem(STORAGE_TOKEN);
    const userJson = localStorage.getItem(STORAGE_USER);
    const user = userJson ? (JSON.parse(userJson) as User) : null;
    return { token, user };
  } catch {
    return { token: null, user: null };
  }
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    token: null,
    loading: true,
    isAuthenticated: false,
  });

  useEffect(() => {
    const { token, user } = loadStored();
    setState({
      token,
      user,
      loading: false,
      isAuthenticated: !!(token && user),
    });
  }, []);

  const setSession = useCallback((user: User | null, token: string | null) => {
    if (token) localStorage.setItem(STORAGE_TOKEN, token);
    else localStorage.removeItem(STORAGE_TOKEN);
    if (user) localStorage.setItem(STORAGE_USER, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_USER);
    setState({
      user,
      token,
      loading: false,
      isAuthenticated: !!(user && token),
    });
  }, []);

  const login = useCallback(
    async (email: string, password: string): Promise<{ error?: string }> => {
      const res = await authService.login(email, password);
      if (res.error || !res.data) return { error: res.error ?? "Error al iniciar sesión" };
      setSession(res.data.user, res.data.token);
      return {};
    },
    [setSession]
  );

  const register = useCallback(
    async (name: string, email: string, password: string): Promise<{ error?: string }> => {
      const res = await authService.register(name, email, password);
      if (res.error || !res.data) return { error: res.error ?? "Error al registrarse" };
      setSession(res.data.user, res.data.token);
      return {};
    },
    [setSession]
  );

  const logout = useCallback(() => {
    setSession(null, null);
  }, [setSession]);

  const value: AuthContextValue = {
    ...state,
    login,
    register,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
