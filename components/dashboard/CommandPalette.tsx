'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  FileText,
  Users,
  LayoutTemplate,
  BarChart3,
  Settings,
  LayoutDashboard,
  Plus,
  Sparkles,
  ArrowRight,
} from 'lucide-react';

type Command = {
  id: string;
  label: string;
  hint?: string;
  icon: typeof FileText;
  action: () => void;
  group: string;
};

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  const commands: Command[] = [
    { id: 'dash', label: 'Visão geral', icon: LayoutDashboard, group: 'Navegação', action: () => router.push('/dashboard') },
    { id: 'prop', label: 'Propostas', icon: FileText, group: 'Navegação', action: () => router.push('/dashboard/propostas') },
    { id: 'cli', label: 'Clientes', icon: Users, group: 'Navegação', action: () => router.push('/dashboard/clientes') },
    { id: 'temp', label: 'Templates', icon: LayoutTemplate, group: 'Navegação', action: () => router.push('/dashboard/templates') },
    { id: 'ana', label: 'Analytics', icon: BarChart3, group: 'Navegação', action: () => router.push('/dashboard/analytics') },
    { id: 'conf', label: 'Configurações', icon: Settings, group: 'Navegação', action: () => router.push('/dashboard/configuracoes') },
    { id: 'new', label: 'Nova proposta com IA', icon: Sparkles, group: 'Ações', action: () => router.push('/dashboard/propostas') },
    { id: 'newcli', label: 'Novo cliente', icon: Plus, group: 'Ações', action: () => router.push('/dashboard/clientes') },
    { id: 'newtemp', label: 'Novo template', icon: Plus, group: 'Ações', action: () => router.push('/dashboard/templates') },
  ];

  const filtered = commands.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  const groups = Array.from(new Set(filtered.map((c) => c.group)));

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelected((s) => Math.min(s + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelected((s) => Math.max(s - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const cmd = filtered[selected];
      if (cmd) {
        cmd.action();
        setOpen(false);
      }
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
            onClick={() => setOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.15 }}
            className="fixed left-1/2 top-[20%] -translate-x-1/2 w-full max-w-lg z-50 px-4"
          >
            <div className="rounded-2xl border border-white/15 bg-[#0a0a0a] shadow-2xl overflow-hidden">
              <div className="flex items-center gap-3 px-4 border-b border-white/10">
                <Search className="h-4 w-4 text-white/30" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSelected(0);
                  }}
                  onKeyDown={handleKey}
                  placeholder="Buscar ou digitar comando..."
                  className="flex-1 h-14 bg-transparent text-sm text-white placeholder:text-white/30 focus:outline-none"
                />
                <kbd className="hidden sm:flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] text-white/30 border border-white/10">
                  ESC
                </kbd>
              </div>

              <div className="max-h-80 overflow-y-auto p-2">
                {filtered.length === 0 && (
                  <div className="py-8 text-center text-sm text-white/40">
                    Nenhum comando encontrado.
                  </div>
                )}
                {groups.map((group) => (
                  <div key={group}>
                    <div className="px-3 py-2 text-[10px] uppercase tracking-wider text-white/30">
                      {group}
                    </div>
                    {filtered
                      .filter((c) => c.group === group)
                      .map((cmd) => {
                        const idx = filtered.indexOf(cmd);
                        return (
                          <button
                            key={cmd.id}
                            onClick={() => {
                              cmd.action();
                              setOpen(false);
                            }}
                            onMouseEnter={() => setSelected(idx)}
                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                              selected === idx
                                ? 'bg-white/10 text-white'
                                : 'text-white/60 hover:bg-white/5'
                            }`}
                          >
                            <cmd.icon className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                            <span className="flex-1 text-left">{cmd.label}</span>
                            {selected === idx && <ArrowRight className="h-3.5 w-3.5 text-white/30" />}
                          </button>
                        );
                      })}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
