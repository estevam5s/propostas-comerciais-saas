export type PropostaStatus = 'rascunho' | 'enviada' | 'visualizada' | 'assinada' | 'expirada' | 'recusada';

export type Cliente = {
  id: string;
  nome: string;
  empresa: string;
  email: string;
  telefone: string;
  logo: string;
  propostas: number;
  valorTotal: number;
  ultimoContato: string;
  status: 'ativo' | 'prospecto' | 'inativo';
};

export type Proposta = {
  id: string;
  numero: string;
  cliente: string;
  empresa: string;
  titulo: string;
  valor: number;
  status: PropostaStatus;
  criadaEm: string;
  atualizadaEm: string;
  visualizacoes: number;
  tempoLeitura: string;
  template: string;
  responsavel: string;
};

export type Template = {
  id: string;
  nome: string;
  setor: string;
  descricao: string;
  usos: number;
  conversao: number;
  cor: string;
};

export type Atividade = {
  id: string;
  tipo: 'criada' | 'enviada' | 'visualizada' | 'assinada' | 'recusada' | 'comentario';
  descricao: string;
  proposta: string;
  timestamp: string;
};

export const propostas: Proposta[] = [
  {
    id: '1',
    numero: 'PRP-2026-0148',
    cliente: 'Marina Costa',
    empresa: 'Nimbus',
    titulo: 'Redesign de marca e identidade visual',
    valor: 24800,
    status: 'assinada',
    criadaEm: '2026-07-12',
    atualizadaEm: '2026-07-15',
    visualizacoes: 7,
    tempoLeitura: '14m 22s',
    template: 'Agência Criativa',
    responsavel: 'Você',
  },
  {
    id: '2',
    numero: 'PRP-2026-0147',
    cliente: 'Rafael Andrade',
    empresa: 'Vertex Digital',
    titulo: 'Implementação de plataforma e-commerce',
    valor: 86500,
    status: 'visualizada',
    criadaEm: '2026-07-10',
    atualizadaEm: '2026-07-14',
    visualizacoes: 12,
    tempoLeitura: '28m 05s',
    template: 'SaaS Implementation',
    responsavel: 'Você',
  },
  {
    id: '3',
    numero: 'PRP-2026-0146',
    cliente: 'Júlia Mendes',
    empresa: 'Quartz',
    titulo: 'Consultoria estratégica de vendas',
    valor: 42000,
    status: 'enviada',
    criadaEm: '2026-07-09',
    atualizadaEm: '2026-07-09',
    visualizacoes: 0,
    tempoLeitura: '—',
    template: 'Consultoria',
    responsavel: 'Camila',
  },
  {
    id: '4',
    numero: 'PRP-2026-0145',
    cliente: 'Pedro Vasconcelos',
    empresa: 'Helio Studio',
    titulo: 'Desenvolvimento de website institucional',
    valor: 18900,
    status: 'rascunho',
    criadaEm: '2026-07-08',
    atualizadaEm: '2026-07-16',
    visualizacoes: 0,
    tempoLeitura: '—',
    template: 'Agência Criativa',
    responsavel: 'Você',
  },
  {
    id: '5',
    numero: 'PRP-2026-0144',
    cliente: 'Camila Rocha',
    empresa: 'Lumen',
    titulo: 'Gestão de mídia paga — 6 meses',
    valor: 54000,
    status: 'assinada',
    criadaEm: '2026-07-05',
    atualizadaEm: '2026-07-11',
    visualizacoes: 9,
    tempoLeitura: '19m 48s',
    template: 'Marketing Digital',
    responsavel: 'Bruno',
  },
  {
    id: '6',
    numero: 'PRP-2026-0143',
    cliente: 'Bruno Tavares',
    empresa: 'Orbit Consulting',
    titulo: 'Diagnóstico operacional e plano de ação',
    valor: 32500,
    status: 'recusada',
    criadaEm: '2026-07-02',
    atualizadaEm: '2026-07-13',
    visualizacoes: 4,
    tempoLeitura: '06m 12s',
    template: 'Consultoria',
    responsavel: 'Você',
  },
  {
    id: '7',
    numero: 'PRP-2026-0142',
    cliente: 'Marina Costa',
    empresa: 'Nimbus',
    titulo: 'Manutenção mensal de infraestrutura',
    valor: 6800,
    status: 'expirada',
    criadaEm: '2026-06-28',
    atualizadaEm: '2026-07-10',
    visualizacoes: 2,
    tempoLeitura: '02m 30s',
    template: 'Recorrente',
    responsavel: 'Camila',
  },
  {
    id: '8',
    numero: 'PRP-2026-0141',
    cliente: 'Rafael Andrade',
    empresa: 'Vertex Digital',
    titulo: 'Integração de CRM e automação',
    valor: 27400,
    status: 'visualizada',
    criadaEm: '2026-06-25',
    atualizadaEm: '2026-07-15',
    visualizacoes: 15,
    tempoLeitura: '32m 40s',
    template: 'SaaS Implementation',
    responsavel: 'Você',
  },
];

