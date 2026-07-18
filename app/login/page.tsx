'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  ArrowLeft,
  Check,
  Loader2,
  Shield,
  Zap,
  FileText,
} from 'lucide-react';
import { useAuth } from '@/lib/auth-context';

export default function LoginPage() {
  const router = useRouter();
  const { user, login } = useAuth();
  const [email, setEmail] = useState('usuario@usuario.com');
  const [password, setPassword] = useState('usuario123');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) router.replace('/dashboard');
  }, [user, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = await login(email, password);
    if (result.success) {
      router.replace('/dashboard');
    } else {
      setError(result.error ?? 'Erro ao entrar');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black flex">
      {/* Left: form */}
      <div className="flex-1 flex flex-col justify-center px-6 sm:px-12 lg:px-20 xl:px-32 relative">
        {/* Back to home */}
        <a
          href="/"
          className="absolute top-8 left-6 sm:left-12 lg:left-20 xl:left-32 flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar ao site
        </a>

        <div className="w-full max-w-sm mx-auto">
          {/* Logo */}
          <div className="flex items-center gap-2.5 mb-12">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-[#c1fbd4] to-[#7dd3a0] flex items-center justify-center shadow-glow-green">
              <Sparkles className="h-4.5 w-4.5 text-black" strokeWidth={2.5} />
            </div>
            <span className="font-display text-xl tracking-tight text-white">
              Propora
            </span>
          </div>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-display text-3xl text-white tracking-tight">
              Bem-vindo de volta
            </h1>
            <p className="mt-2 text-sm text-white/50">
              Entre na sua conta para continuar criando propostas.
            </p>
          </motion.div>

          {/* Demo credentials banner */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-6 rounded-xl border border-[#c1fbd4]/20 bg-[#c1fbd4]/[0.06] p-4"
          >
            <div className="flex items-center gap-2 mb-2">
              <Check className="h-3.5 w-3.5 text-[#c1fbd4]" strokeWidth={2.5} />
              <span className="text-xs text-white font-medium">
                Credenciais de demonstração
              </span>
            </div>
            <div className="space-y-1 text-xs text-white/50">
              <div className="flex items-center gap-2">
                <span className="text-white/30 w-12">E-mail:</span>
                <span className="text-white/80 font-mono">usuario@usuario.com</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-white/30 w-12">Senha:</span>
                <span className="text-white/80 font-mono">usuario123</span>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            onSubmit={handleSubmit}
            className="mt-6 space-y-4"
          >
            <div>
              <label className="block text-xs text-white/50 mb-2">E-mail</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu@email.com"
                  className="w-full h-11 pl-10 pr-3 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#c1fbd4]/40 focus:bg-white/[0.07] transition-colors"
                  required
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs text-white/50">Senha</label>
                <a href="#" className="text-xs text-[#c1fbd4] hover:underline">
                  Esqueceu a senha?
                </a>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/30" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-11 pl-10 pr-10 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#c1fbd4]/40 focus:bg-white/[0.07] transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
                  aria-label="Mostrar senha"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-white/20 bg-white/5 accent-[#c1fbd4]" />
              <span className="text-xs text-white/50">Manter conectado neste dispositivo</span>
            </label>

            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-xs text-red-300"
                >
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            <button
              type="submit"
              disabled={loading}
              className="group w-full h-11 rounded-lg bg-[#c1fbd4] text-black font-medium text-sm hover:bg-[#c1fbd4]/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Entrando...
                </>
              ) : (
                <>
                  Entrar
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </motion.form>

          <p className="mt-6 text-center text-xs text-white/40">
            Não tem uma conta?{' '}
            <a href="#" className="text-[#c1fbd4] hover:underline">
              Criar conta grátis
            </a>
          </p>

          <div className="mt-8 flex items-center justify-center gap-6 text-xs text-white/30">
            <span className="flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5" /> Criptografia ponta a ponta
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5" /> LGPD compliant
            </span>
          </div>
        </div>
      </div>

      {/* Right: visual panel */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden border-l border-white/10 bg-[#0a0a0a]">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(193,251,212,0.08), transparent 70%)',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />

        <div className="relative flex flex-col justify-center px-16 xl:px-24 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/70 mb-8">
              <Zap className="h-3 w-3 text-[#c1fbd4]" />
              Plataforma de propostas com IA
            </div>

            <h2 className="font-display text-4xl xl:text-5xl text-white tracking-tight leading-[1.1] text-balance">
              Propostas que fecham,
              <br />
              <span className="bg-gradient-to-r from-[#c1fbd4] via-white to-[#c1fbd4] bg-clip-text text-transparent">
                em minutos.
              </span>
            </h2>

            <p className="mt-6 text-white/50 text-lg leading-relaxed max-w-md">
              Junte-se a mais de 1.280 empresas que automatizaram sua operação
              comercial com a Propora.
            </p>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6 max-w-md">
              {[
                { value: '1.280+', label: 'Empresas' },
                { value: '148k', label: 'Propostas criadas' },
                { value: '64%', label: 'Conversão média' },
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                >
                  <div className="text-2xl font-display text-white">{s.value}</div>
                  <div className="text-xs text-white/40 mt-1">{s.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Floating mockup */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-12 relative"
            >
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="glass rounded-xl p-4 max-w-sm card-shadow-dark"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-7 w-7 rounded-md bg-[#c1fbd4] flex items-center justify-center">
                    <FileText className="h-3.5 w-3.5 text-black" strokeWidth={2.5} />
                  </div>
                  <span className="text-xs text-white/80">Proposta assinada</span>
                </div>
                <div className="text-2xl font-display text-white">R$ 24.800</div>
                <div className="text-xs text-white/40 mt-1">Marina Costa · Nimbus</div>
                <div className="mt-3 h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 1.5, delay: 0.8 }}
                    className="h-full rounded-full bg-gradient-to-r from-[#7dd3a0] to-[#c1fbd4]"
                  />
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
