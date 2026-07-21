import { LegalPage } from '@/components/landing/LegalPage';

export const metadata = { title: 'Termos de Uso' };

export default function TermosPage() {
  return (
    <LegalPage
      badge="Legal"
      title="Termos de"
      highlight="Uso"
      subtitle="As regras para uso da plataforma Propostas.ai."
      lastUpdated="15 de julho de 2026"
      sections={[
        { heading: 'Aceitação dos termos', body: 'Ao usar a Propostas.ai, você concorda com estes termos. Se não concordar, não use a plataforma.' },
        { heading: 'Conta e responsabilidade', body: 'Você é responsável por manter a segurança da sua conta e por toda atividade realizada nela. Não compartilhe suas credenciais.' },
        { heading: 'Uso permitido', body: 'A Propostas.ai deve ser usada para fins comerciais legítimos. É proibido usar a plataforma para atividades ilegais, fraudulentas ou que violem direitos de terceiros.' },
        { heading: 'Conteúdo do usuário', body: 'Você mantém a propriedade do conteúdo que cria. Ao usar a plataforma, concede à Propostas.ai licença limitada para processar e exibir seu conteúdo conforme necessário para o serviço.' },
        { heading: 'Planos e cobrança', body: 'Planos pagos são cobrados mensal ou anualmente. Você pode cancelar a qualquer momento. Reembolsos são analisados caso a caso conforme nossa política.' },
        { heading: 'Limitação de responsabilidade', body: 'A Propostas.ai não é responsável por danos indiretos, consequenciais ou perda de lucros. Nossa responsabilidade é limitada ao valor pago nos últimos 12 meses.' },
        { heading: 'Encerramento', body: 'Podemos suspender ou encerrar contas que violem estes termos. Você pode encerrar sua conta a qualquer momento.' },
        { heading: 'Lei aplicável', body: 'Estes termos são regidos pelas leis da República Federativa do Brasil. Fica eleito o foro de São Paulo/SP para dirimir controvérsias.' },
      ]}
    />
  );
}
