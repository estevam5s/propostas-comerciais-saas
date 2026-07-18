'use client';

import { useRouter } from 'next/navigation';
import { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogOut, User, Settings, ChevronDown } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';

export function UserMenu() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const handleLogout = () => {
    logout();
    router.replace('/login');
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full hover:bg-white/5 transition-colors py-1 pr-2 pl-1"
      >
        <div className="h-9 w-9 rounded-full bg-gradient-to-br from-[#c1fbd4] to-[#7dd3a0] flex items-center justify-center text-black text-xs font-semibold">
          {user?.avatar ?? 'VC'}
        </div>
        <ChevronDown className="h-3.5 w-3.5 text-white/40 hidden sm:block" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-12 w-64 rounded-2xl border border-white/15 bg-[#0a0a0a] shadow-2xl overflow-hidden z-50"
          >
            <div className="px-4 py-3 border-b border-white/10">
              <div className="text-sm text-white font-medium">{user?.nome}</div>
              <div className="text-xs text-white/40">{user?.email}</div>
            </div>
            <div className="p-2">
              <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors">
                <User className="h-4 w-4" />
                Meu perfil
              </button>
              <button
                onClick={() => router.push('/dashboard/configuracoes')}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors"
              >
                <Settings className="h-4 w-4" />
                Configurações
              </button>
            </div>
            <div className="p-2 border-t border-white/10">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-red-300 hover:bg-red-500/10 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                Sair da conta
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
