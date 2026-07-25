'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Check, Eye, PenTool, Send, FileX, MessageSquare } from 'lucide-react';
import { atividades, type Atividade } from '@/lib/mock-data';

const activityIcons: Record<Atividade['tipo'], typeof Bell> = {
  criada: FileX,
  enviada: Send,
  visualizada: Eye,
  assinada: PenTool,
  recusada: FileX,
  comentario: MessageSquare,
};

const activityColors: Record<Atividade['tipo'], string> = {
  criada: 'text-zinc-400 bg-zinc-500/10',
  enviada: 'text-blue-300 bg-blue-500/10',
  visualizada: 'text-amber-300 bg-amber-500/10',
  assinada: 'text-[#c1fbd4] bg-[#c1fbd4]/10',
  recusada: 'text-red-300 bg-red-500/10',
  comentario: 'text-purple-300 bg-purple-500/10',
};

export function NotificationsDropdown() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="relative h-9 w-9 rounded-lg border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-white/20 transition-colors"
        aria-label="Notificações"
      >
        <Bell className="h-4 w-4" />
        <span className="absolute top-2 right-2 h-1.5 w-1.5 rounded-full bg-[#c1fbd4] animate-pulse" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-12 w-80 sm:w-96 rounded-2xl border border-white/15 bg-[#0a0a0a] shadow-2xl overflow-hidden z-50"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <span className="text-sm text-white font-medium">Notificações</span>
              <button className="text-xs text-[#c1fbd4] hover:underline flex items-center gap-1">
                <Check className="h-3 w-3" />
                Marcar todas como lidas
              </button>
            </div>

            <div className="max-h-96 overflow-y-auto">
              {atividades.map((a) => {
                const Icon = activityIcons[a.tipo];
                return (
                  <div
                    key={a.id}
                    className="flex items-start gap-3 px-4 py-3 border-b border-white/5 last:border-0 hover:bg-white/[0.03] transition-colors cursor-pointer"
                  >
                    <div className={`h-7 w-7 rounded-full flex items-center justify-center shrink-0 ${activityColors[a.tipo]}`}>
                      <Icon className="h-3.5 w-3.5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-white/80 leading-relaxed">{a.descricao}</p>
                      <p className="text-[10px] text-white/30 mt-0.5">
                        {a.proposta} · {a.timestamp}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="px-4 py-3 border-t border-white/10">
              <a href="/dashboard" className="text-xs text-white/50 hover:text-white text-center block">
                Ver todas as atividades
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
