'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  FileText,
  Users,
  LayoutTemplate,
  BarChart3,
  Settings,
  Sparkles,
  ChevronRight,
  Search,
  Menu,
  X,
  Loader2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/lib/auth-context';
import { CommandPalette } from '@/components/dashboard/CommandPalette';
import { NotificationsDropdown } from '@/components/dashboard/NotificationsDropdown';
import { UserMenu } from '@/components/dashboard/UserMenu';

const navItems = [
  { label: 'Visão geral', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Propostas', href: '/dashboard/propostas', icon: FileText },
  { label: 'Clientes', href: '/dashboard/clientes', icon: Users },
  { label: 'Templates', href: '/dashboard/templates', icon: LayoutTemplate },
  { label: 'Analytics', href: '/dashboard/analytics', icon: BarChart3 },
  { label: 'Configurações', href: '/dashboard/configuracoes', icon: Settings },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/login');
    }
  }, [user, loading, router]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 text-[#c1fbd4] animate-spin" />
          <p className="text-sm text-white/40">Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <CommandPaletteWrapper open={paletteOpen} setOpen={setPaletteOpen} />

      {/* Sidebar - desktop */}
      <aside className="hidden lg:flex fixed inset-y-0 left-0 w-60 flex-col border-r border-white/10 bg-black z-40">
        <SidebarContent pathname={pathname} />
      </aside>

      {/* Sidebar - mobile */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed inset-y-0 left-0 w-64 flex flex-col border-r border-white/10 bg-black z-50 lg:hidden"
            >
              <SidebarContent pathname={pathname} onNavigate={() => setMobileOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="lg:pl-60">
        {/* Topbar */}
        <header className="sticky top-0 z-30 h-16 border-b border-white/10 bg-black/70 backdrop-blur-xl">
          <div className="h-full px-4 sm:px-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 flex-1">
              <button
                className="lg:hidden text-white/60 hover:text-white"
                onClick={() => setMobileOpen(true)}
                aria-label="Abrir menu"
              >
                <Menu className="h-5 w-5" />
              </button>
              <button
                onClick={() => setPaletteOpen(true)}
                className="relative hidden sm:flex items-center gap-2 flex-1 max-w-md h-9 px-3 rounded-lg bg-white/5 border border-white/10 text-sm text-white/30 hover:border-white/20 hover:text-white/50 transition-colors"
              >
                <Search className="h-4 w-4" />
                <span>Buscar ou digitar comando...</span>
                <kbd className="ml-auto flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] text-white/30 border border-white/10">
                  ⌘K
                </kbd>
              </button>
              <button
                onClick={() => setPaletteOpen(true)}
                className="sm:hidden h-9 w-9 rounded-lg border border-white/10 flex items-center justify-center text-white/60"
                aria-label="Buscar"
              >
                <Search className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <Button
                size="sm"
                className="bg-[#c1fbd4] text-black hover:bg-[#c1fbd4]/90 rounded-full gap-1.5"
                asChild
              >
                <Link href="/dashboard/propostas">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Nova proposta</span>
                  <span className="sm:hidden">Nova</span>
                </Link>
              </Button>
              <NotificationsDropdown />
              <UserMenu />
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

function CommandPaletteWrapper({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (v: boolean) => void;
}) {
  // CommandPalette manages its own state via Cmd+K; this wrapper
  // allows the topbar search button to also open it.
  // We render CommandPalette always; it listens to its own keyboard shortcut.
  // For button-triggered open, we dispatch a custom keyboard event.
  useEffect(() => {
    if (open) {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true }));
    }
  }, [open]);

  return <CommandPalette />;
}

function SidebarContent({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <>
      <div className="h-16 flex items-center gap-2.5 px-5 border-b border-white/10">
        <Link href="/dashboard" onClick={onNavigate} className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#c1fbd4] to-[#7dd3a0] flex items-center justify-center shadow-glow-green">
            <Sparkles className="h-4 w-4 text-black" strokeWidth={2.5} />
          </div>
          <span className="font-display text-lg tracking-tight text-white">
            Propora
          </span>
        </Link>
        {onNavigate && (
          <button onClick={onNavigate} className="ml-auto lg:hidden text-white/60">
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={`group flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all ${
                active
                  ? 'bg-white/10 text-white border border-white/10'
                  : 'text-white/50 hover:text-white hover:bg-white/5 border border-transparent'
              }`}
            >
              <item.icon className="h-4 w-4" strokeWidth={1.75} />
              <span className="flex-1">{item.label}</span>
              {active && <ChevronRight className="h-3.5 w-3.5 text-white/40" />}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/10">
        <div className="rounded-xl border border-[#c1fbd4]/20 bg-gradient-to-b from-[#c1fbd4]/[0.06] to-transparent p-4">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles className="h-3.5 w-3.5 text-[#c1fbd4]" />
            <span className="text-xs text-white font-medium">Plano Pro</span>
          </div>
          <p className="text-[11px] text-white/50 leading-relaxed mb-3">
            42 de 100 propostas usadas este mês.
          </p>
          <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
            <div className="h-full w-[42%] rounded-full bg-gradient-to-r from-[#c1fbd4] to-[#7dd3a0]" />
          </div>
        </div>
      </div>
    </>
  );
}
