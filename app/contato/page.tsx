'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { MarketingShell, PageHero } from '@/components/landing/MarketingShell';
import { GlowButton } from '@/components/landing/HoverCard';
import { Mail, MapPin, Phone, MessageSquare, Check } from 'lucide-react';

export default function ContatoPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ nome: '', email: '', empresa: '', mensagem: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ nome: '', email: '', empresa: '', mensagem: '' });
  };

  return (
    <MarketingShell>
      <PageHero
        badge="Contato"
        title="Fale"
        highlight="conosco"
        subtitle="Vendas, suporte, parcerias ou apenas um oi. Estamos aqui para ajudar."
      />
      <section className="pb-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Contact info */}
            <div className="space-y-4">
              {[
                { icon: Mail, label: 'E-mail', value: 'contato@propostas-comerciais-saas.vercel.app' },
                { icon: Phone, label: 'Telefone', value: '+55 11 3000-0000' },
                { icon: MapPin, label: 'Endereço', value: 'Av. Paulista, 1572 — São Paulo, SP' },
                { icon: MessageSquare, label: 'Chat', value: 'Disponível 9h–18h (BRT)' },
              ].map((c, i) => (
                <motion.div
                  key={c.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-white/20 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                      <c.icon className="h-4 w-4 text-white/60" strokeWidth={1.75} />
                    </div>
                    <div>
                      <div className="text-xs text-white/40">{c.label}</div>
                      <div className="text-sm text-white">{c.value}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-2 rounded-2xl border border-white/10 bg-white/[0.02] p-6"
            >
              {sent ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div className="h-14 w-14 rounded-full bg-[#c1fbd4] flex items-center justify-center mb-4">
                    <Check className="h-7 w-7 text-black" strokeWidth={2.5} />
                  </div>
                  <h3 className="text-white font-medium text-lg">Mensagem enviada!</h3>
                  <p className="text-sm text-white/50 mt-1">Respondemos em até 24 horas úteis.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-white/50 mb-2">Nome</label>
                      <input
                        required
                        value={form.nome}
                        onChange={(e) => setForm({ ...form, nome: e.target.value })}
                        className="w-full h-11 px-3 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#c1fbd4]/40 transition-colors"
                        placeholder="Seu nome"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-white/50 mb-2">E-mail</label>
                      <input
                        required
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full h-11 px-3 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#c1fbd4]/40 transition-colors"
                        placeholder="seu@email.com"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-white/50 mb-2">Empresa</label>
                    <input
                      value={form.empresa}
                      onChange={(e) => setForm({ ...form, empresa: e.target.value })}
                      className="w-full h-11 px-3 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#c1fbd4]/40 transition-colors"
                      placeholder="Nome da empresa"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-white/50 mb-2">Mensagem</label>
                    <textarea
                      required
                      rows={5}
                      value={form.mensagem}
                      onChange={(e) => setForm({ ...form, mensagem: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#c1fbd4]/40 transition-colors resize-none"
                      placeholder="Como podemos ajudar?"
                    />
                  </div>
                  <button
                    type="submit"
                    className="group w-full h-11 rounded-full bg-[#c1fbd4] text-black font-medium text-sm hover:bg-[#c1fbd4]/90 transition-colors flex items-center justify-center gap-2"
                  >
                    Enviar mensagem
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
