'use client';

import { Sparkles, Twitter, Linkedin, Github } from 'lucide-react';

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

export function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/10 pt-20 pb-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-2">
            <a href="#" className="flex items-center gap-2.5 mb-4">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#a78bfa] to-[#7c3aed] flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-black" strokeWidth={2.5} />
              </div>
              <span className="font-display text-lg text-white">Propostas.ai</span>
            </a>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              A plataforma de geração de propostas comerciais com IA para
              empresas que vendem todos os dias.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[Twitter, Linkedin, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="h-9 w-9 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-white/30 transition-colors"
                  aria-label="Rede social"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-white text-sm font-medium mb-4">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-white/40 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs">
            © {new Date().getFullYear()} Propostas.ai Tecnologia Ltda. Todos os
            direitos reservados.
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
