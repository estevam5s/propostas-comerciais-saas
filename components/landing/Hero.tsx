'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Sparkles, FileText, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current || !mockupRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      mockupRef.current.style.transform = `perspective(1200px) rotateY(${x * 4}deg) rotateX(${-y * 3}deg) translateZ(0)`;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${x * 30}px, ${y * 30}px)`;
      }
    };

    const node = heroRef.current;
    node?.addEventListener('mousemove', handleMouseMove);
    return () => node?.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen bg-black overflow-hidden pt-16"
    >
      {/* Background layers */}
      <div className="absolute inset-0 noise-bg opacity-60" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(139,92,246,0.10), transparent 70%)',
        }}
      />
      <div
        ref={glowRef}
        className="absolute top-1/4 left-1/2 -translate-x-1/2 h-[600px] w-[600px] rounded-full opacity-40 blur-3xl transition-transform duration-300 ease-out"
        style={{
          background:
            'radial-gradient(circle, rgba(139,92,246,0.25), transparent 70%)',
        }}
      />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 pt-20 pb-24 lg:pt-28">
        {/* Announcement pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex justify-center"
        >
          <a
            href="#recursos"
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 backdrop-blur-md px-4 py-1.5 text-xs text-white/80 hover:border-white/25 transition-colors"
          >
            <span className="flex items-center gap-1.5">
              <span className="flex h-1.5 w-1.5 rounded-full bg-[#a78bfa] animate-pulse" />
              Novo: gere propostas pelo terminal com a nossa CLI
            </span>
            <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
          </a>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 text-center font-display text-white text-balance text-5xl sm:text-6xl lg:text-7xl leading-[1.05] tracking-tight"
        >
          Propostas comerciais
          <br />
          <span className="text-white/40">profissionais em</span>{' '}
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-[#a78bfa] via-white to-[#a78bfa] bg-clip-text text-transparent">
              minutos
            </span>
            <svg
              className="absolute -bottom-2 left-0 w-full"
              viewBox="0 0 300 12"
              fill="none"
              preserveAspectRatio="none"
            >
              <motion.path
                d="M2 9 Q 75 2, 150 6 T 298 5"
                stroke="#a78bfa"
                strokeWidth="2"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, delay: 0.6 }}
              />
            </svg>
          </span>
          <span className="text-white/40">,</span>
          <br />
          <span className="text-white">geradas por IA.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="mt-8 mx-auto max-w-2xl text-center text-lg text-white/60 leading-relaxed text-balance"
        >
          Descreva o cliente e o escopo — a IA da NVIDIA escreve a proposta
          inteira em segundos. Editor com blocos, PDF white-label e uma CLI
          para gerar propostas direto do seu terminal.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Button
            size="lg"
            className="group rounded-full bg-white text-black hover:bg-white/90 px-7 h-12 text-base shadow-glow-white"
            asChild
          >
            <a href="/login" className="flex items-center gap-2">
              Começar agora — é grátis
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </Button>
          <Button
            size="lg"
            variant="ghost"
            className="group rounded-full text-white hover:bg-white/10 px-7 h-12 text-base border border-white/15"
            asChild
          >
            <a href="/login" className="flex items-center gap-2">
              <Play className="h-4 w-4 fill-white" />
              Ver demonstração
            </a>
          </Button>
        </motion.div>

        {/* Trust line */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-6 text-center text-xs text-white/40 flex items-center justify-center gap-4 flex-wrap"
        >
          <span className="flex items-center gap-1.5">
            <Check className="h-3 w-3 text-[#a78bfa]" /> Sem cartão de crédito
          </span>
          <span className="flex items-center gap-1.5">
            <Check className="h-3 w-3 text-[#a78bfa]" /> 7 dias grátis
          </span>
          <span className="flex items-center gap-1.5">
            <Check className="h-3 w-3 text-[#a78bfa]" /> Cancele quando quiser
          </span>
        </motion.p>

        {/* Product mockup */}
        <motion.div
          initial={{ opacity: 0, y: 60, rotateX: 12 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 relative perspective-1000"
        >
          <div
            ref={mockupRef}
            className="relative mx-auto max-w-5xl preserve-3d transition-transform duration-200 ease-out"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Glow behind */}
            <div className="absolute -inset-4 bg-gradient-to-r from-[#a78bfa]/20 via-transparent to-[#a78bfa]/20 blur-3xl opacity-60" />

            {/* Browser window */}
            <div className="relative rounded-xl overflow-hidden border border-white/15 card-shadow-dark bg-[#0a0a0a]">
              {/* Browser bar */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/5">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-white/15" />
                  <div className="h-3 w-3 rounded-full bg-white/15" />
                  <div className="h-3 w-3 rounded-full bg-white/15" />
                </div>
                <div className="mx-auto flex items-center gap-2 rounded-md bg-white/5 px-3 py-1 text-[11px] text-white/40">
                  app.propostas.ai/gerar
                </div>
              </div>

              {/* App content */}
              <div className="grid grid-cols-12 min-h-[460px]">
                {/* Sidebar */}
                <div className="col-span-3 border-r border-white/10 p-4 hidden sm:block">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="h-7 w-7 rounded-md bg-gradient-to-br from-[#a78bfa] to-[#7c3aed]" />
                    <div className="text-sm text-white font-medium">Propostas.ai</div>
                  </div>
                  <div className="space-y-1">
                    {[
                      { label: 'Dashboard', active: false },
                      { label: 'Propostas', active: true },
                      { label: 'Clientes', active: false },
                      { label: 'Templates', active: false },
                      { label: 'Analytics', active: false },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className={`flex items-center gap-2 px-3 py-2 rounded-md text-xs ${
                          item.active
                            ? 'bg-white/10 text-white'
                            : 'text-white/50'
                        }`}
                      >
                        <div className="h-3 w-3 rounded-sm bg-white/20" />
                        {item.label}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Main panel */}
                <div className="col-span-12 sm:col-span-9 p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <div className="text-xs text-white/40 mb-1">Nova proposta</div>
                      <div className="text-lg text-white font-medium">
                        Proposta — Acme Studios
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <div className="h-8 px-3 rounded-md border border-white/15 text-xs text-white/70 flex items-center">
                        Rascunho
                      </div>
                      <div className="h-8 px-3 rounded-md bg-[#a78bfa] text-black text-xs font-medium flex items-center gap-1.5">
                        <Sparkles className="h-3 w-3" />
                        Gerar com IA
                      </div>
                    </div>
                  </div>

                  {/* AI prompt box */}
                  <div className="rounded-lg border border-white/10 bg-white/5 p-4 mb-5">
                    <div className="flex items-start gap-3">
                      <div className="h-8 w-8 rounded-md bg-gradient-to-br from-[#a78bfa] to-[#7c3aed] flex items-center justify-center shrink-0">
                        <Sparkles className="h-4 w-4 text-black" />
                      </div>
                      <div className="flex-1">
                        <div className="text-xs text-white/50 mb-1">
                          Descreva a proposta
                        </div>
                        <div className="text-sm text-white/80 leading-relaxed">
                          Proposta de redesign de marca e identidade visual para
                          Acme Studios. Inclui pesquisa, 3 conceitos, manual da
                          marca e aplicação em papelaria.
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Generated proposal preview */}
                  <div className="rounded-lg border border-white/10 bg-white p-5">
                    <div className="flex items-center justify-between mb-4 pb-3 border-b border-zinc-100">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-zinc-400" />
                        <span className="text-xs text-zinc-500">
                          Pré-visualização
                        </span>
                      </div>
                      <span className="text-[10px] text-zinc-400">
                        Gerado em 8s
                      </span>
                    </div>
                    <div className="space-y-3">
                      <div className="text-base font-semibold text-zinc-900">
                        Proposta de Redesign de Marca
                      </div>
                      <div className="h-2 w-full bg-zinc-100 rounded-full" />
                      <div className="h-2 w-5/6 bg-zinc-100 rounded-full" />
                      <div className="h-2 w-4/6 bg-zinc-100 rounded-full" />
                      <div className="grid grid-cols-3 gap-3 pt-3">
                        {[1, 2, 3].map((i) => (
                          <div
                            key={i}
                            className="rounded-md border border-zinc-100 p-3"
                          >
                            <div className="h-1.5 w-12 bg-zinc-200 rounded-full mb-2" />
                            <div className="h-2 w-full bg-zinc-100 rounded-full mb-1" />
                            <div className="h-2 w-2/3 bg-zinc-100 rounded-full" />
                          </div>
                        ))}
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-zinc-100">
                        <div className="text-xs text-zinc-500">Valor total</div>
                        <div className="text-base font-semibold text-zinc-900">
                          R$ 24.800
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating cards */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-6 top-1/3 hidden lg:block"
              style={{ transform: 'translateZ(60px)' }}
            >
              <div className="glass rounded-xl p-4 w-56 card-shadow-dark">
                <div className="flex items-center gap-2 mb-3">
                  <div className="h-7 w-7 rounded-md bg-[#a78bfa] flex items-center justify-center">
                    <Check className="h-4 w-4 text-black" strokeWidth={3} />
                  </div>
                  <div className="text-xs text-white/80">Assinatura digital</div>
                </div>
                <div className="text-[10px] text-white/50">
                  Cliente assinou há 2 minutos
                </div>
                <div className="mt-2 h-8 rounded-md bg-white/10 flex items-center justify-center text-[10px] text-[#a78bfa]">
                  Documento assinado
                </div>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="absolute -right-6 top-2/3 hidden lg:block"
              style={{ transform: 'translateZ(40px)' }}
            >
              <div className="glass rounded-xl p-4 w-52 card-shadow-dark">
                <div className="text-[10px] text-white/50 mb-2">
                  Taxa de conversão
                </div>
                <div className="text-2xl font-display text-white">68%</div>
                <div className="mt-2 flex items-end gap-1 h-8">
                  {[40, 55, 35, 70, 60, 85, 68].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-sm bg-gradient-to-t from-[#a78bfa]/40 to-[#a78bfa]"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none" />
    </section>
  );
}
