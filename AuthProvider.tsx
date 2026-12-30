import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { AuthContextValue, User } from './types';

interface StoredAccount { user: User; password: string }
const ACCOUNTS_KEY = 'commonplace.accounts.v1';
const SESSION_KEY = 'commonplace.session.v1';
const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const readAccounts = (): StoredAccount[] => {
  try { return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) ?? '[]') as StoredAccount[]; } catch { return []; }
};
const writeAccounts = (accounts: StoredAccount[]) => localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
const safeUser = (account: StoredAccount): User => account.user;

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const refreshMe = useCallback(async () => {
    const id = localStorage.getItem(SESSION_KEY);
    const account = id ? readAccounts().find((item) => item.user.id === id) : undefined;
    setUser(account ? safeUser(account) : null);
    if (!account) localStorage.removeItem(SESSION_KEY);
  }, []);
  useEffect(() => { void refreshMe().finally(() => setLoading(false)); }, [refreshMe]);

  const login = useCallback(async (email: string, password: string) => {
    const account = readAccounts().find((item) => item.user.email.toLowerCase() === email.trim().toLowerCase());
    if (!account || account.password !== password) throw new Error('Email or password is incorrect.');
    localStorage.setItem(SESSION_KEY, account.user.id); setUser(safeUser(account));
  }, []);
  const register = useCallback(async (name: string, email: string, password: string) => {
    const accounts = readAccounts();
    if (accounts.some((item) => item.user.email.toLowerCase() === email.trim().toLowerCase())) throw new Error('An account with this email already exists.');
    const account: StoredAccount = { user: { id: crypto.randomUUID(), name: name.trim(), email: email.trim(), bio: '', location: '', joinedCommunityIds: [] }, password };
    writeAccounts([...accounts, account]); localStorage.setItem(SESSION_KEY, account.user.id); setUser(account.user);
  }, []);
  const logout = useCallback(() => { localStorage.removeItem(SESSION_KEY); setUser(null); }, []);
  const updateProfile = useCallback(async (updates: Pick<User, 'name' | 'bio' | 'location'>) => {
    if (!user) throw new Error('Please sign in first.');
    const accounts = readAccounts().map((account) => account.user.id === user.id ? { ...account, user: { ...account.user, ...updates } } : account);
    writeAccounts(accounts); await refreshMe();
  }, [refreshMe, user]);
  const joinCommunity = useCallback(async (communityId: string) => {
    if (!user) throw new Error('Please sign in first.');
    const accounts = readAccounts().map((account) => account.user.id === user.id ? { ...account, user: { ...account.user, joinedCommunityIds: [...new Set([...account.user.joinedCommunityIds, communityId])] } } : account);
    writeAccounts(accounts); await refreshMe();
  }, [refreshMe, user]);
  const value = useMemo(() => ({ user, loading, login, register, logout, refreshMe, updateProfile, joinCommunity }), [user, loading, login, register, logout, refreshMe, updateProfile, joinCommunity]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export function useAuth() { const context = useContext(AuthContext); if (!context) throw new Error('useAuth must be used inside AuthProvider'); return context; }