export const clientes: Cliente[] = [
  {
    id: '1',
    nome: 'Marina Costa',
    empresa: 'Nimbus',
    email: 'marina@nimbus.io',
    telefone: '+55 11 98877-2210',
    logo: 'N',
    propostas: 8,
    valorTotal: 184600,
    ultimoContato: '2026-07-15',
    status: 'ativo',
  },
  {
    id: '2',
    nome: 'Rafael Andrade',
    empresa: 'Vertex Digital',
    email: 'rafael@vertex.com',
    telefone: '+55 11 99654-1120',
    logo: 'V',
    propostas: 5,
    valorTotal: 142900,
    ultimoContato: '2026-07-14',
    status: 'ativo',
  },
  {
    id: '3',
    nome: 'Júlia Mendes',
    empresa: 'Quartz',
    email: 'julia@quartz.co',
    telefone: '+55 21 98123-4456',
    logo: 'Q',
    propostas: 3,
    valorTotal: 78500,
    ultimoContato: '2026-07-09',
    status: 'prospecto',
  },
  {
    id: '4',
    nome: 'Pedro Vasconcelos',
    empresa: 'Helio Studio',
    email: 'pedro@heliostudio.com',
    telefone: '+55 31 98765-9087',
    logo: 'H',
    propostas: 2,
    valorTotal: 24800,
    ultimoContato: '2026-07-08',
    status: 'prospecto',
  },
  {
    id: '5',
    nome: 'Camila Rocha',
    empresa: 'Lumen',
    email: 'camila@lumen.app',
    telefone: '+55 11 95544-7788',
    logo: 'L',
    propostas: 6,
    valorTotal: 98400,
    ultimoContato: '2026-07-11',
    status: 'ativo',
  },
  {
    id: '6',
    nome: 'Bruno Tavares',
    empresa: 'Orbit Consulting',
    email: 'bruno@orbit.co',
    telefone: '+55 11 97788-3322',
    logo: 'O',
    propostas: 4,
    valorTotal: 56800,
    ultimoContato: '2026-07-02',
    status: 'inativo',
  },
];

export const templates: Template[] = [
  {
    id: '1',
    nome: 'Agência Criativa',
    setor: 'Marketing & Design',
    descricao: 'Proposta para projetos de branding, design e criação.',
    usos: 42,
    conversao: 71,
    cor: '#c1fbd4',
  },
  {
    id: '2',
    nome: 'SaaS Implementation',
    setor: 'Tecnologia',
    descricao: 'Para implementação de software, integração e onboarding.',
    usos: 38,
    conversao: 64,
    cor: '#7dd3a0',
  },
  {
    id: '3',
    nome: 'Consultoria',
    setor: 'Consultoria',
    descricao: 'Estrutura para diagnóstico, plano de ação e acompanhamento.',
    usos: 27,
    conversao: 58,
    cor: '#a8e6cf',
  },
  {
    id: '4',
    nome: 'Marketing Digital',
    setor: 'Marketing',
    descricao: 'Gestão de mídia paga, SEO e conteúdo recorrente.',
    usos: 19,
    conversao: 66,
    cor: '#d4f9e0',
  },
  {
    id: '5',
    nome: 'Recorrente',
    setor: 'Serviços contínuos',
    descricao: 'Mensalidades, retenção e serviços de manutenção.',
    usos: 14,
    conversao: 82,
    cor: '#b8f2d4',
  },
  {
    id: '6',
    nome: 'Construção Civil',
    setor: 'Engenharia',
    descricao: 'Propostas para obras, reformas e projetos estruturais.',
    usos: 9,
    conversao: 49,
    cor: '#9fe6c2',
  },
];

