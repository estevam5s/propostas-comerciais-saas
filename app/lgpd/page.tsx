import { LegalPage } from '@/components/landing/LegalPage';

export const metadata = { title: 'LGPD' };

export default function LgpdPage() {
  return (
    <LegalPage
      badge="Legal"
      title="LGPD — Lei de"
      highlight="Proteção de Dados"
      subtitle="Como a Propostas.ai cumpre a Lei Geral de Proteção de Dados (Lei 13.709/2018)."
      lastUpdated="15 de julho de 2026"
      sections={[
        { heading: 'Princípios', body: 'A Propostas.ai observa os princípios da LGPD: finalidade, adequação, necessidade, livre acesso, qualidade, transparência, segurança, prevenção e não discriminação.' },
        { heading: 'Bases legais', body: 'Tratamos dados pessoais com base em: consentimento, execução de contrato, cumprimento de obrigação legal e legítimo interesse. Cada tratamento é mapeado à sua base legal.' },
        { heading: 'Direitos do titular', body: 'Você pode exercer seus direitos de confirmação, acesso, retificação, anonimização, portabilidade e eliminação. Solicitações via privacidade@propostas-comerciais-saas.vercel.app são respondidas em 15 dias.' },
        { heading: 'DPO — Encarregado', body: 'Nosso Encarregado de Proteção de Dados (DPO) pode ser contatado em dpo@propostas-comerciais-saas.vercel.app para questões relacionadas à LGPD.' },
        { heading: 'Transferência internacional', body: 'Transferências internacionais seguem as garantias da ANPD, incluindo cláusulas contratuais padrão e países considerados adequados.' },
        { heading: 'RIPD — Impacto', body: 'Realizamos Relatórios de Impacto à Proteção de Dados Pessoais (RIPD) para tratamentos de alto risco, conforme art. 38 da LGPD.' },
        { heading: 'Comunicação de incidentes', body: 'Incidentes de segurança que possam acarretar risco ou dano relevante aos titulares são comunicados à ANPD e aos titulares em prazo razoável, conforme art. 48 da LGPD.' },
        { heading: 'Sensíveis', body: 'Não coletamos dados pessoais sensíveis (origem racial, convicção religiosa, saúde, etc.) como parte normal do serviço. Eventual coleta exige consentimento específico e destacado.' },
      ]}
    />
  );
}
