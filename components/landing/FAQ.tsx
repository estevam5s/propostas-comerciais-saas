'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { motion } from 'framer-motion';

const faqs = [
  {
    q: 'Preciso saber escrever propostas para usar a Propostas.ai?',
    a: 'Não. Você descreve a oportunidade em linguagem natural e a IA estrutura a proposta inteira — escopo, copy, preço e condições. Você revisa e envia.',
  },
  {
    q: 'A assinatura digital tem validade jurídica?',
    a: 'Sim. A assinatura via Propostas.ai atende aos requisitos da MP 2.200-2 (ICP-Brasil) e da Lei 14.063/2020, com trilha de auditoria completa para cada documento.',
  },
  {
    q: 'Posso usar a identidade visual da minha empresa?',
    a: 'Sim. Você cadastra logo, paleta, tipografia e dados da empresa uma única vez. Todas as propostas saem com a sua marca, de forma consistente.',
  },
  {
    q: 'Como funciona o acompanhamento de visualização?',
    a: 'Assim que o cliente abre o link, você vê em tempo real: quando abriu, quanto tempo ficou, quais seções releu e se baixou o PDF. Tudo no seu dashboard.',
  },
  {
    q: 'Existe versão gratuita?',
    a: 'Sim. O plano gratuito permite criar até 3 propostas por mês com os recursos essenciais. Você pode fazer upgrade a qualquer momento.',
  },
  {
    q: 'Funciona para qualquer tipo de negócio?',
    a: 'A Propostas.ai tem templates setoriais para agências, consultorias, SaaS, construção civil, serviços jurídicos e mais. Você também pode criar seus próprios templates.',
  },
  {
    q: 'Posso integrar com meu CRM atual?',
    a: 'A Propostas.ai já nasce com CRM integrado. Para CRMs externos, oferecemos integração via API e webhooks nos planos pagos.',
  },
  {
    q: 'Meus dados estão seguros?',
    a: 'Sim. Usamos criptografia em trânsito e em repouso, backups automáticos e isolamento por conta. Seus dados nunca são usados para treinar modelos de terceiros.',
  },
];

export function FAQ() {
  return (
    <section id="faq" className="relative bg-[#0a0a0a] py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/70 mb-5">
            Perguntas frequentes
          </div>
          <h2 className="font-display text-4xl lg:text-5xl text-white tracking-tight text-balance leading-[1.1]">
            Tudo que você precisa saber{' '}
            <span className="text-white/40">antes de começar</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-12"
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="rounded-xl border border-white/10 bg-white/[0.02] px-5 data-[state=open]:border-white/20 transition-colors"
              >
                <AccordionTrigger className="text-left text-white hover:no-underline py-5 text-base">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-white/50 text-sm leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