export const atividades: Atividade[] = [
  { id: '1', tipo: 'assinada', descricao: 'Marina Costa assinou a proposta', proposta: 'PRP-2026-0148', timestamp: 'há 2 minutos' },
  { id: '2', tipo: 'visualizada', descricao: 'Rafael Andrade visualizou a proposta', proposta: 'PRP-2026-0147', timestamp: 'há 18 minutos' },
  { id: '3', tipo: 'enviada', descricao: 'Você enviou a proposta para Júlia Mendes', proposta: 'PRP-2026-0146', timestamp: 'há 1 hora' },
  { id: '4', tipo: 'criada', descricao: 'Novo rascunho criado', proposta: 'PRP-2026-0145', timestamp: 'há 3 horas' },
  { id: '5', tipo: 'visualizada', descricao: 'Rafael Andrade relou a seção "Investimento"', proposta: 'PRP-2026-0141', timestamp: 'há 5 horas' },
  { id: '6', tipo: 'recusada', descricao: 'Bruno Tavares recusou a proposta', proposta: 'PRP-2026-0143', timestamp: 'ontem' },
  { id: '7', tipo: 'assinada', descricao: 'Camila Rocha assinou a proposta', proposta: 'PRP-2026-0144', timestamp: 'ontem' },
];

export const kpis = {
  propostasEnviadas: 148,
  propostasAssinadas: 96,
  valorPipeline: 487200,
  valorFechado: 312400,
  taxaConversao: 64.8,
  tempoMedio: '8 min',
  visualizacoesMes: 412,
  clientesAtivos: 38,
};

export const serieMensal = [
  { mes: 'Jan', propostas: 18, assinadas: 11, valor: 84200 },
  { mes: 'Fev', propostas: 22, assinadas: 14, valor: 102400 },
  { mes: 'Mar', propostas: 19, assinadas: 13, valor: 94800 },
  { mes: 'Abr', propostas: 26, assinadas: 17, valor: 138600 },
  { mes: 'Mai', propostas: 24, assinadas: 16, valor: 124200 },
  { mes: 'Jun', propostas: 28, assinadas: 19, valor: 156800 },
  { mes: 'Jul', propostas: 31, assinadas: 21, valor: 178400 },
];

export const distribuicaoStatus = [
  { status: 'Assinadas', valor: 96, cor: '#c1fbd4' },
  { status: 'Visualizadas', valor: 28, cor: '#7dd3a0' },
  { status: 'Enviadas', valor: 14, cor: '#a8e6cf' },
  { status: 'Rascunhos', valor: 7, cor: '#52525b' },
  { status: 'Recusadas', valor: 3, cor: '#ef4444' },
];

export const topTemplates = [
  { nome: 'Agência Criativa', usos: 42, conversao: 71 },
  { nome: 'SaaS Implementation', usos: 38, conversao: 64 },
  { nome: 'Consultoria', usos: 27, conversao: 58 },
  { nome: 'Marketing Digital', usos: 19, conversao: 66 },
];

export const statusConfig: Record<PropostaStatus, { label: string; color: string; bg: string; dot: string }> = {
  rascunho: { label: 'Rascunho', color: 'text-zinc-400', bg: 'bg-zinc-500/10 border-zinc-500/20', dot: 'bg-zinc-400' },
  enviada: { label: 'Enviada', color: 'text-blue-300', bg: 'bg-blue-500/10 border-blue-500/20', dot: 'bg-blue-400' },
  visualizada: { label: 'Visualizada', color: 'text-amber-300', bg: 'bg-amber-500/10 border-amber-500/20', dot: 'bg-amber-400' },
  assinada: { label: 'Assinada', color: 'text-[#c1fbd4]', bg: 'bg-[#c1fbd4]/10 border-[#c1fbd4]/20', dot: 'bg-[#c1fbd4]' },
  expirada: { label: 'Expirada', color: 'text-zinc-500', bg: 'bg-zinc-500/5 border-zinc-500/15', dot: 'bg-zinc-500' },
  recusada: { label: 'Recusada', color: 'text-red-300', bg: 'bg-red-500/10 border-red-500/20', dot: 'bg-red-400' },
};

export function formatCurrency(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

export function formatCompact(value: number): string {
  if (value >= 1000) return `R$ ${(value / 1000).toFixed(1)}k`;
  return `R$ ${value}`;
}
