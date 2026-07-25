'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowLeft } from 'lucide-react';

export function MarketingHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-black/70 backdrop-blur-xl border-b border-white/10'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#a78bfa] to-[#7c3aed] flex items-center justify-center shadow-glow-green">
            <Sparkles className="h-4 w-4 text-black" strokeWidth={2.5} />
          </div>
          <span className="font-display text-lg tracking-tight text-white">
            Propostas.ai
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="text-sm text-white/70 hover:text-white transition-colors px-4 py-2"
          >
            Entrar
          </Link>
          <Link
            href="/precos"
            className="rounded-full bg-white text-black hover:bg-white/90 px-5 py-2 text-sm font-medium transition-colors"
          >
            Começar grátis
          </Link>
        </div>
      </nav>
    </header>
  );
}

export function MarketingFooter() {
  const columns = [
    {
      title: 'Produto',
      links: [
        { label: 'Recursos', href: '/recursos' },
        { label: 'Templates', href: '/templates' },
        { label: 'Preços', href: '/precos' },
        { label: 'Integrações', href: '/integracoes' },
        { label: 'Novidades', href: '/novidades' },
      ],
    },
    {
      title: 'Empresa',
      links: [
        { label: 'Sobre', href: '/sobre' },
        { label: 'Blog', href: '/blog' },
        { label: 'Carreiras', href: '/carreiras' },
        { label: 'Imprensa', href: '/imprensa' },
        { label: 'Contato', href: '/contato' },
      ],
    },
    {
      title: 'Recursos',
      links: [
        { label: 'Central de ajuda', href: '/central-de-ajuda' },
        { label: 'Documentação', href: '/documentacao' },
        { label: 'API', href: '/api-docs' },
        { label: 'Status', href: '/status' },
        { label: 'Comunidade', href: '/comunidade' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacidade', href: '/privacidade' },
        { label: 'Termos', href: '/termos' },
        { label: 'Segurança', href: '/seguranca' },
        { label: 'LGPD', href: '/lgpd' },
        { label: 'Cookies', href: '/cookies' },
      ],
    },
  ];

  return (
    <footer className="relative bg-black border-t border-white/10 pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 lg:gap-12">
          <div className="col-span-2 md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#a78bfa] to-[#7c3aed] flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-black" strokeWidth={2.5} />
              </div>
              <span className="font-display text-lg text-white">Propostas.ai</span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              A plataforma de geração de propostas comerciais com IA para
              empresas que vendem todos os dias.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-white text-sm font-medium mb-4">{col.title}</h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white/40 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} Propostas.ai Tecnologia Ltda. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4 text-xs text-white/40">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-[#a78bfa] animate-pulse" />
              Todos os sistemas operacionais
            </span>
            <span>·</span>
            <span>Feito no Brasil</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function MarketingShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative bg-black min-h-screen">
      <MarketingHeader />
      <main className="pt-16">{children}</main>
      <MarketingFooter />
    </div>
  );
}

export function PageHero({
  badge,
  title,
  highlight,
  subtitle,
}: {
  badge: string;
  title: string;
  highlight?: string;
  subtitle: string;
}) {
  return (
    <section className="relative pt-20 pb-16 overflow-hidden">
      <div
        className="absolute inset-0 opacity-50"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(139,92,246,0.08), transparent 70%)',
        }}
      />
      <div className="relative mx-auto max-w-3xl px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/70 mb-6"
        >
          {badge}
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="font-display text-4xl lg:text-5xl text-white tracking-tight text-balance leading-[1.1]"
        >
          {title}{' '}
          {highlight && (
            <span className="bg-gradient-to-r from-[#a78bfa] to-white bg-clip-text text-transparent">
              {highlight}
            </span>
          )}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-5 text-white/50 text-lg leading-relaxed text-balance"
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  );
}

export function BackHome() {
  return (
    <div className="mx-auto max-w-7xl px-6 lg:px-8 pt-8">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar ao início
      </Link>
    </div>
  );
}
