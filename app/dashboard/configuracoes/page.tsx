'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Building2, Palette, CreditCard, Bell, Shield, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

const tabs = [
  { id: 'perfil', label: 'Perfil', icon: User },
  { id: 'empresa', label: 'Empresa', icon: Building2 },
  { id: 'identidade', label: 'Identidade visual', icon: Palette },
  { id: 'notificacoes', label: 'Notificações', icon: Bell },
  { id: 'seguranca', label: 'Segurança', icon: Shield },
  { id: 'faturamento', label: 'Faturamento', icon: CreditCard },
];

export default function ConfiguracoesPage() {
  const [activeTab, setActiveTab] = useState('perfil');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl text-white tracking-tight">Configurações</h1>
        <p className="mt-1 text-sm text-white/50">
          Gerencie sua conta, empresa e preferências da plataforma.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Tabs sidebar */}
        <div className="lg:col-span-1">
          <nav className="flex lg:flex-col gap-1 overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-colors shrink-0 ${
                  activeTab === tab.id
                    ? 'bg-white/10 text-white border border-white/10'
                    : 'text-white/50 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                <tab.icon className="h-4 w-4" strokeWidth={1.75} />
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Tab content */}
        <div className="lg:col-span-3">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-6"
          >
            {activeTab === 'perfil' && <PerfilTab />}
            {activeTab === 'empresa' && <EmpresaTab />}
            {activeTab === 'identidade' && <IdentidadeTab />}
            {activeTab === 'notificacoes' && <NotificacoesTab />}
            {activeTab === 'seguranca' && <SegurancaTab />}
            {activeTab === 'faturamento' && <FaturamentoTab />}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs text-white/50 mb-2">{label}</label>
      {children}
    </div>
  );
}

function Input({ defaultValue, placeholder }: { defaultValue?: string; placeholder?: string }) {
  return (
    <input
      type="text"
      defaultValue={defaultValue}
      placeholder={placeholder}
      className="w-full h-10 px-3 rounded-lg bg-white/5 border border-white/10 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-white/20 transition-colors"
    />
  );
}

function SaveBar() {
  return (
    <div className="flex justify-end gap-2 mt-8 pt-6 border-t border-white/10">
      <Button variant="ghost" className="text-white/60 hover:text-white hover:bg-white/5">
        Cancelar
      </Button>
      <Button className="bg-[#c1fbd4] text-black hover:bg-[#c1fbd4]/90 rounded-full gap-1.5">
        <Check className="h-4 w-4" />
        Salvar alterações
      </Button>
    </div>
  );
}

function PerfilTab() {
  return (
    <div>
      <h3 className="text-white font-medium mb-1">Perfil pessoal</h3>
      <p className="text-xs text-white/40 mb-6">Como você aparece na plataforma.</p>
      <div className="flex items-center gap-4 mb-6">
        <div className="h-16 w-16 rounded-full bg-gradient-to-br from-[#c1fbd4] to-[#7dd3a0] flex items-center justify-center text-black text-xl font-semibold">
          VC
        </div>
        <Button variant="outline" className="border-white/15 bg-white/5 text-white hover:bg-white/10 rounded-full">
          Alterar foto
        </Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Nome"><Input defaultValue="Victor Carvalho" /></Field>
        <Field label="Cargo"><Input defaultValue="Head de Vendas" /></Field>
        <Field label="E-mail"><Input defaultValue="victor@propostas-comerciais-saas.vercel.app" /></Field>
        <Field label="Telefone"><Input defaultValue="+55 11 98877-6655" /></Field>
      </div>
      <SaveBar />
    </div>
  );
}

function EmpresaTab() {
  return (
    <div>
      <h3 className="text-white font-medium mb-1">Dados da empresa</h3>
      <p className="text-xs text-white/40 mb-6">Informações exibidas nas propostas.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Razão social"><Input defaultValue="Propostas.ai Tecnologia Ltda" /></Field>
        <Field label="Nome fantasia"><Input defaultValue="Propostas.ai" /></Field>
        <Field label="CNPJ"><Input defaultValue="12.345.678/0001-90" /></Field>
        <Field label="Site"><Input defaultValue="propostas-comerciais-saas.vercel.app" /></Field>
        <Field label="E-mail comercial"><Input defaultValue="contato@propostas-comerciais-saas.vercel.app" /></Field>
        <Field label="Telefone"><Input defaultValue="+55 11 3000-0000" /></Field>
      </div>
      <SaveBar />
    </div>
  );
}

