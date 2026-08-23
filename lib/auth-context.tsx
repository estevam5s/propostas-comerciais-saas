'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';
import type { Session, User as SupaUser } from '@supabase/supabase-js';
import { getSupabaseBrowser } from './supabase/client';

export type User = {
  id: string;
  nome: string;
  email: string;
  cargo: string;
  empresa: string;
  avatar: string;
  role: 'user' | 'admin';
};

function deriveUser(su: SupaUser, profile?: { full_name?: string | null; role?: string | null }): User {
  const nome = profile?.full_name || (su.user_metadata?.full_name as string) || (su.user_metadata?.name as string) || su.email?.split('@')[0] || 'Usuário';
  const initials = nome.split(' ').map((p) => p[0]).slice(0, 2).join('').toUpperCase();
  return {
    id: su.id,
    nome,
    email: su.email || '',
    cargo: (su.user_metadata?.cargo as string) || 'Membro',
    empresa: (su.user_metadata?.empresa as string) || '',
    avatar: initials || 'U',
    role: (profile?.role as 'user' | 'admin') || 'user',
  };
}

type AuthResult = { success: boolean; error?: string };

type AuthContextType = {
  user: User | null;
  session: Session | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<AuthResult>;
  register: (email: string, password: string, nome: string) => Promise<AuthResult>;
  loginWithGoogle: () => Promise<void>;
  resetPassword: (email: string) => Promise<AuthResult>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

const MSG: Record<string, string> = {
  'Invalid login credentials': 'E-mail ou senha incorretos.',
  'Email not confirmed': 'Confirme seu e-mail antes de entrar.',
  'User already registered': 'Este e-mail já está cadastrado. Faça login.',
  'Password should be at least 6 characters': 'A senha deve ter ao menos 6 caracteres.',
};
const tr = (m?: string) => (m && MSG[m]) || m || 'Ocorreu um erro. Tente novamente.';

export function AuthProvider({ children }: { children: ReactNode }) {
  const supabase = getSupabaseBrowser();
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  const loadProfile = useCallback(async (su: SupaUser) => {
    const { data } = await supabase.from('profiles').select('full_name, role').eq('id', su.id).single();
    setUser(deriveUser(su, data || undefined));
  }, [supabase]);

  useEffect(() => {
    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setSession(data.session);
      if (data.session?.user) loadProfile(data.session.user);
      setLoading(false);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, sess) => {
      setSession(sess);
      if (sess?.user) loadProfile(sess.user);
      else setUser(null);
    });
    return () => { mounted = false; sub.subscription.unsubscribe(); };
  }, [supabase, loadProfile]);

  const login = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) return { success: false, error: tr(error.message) };
    return { success: true };
  }, [supabase]);

  const register = useCallback(async (email: string, password: string, nome: string): Promise<AuthResult> => {
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(), password,
      options: { data: { full_name: nome } },
    });
    if (error) return { success: false, error: tr(error.message) };
    // com autoconfirm, a sessão já vem ativa
    if (data.session) return { success: true };
    // caso confirmação por e-mail esteja ativa
    return { success: true };
  }, [supabase]);

  const loginWithGoogle = useCallback(async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/dashboard` },
    });
  }, [supabase]);

  const resetPassword = useCallback(async (email: string): Promise<AuthResult> => {
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/login`,
    });
    if (error) return { success: false, error: tr(error.message) };
    return { success: true };
  }, [supabase]);

  const logout = useCallback(async () => {
    await supabase.auth.signOut();
    setUser(null);
    setSession(null);
  }, [supabase]);

  return (
    <AuthContext.Provider value={{ user, session, loading, login, register, loginWithGoogle, resetPassword, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

/** Helper para chamadas autenticadas à API: injeta o Bearer JWT da sessão. */
export async function authFetch(input: string, init: RequestInit = {}) {
  const supabase = getSupabaseBrowser();
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  const headers = new Headers(init.headers);
  if (token) headers.set('Authorization', `Bearer ${token}`);
  if (init.body && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
  return fetch(input, { ...init, headers });
}
