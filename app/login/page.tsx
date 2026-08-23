'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail, Lock, Eye, EyeOff, ArrowRight, ArrowLeft, Check, Loader2,
  Shield, Terminal, User, Sparkles,
} from 'lucide-react';
import { useAuth } from '@/lib/auth-context';
import { loadTurnstile, ensureHuman, TURNSTILE_SITE_KEY } from '@/lib/turnstile-client';

type Mode = 'login' | 'register';

export default function LoginPage() {
  const router = useRouter();
  const { user, login, register, loginWithGoogle, resetPassword } = useAuth();
  const [mode, setMode] = useState<Mode>('login');
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  useEffect(() => {
    if (user) router.replace(user.role === 'admin' ? '/admin' : '/dashboard');
  }, [user, router]);

  useEffect(() => { loadTurnstile(); }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(''); setNotice('');
    const human = await ensureHuman();
    if (!human.ok) { setError(human.reason ?? 'Verificação anti-robô falhou.'); return; }
    setLoading(true);
    const result = mode === 'login'
      ? await login(email, password)
      : await register(email, password, nome);
    if (result.success) {
      router.replace('/dashboard');
    } else {
      setError(result.error ?? 'Erro ao continuar');
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setGoogleLoading(true);
    setError('');
    try { await loginWithGoogle(); } catch { setError('Não foi possível conectar com o Google.'); setGoogleLoading(false); }
  };

  const handleReset = async () => {
    if (!email) { setError('Digite seu e-mail para redefinir a senha.'); return; }
    const r = await resetPassword(email);
    if (r.success) setNotice('Enviamos um link de redefinição para seu e-mail.');
    else setError(r.error || 'Erro ao enviar redefinição.');
  };

  return (
    <div className="min-h-screen bg-[#08080c] flex text-white font-mono">
      {/* Left: form */}
      <div className="flex-1 flex flex-col justify-center px-6 sm:px-12 lg:px-20 xl:px-28 relative">
        <a href="/" className="absolute top-8 left-6 sm:left-12 lg:left-20 xl:left-28 flex items-center gap-2 text-sm text-white/40 hover:text-white transition-colors">
          <ArrowLeft className="h-4 w-4" /> Voltar ao site
        </a>

        <div className="w-full max-w-sm mx-auto">
          {/* Logo */}
          <div className="flex items-center gap-2.5 mb-10">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-[#a78bfa] to-[#7c3aed] flex items-center justify-center shadow-[0_0_24px_-4px_rgba(139,92,246,0.6)]">
              <Terminal className="h-4.5 w-4.5 text-white" strokeWidth={2.5} />
            </div>
            <span className="text-lg tracking-tight text-white font-semibold">
              Propostas<span className="text-[#a78bfa]">.ai</span>
            </span>
          </div>

          <motion.div key={mode} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <h1 className="text-3xl text-white tracking-tight font-sans font-semibold">
              {mode === 'login' ? 'Bem-vindo de volta' : 'Crie sua conta'}
            </h1>
            <p className="mt-2 text-sm text-white/45 font-sans">
              {mode === 'login'
                ? 'Entre para continuar gerando propostas com IA.'
                : '7 dias grátis. Sem cartão. Cancele quando quiser.'}
            </p>
          </motion.div>

          {/* Google */}
          <button
            onClick={handleGoogle}
            disabled={googleLoading}
            className="mt-6 w-full h-11 rounded-lg border border-white/12 bg-white/[0.04] hover:bg-white/[0.08] transition-colors flex items-center justify-center gap-3 text-sm font-sans disabled:opacity-60"
          >
            {googleLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : (
              <svg className="h-4 w-4" viewBox="0 0 24 24"><path fill="#EA4335" d="M12 10.8v3.6h5.1c-.2 1.3-1.5 3.9-5.1 3.9-3.1 0-5.6-2.5-5.6-5.7S8.9 6.9 12 6.9c1.8 0 2.9.7 3.6 1.4l2.5-2.4C16.5 4.3 14.4 3.3 12 3.3 6.9 3.3 2.8 7.4 2.8 12.6S6.9 21.9 12 21.9c5.2 0 8.6-3.6 8.6-8.7 0-.6-.1-1-.2-1.5H12z"/></svg>
            )}
            Continuar com Google
          </button>

          <div className="my-5 flex items-center gap-3 text-xs text-white/30">
            <div className="h-px flex-1 bg-white/10" /> ou <div className="h-px flex-1 bg-white/10" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 font-sans">
            <AnimatePresence mode="popLayout">
              {mode === 'register' && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
                  <label className="block text-xs text-white/45 mb-2">Nome</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
                    <input value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Seu nome" required={mode === 'register'}
                      className="w-full h-11 pl-10 pr-3 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#a78bfa]/50 focus:bg-white/[0.07] transition-colors" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div>
              <label className="block text-xs text-white/45 mb-2">E-mail</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="seu@email.com" required
                  className="w-full h-11 pl-10 pr-3 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#a78bfa]/50 focus:bg-white/[0.07] transition-colors" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs text-white/45">Senha</label>
                {mode === 'login' && (
                  <button type="button" onClick={handleReset} className="text-xs text-[#a78bfa] hover:underline">Esqueceu a senha?</button>
                )}
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
                <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required minLength={6}
                  className="w-full h-11 pl-10 pr-10 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#a78bfa]/50 focus:bg-white/[0.07] transition-colors" />
                <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60" aria-label="Mostrar senha">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <AnimatePresence>
              {error && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                  className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-xs text-red-300">{error}</motion.div>
              )}
              {notice && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                  className="rounded-lg border border-[#a78bfa]/25 bg-[#a78bfa]/10 px-4 py-3 text-xs text-[#c4b5fd]">{notice}</motion.div>
              )}
            </AnimatePresence>

            {TURNSTILE_SITE_KEY && (
              <div className="cf-turnstile" data-sitekey={TURNSTILE_SITE_KEY} data-theme="dark" data-language="pt-br" data-size="flexible" />
            )}

            <button type="submit" disabled={loading}
              className="group w-full h-11 rounded-lg bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] text-white font-medium text-sm hover:brightness-110 transition flex items-center justify-center gap-2 disabled:opacity-60 shadow-[0_0_24px_-6px_rgba(139,92,246,0.7)]">
              {loading ? <><Loader2 className="h-4 w-4 animate-spin" /> {mode === 'login' ? 'Entrando...' : 'Criando conta...'}</>
                : <>{mode === 'login' ? 'Entrar' : 'Criar conta grátis'} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" /></>}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-white/40 font-sans">
            {mode === 'login' ? 'Não tem uma conta?' : 'Já tem conta?'}{' '}
            <button onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); setNotice(''); }} className="text-[#a78bfa] hover:underline font-medium">
              {mode === 'login' ? 'Criar conta grátis' : 'Fazer login'}
            </button>
          </p>

          <div className="mt-8 flex items-center justify-center gap-6 text-xs text-white/30 font-sans">
            <span className="flex items-center gap-1.5"><Shield className="h-3.5 w-3.5" /> Criptografia ponta a ponta</span>
            <span className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5" /> LGPD</span>
          </div>
        </div>
      </div>

      {/* Right: visual panel */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden border-l border-white/10 bg-[#0a0a12]">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(139,92,246,0.16), transparent 70%)' }} />
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)', backgroundSize: '56px 56px' }} />

        <div className="relative flex flex-col justify-center px-16 xl:px-24 w-full">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#a78bfa]/25 bg-[#a78bfa]/10 px-3 py-1 text-xs text-[#c4b5fd] mb-8 font-sans">
              <Sparkles className="h-3 w-3" /> Motor de IA NVIDIA + CLI para devs
            </div>

            <h2 className="text-4xl xl:text-5xl text-white tracking-tight leading-[1.1] font-sans font-semibold">
              Propostas que fecham,<br />
              <span className="bg-gradient-to-r from-[#a78bfa] via-white to-[#a78bfa] bg-clip-text text-transparent">geradas por IA.</span>
            </h2>
            <p className="mt-6 text-white/50 text-lg leading-relaxed max-w-md font-sans">
              Do briefing à proposta pronta em segundos — no editor ou pelo terminal com a nossa CLI.
            </p>

            {/* Terminal mockup */}
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}
              className="mt-12 rounded-xl border border-white/12 bg-black/50 backdrop-blur max-w-md overflow-hidden shadow-2xl">
              <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-white/10 bg-white/[0.03]">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
                <span className="ml-2 text-[11px] text-white/40">propostas-cli</span>
              </div>
              <div className="p-4 text-[13px] leading-relaxed">
                <div className="text-white/50">$ <span className="text-white">propostas gerar \</span></div>
                <div className="text-white/50 pl-4">--cliente <span className="text-[#a78bfa]">&quot;Vertex Digital&quot;</span> \</div>
                <div className="text-white/50 pl-4">--escopo <span className="text-[#a78bfa]">&quot;e-commerce B2B&quot;</span></div>
                <div className="mt-2 text-emerald-400">✓ Proposta gerada em 3.2s</div>
                <div className="text-white/40">→ PRP-2026-0192 · R$ 86.500 · PDF pronto</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