function IdentidadeTab() {
  const colors = ['#c1fbd4', '#7dd3a0', '#a8e6cf', '#60a5fa', '#fbbf24', '#f87171'];
  return (
    <div>
      <h3 className="text-white font-medium mb-1">Identidade visual</h3>
      <p className="text-xs text-white/40 mb-6">Aplicada em todas as propostas.</p>
      <div className="space-y-6">
        <Field label="Cor primária">
          <div className="flex items-center gap-2">
            {colors.map((c, i) => (
              <button
                key={c}
                className={`h-9 w-9 rounded-lg transition-transform hover:scale-110 ${i === 0 ? 'ring-2 ring-white ring-offset-2 ring-offset-[#0a0a0a]' : ''}`}
                style={{ background: c }}
              />
            ))}
          </div>
        </Field>
        <Field label="Tipografia">
          <select className="w-full h-10 px-3 rounded-lg bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:border-white/20">
            <option>Inter</option>
            <option>Geist</option>
            <option>Satoshi</option>
          </select>
        </Field>
        <Field label="Logo">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center">
              <Building2 className="h-5 w-5 text-white/40" />
            </div>
            <Button variant="outline" className="border-white/15 bg-white/5 text-white hover:bg-white/10 rounded-full">
              Enviar logo
            </Button>
          </div>
        </Field>
      </div>
      <SaveBar />
    </div>
  );
}

function NotificacoesTab() {
  const items = [
    { label: 'Proposta visualizada', desc: 'Quando um cliente abre sua proposta', on: true },
    { label: 'Proposta assinada', desc: 'Quando uma proposta é assinada', on: true },
    { label: 'Proposta recusada', desc: 'Quando um cliente recusa', on: true },
    { label: 'Comentário recebido', desc: 'Quando alguém comenta na proposta', on: false },
    { label: 'Resumo semanal', desc: 'E-mail com métricas da semana', on: true },
    { label: 'Novidades do produto', desc: 'Atualizações e lançamentos', on: false },
  ];
  return (
    <div>
      <h3 className="text-white font-medium mb-1">Notificações</h3>
      <p className="text-xs text-white/40 mb-6">Escolha o que você quer receber.</p>
      <div className="space-y-1">
        {items.map((item) => (
          <div key={item.label} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
            <div>
              <div className="text-sm text-white">{item.label}</div>
              <div className="text-xs text-white/40 mt-0.5">{item.desc}</div>
            </div>
            <button
              className={`relative h-6 w-11 rounded-full transition-colors ${item.on ? 'bg-[#c1fbd4]' : 'bg-white/10'}`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-black transition-transform ${item.on ? 'translate-x-5' : 'translate-x-0.5'}`}
              />
            </button>
          </div>
        ))}
      </div>
      <SaveBar />
    </div>
  );
}

function SegurancaTab() {
  return (
    <div>
      <h3 className="text-white font-medium mb-1">Segurança</h3>
      <p className="text-xs text-white/40 mb-6">Proteja sua conta.</p>
      <div className="space-y-4">
        <Field label="Senha atual"><Input placeholder="••••••••" /></Field>
        <Field label="Nova senha"><Input placeholder="••••••••" /></Field>
        <Field label="Confirmar senha"><Input placeholder="••••••••" /></Field>
        <div className="flex items-center justify-between py-4 border-t border-white/10 mt-4">
          <div>
            <div className="text-sm text-white">Autenticação em dois fatores</div>
            <div className="text-xs text-white/40 mt-0.5">Adicione uma camada extra de segurança</div>
          </div>
          <Button variant="outline" className="border-white/15 bg-white/5 text-white hover:bg-white/10 rounded-full">
            Ativar 2FA
          </Button>
        </div>
      </div>
      <SaveBar />
    </div>
  );
}

function FaturamentoTab() {
  return (
    <div>
      <h3 className="text-white font-medium mb-1">Faturamento</h3>
      <p className="text-xs text-white/40 mb-6">Gerencie seu plano e pagamento.</p>
      <div className="rounded-xl border border-[#c1fbd4]/20 bg-gradient-to-b from-[#c1fbd4]/[0.06] to-transparent p-5 mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-white font-medium">Plano Pro</span>
          <span className="text-xs text-[#c1fbd4]">R$ 149/mês</span>
        </div>
        <p className="text-xs text-white/50 mb-4">100 propostas/mês · IA ilimitada · Assinatura digital</p>
        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden mb-2">
          <div className="h-full w-[42%] rounded-full bg-gradient-to-r from-[#c1fbd4] to-[#7dd3a0]" />
        </div>
        <p className="text-[11px] text-white/40">42 de 100 propostas usadas este mês</p>
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between py-3 border-b border-white/5">
          <span className="text-sm text-white/70">Método de pagamento</span>
          <span className="text-sm text-white">Cartão •••• 4242</span>
        </div>
        <div className="flex items-center justify-between py-3 border-b border-white/5">
          <span className="text-sm text-white/70">Próxima cobrança</span>
          <span className="text-sm text-white">15 ago 2026</span>
        </div>
      </div>
      <div className="flex gap-2 mt-6">
        <Button variant="outline" className="border-white/15 bg-white/5 text-white hover:bg-white/10 rounded-full">
          Mudar plano
        </Button>
        <Button variant="ghost" className="text-red-300 hover:bg-red-500/10 hover:text-red-200 rounded-full">
          Cancelar assinatura
        </Button>
      </div>
    </div>
  );
}
