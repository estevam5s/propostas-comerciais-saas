import { LegalPage } from '@/components/landing/LegalPage';

export const metadata = { title: 'Política de Privacidade' };

export default function PrivacidadePage() {
  return (
    <LegalPage
      badge="Legal"
      title="Política de"
      highlight="Privacidade"
      subtitle="Como coletamos, usamos e protegemos seus dados pessoais."
      lastUpdated="15 de julho de 2026"
      sections={[
        { heading: 'Coleta de dados', body: 'Coletamos apenas os dados necessários para o funcionamento da plataforma: nome, e-mail, dados da empresa e conteúdo das propostas. Não coletamos dados sensíveis sem consentimento explícito.' },
        { heading: 'Uso dos dados', body: 'Seus dados são usados exclusivamente para fornecer e melhorar o serviço. Nunca vendemos ou compartilhamos seus dados com terceiros para fins de marketing.' },
        { heading: 'Base legal', body: 'O tratamento de dados pessoais é fundamentado no consentimento do titular, na execução de contrato e no legítimo interesse, conforme a LGPD (Lei 13.709/2018).' },
        { heading: 'Seus direitos', body: 'Você pode acessar, corrigir, portar ou excluir seus dados pessoais a qualquer momento. Para exercer seus direitos, contate privacidade@propostas-comerciais-saas.vercel.app.' },
        { heading: 'Retenção', body: 'Mantemos seus dados pelo tempo necessário para cumprir as finalidades descritas, ou conforme exigido por lei. Após o encerramento da conta, os dados são anonimizados em 90 dias.' },
        { heading: 'Transferência internacional', body: 'Alguns dados podem ser processados em servidores localizados fora do Brasil. Garantimos que a transferência segue os requisitos da LGPD e do GDPR.' },
        { heading: 'Segurança', body: 'Aplicamos medidas técnicas e organizacionais para proteger seus dados, incluindo criptografia em trânsito e em repouso, controles de acesso e auditorias de segurança.' },
        { heading: 'Alterações', body: 'Podemos atualizar esta política. Notificaremos você por e-mail com 30 dias de antecedência para mudanças materiais.' },
      ]}
    />
  );
}
