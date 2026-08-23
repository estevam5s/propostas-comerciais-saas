import 'server-only';

const NVIDIA_URL = 'https://integrate.api.nvidia.com/v1/chat/completions';

// Modelo "padrão" (rápido) e "avançado" (maior). Configuráveis por env.
export const MODEL_PADRAO = process.env.NVIDIA_MODEL_PADRAO || 'meta/llama-3.1-8b-instruct';
export const MODEL_AVANCADO = process.env.NVIDIA_MODEL_AVANCADO || 'meta/llama-3.3-70b-instruct';

export type Briefing = {
  empresa?: string;
  cliente?: string;
  contato?: string;
  segmento?: string;
  dor?: string;
  escopo?: string;
  valor?: string;
  prazo?: string;
  diferenciais?: string;
  tom?: string;
  template?: string;
};

export type PropostaGerada = {
  titulo: string;
  resumo: string;
  secoes: { titulo: string; conteudo: string }[];
};

const SYSTEM = `Você é um redator sênior de propostas comerciais B2B em português do Brasil.
Gera propostas persuasivas, específicas e prontas para enviar ao cliente — sem clichês, sem "como uma IA", sem placeholders genéricos.
Escreva com dados concretos derivados do briefing. Tom profissional e humano.
Responda ESTRITAMENTE em JSON válido no formato:
{"titulo": "...", "resumo": "...", "secoes": [{"titulo": "Resumo executivo", "conteudo": "..."}, {"titulo": "Escopo", "conteudo": "..."}, {"titulo": "Investimento", "conteudo": "..."}, {"titulo": "Cronograma", "conteudo": "..."}, {"titulo": "Sobre nós", "conteudo": "..."}, {"titulo": "Termos e condições", "conteudo": "..."}]}
Sem texto fora do JSON. Sem markdown fences.`;

function buildUserPrompt(b: Briefing): string {
  const linhas = [
    b.empresa && `Empresa que envia a proposta: ${b.empresa}`,
    b.cliente && `Cliente/empresa destinatária: ${b.cliente}`,
    b.contato && `Contato: ${b.contato}`,
    b.segmento && `Segmento: ${b.segmento}`,
    b.dor && `Dor/necessidade do cliente: ${b.dor}`,
    b.escopo && `Escopo desejado: ${b.escopo}`,
    b.valor && `Faixa de investimento: ${b.valor}`,
    b.prazo && `Prazo: ${b.prazo}`,
    b.diferenciais && `Diferenciais: ${b.diferenciais}`,
    b.tom && `Tom da comunicação: ${b.tom}`,
  ].filter(Boolean);
  return `Gere a proposta comercial completa a partir deste briefing:\n\n${linhas.join('\n')}\n\nSeja específico e concreto. Valores em R$. Retorne apenas o JSON.`;
}

export type GenResult = {
  proposta: PropostaGerada;
  tokensIn: number;
  tokensOut: number;
  model: string;
};

/** Chama a API NVIDIA e devolve a proposta estruturada + contagem de tokens. */
export async function gerarProposta(briefing: Briefing, modelo: 'padrao' | 'avancado'): Promise<GenResult> {
  const key = process.env.NVIDIA_API_KEY;
  if (!key) throw new Error('NVIDIA_API_KEY ausente.');
  const model = modelo === 'avancado' ? MODEL_AVANCADO : MODEL_PADRAO;

  const ctrl = new AbortController();
  const to = setTimeout(() => ctrl.abort(), 55000);
  let resp: Response;
  try {
    resp = await fetch(NVIDIA_URL, {
      method: 'POST',
      signal: ctrl.signal,
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: SYSTEM },
          { role: 'user', content: buildUserPrompt(briefing) },
        ],
        response_format: { type: 'json_object' },
        temperature: 0.6,
        max_tokens: 3000,
      }),
    });
  } finally {
    clearTimeout(to);
  }

  if (!resp.ok) {
    const t = await resp.text().catch(() => '');
    throw new Error(`NVIDIA ${resp.status}: ${t.slice(0, 200)}`);
  }
  const data = await resp.json();
  const raw: string = data.choices?.[0]?.message?.content || '';
  const tokensIn = data.usage?.prompt_tokens || 0;
  const tokensOut = data.usage?.completion_tokens || 0;

  const proposta = parseProposta(raw, briefing);
  return { proposta, tokensIn, tokensOut, model };
}

function parseProposta(raw: string, b: Briefing): PropostaGerada {
  let txt = raw.trim();
  // remove fences se vierem
  txt = txt.replace(/^```(?:json)?/i, '').replace(/```$/i, '').trim();
  const start = txt.indexOf('{');
  const end = txt.lastIndexOf('}');
  if (start >= 0 && end > start) txt = txt.slice(start, end + 1);
  try {
    const j = JSON.parse(txt);
    if (j.titulo && Array.isArray(j.secoes)) return j as PropostaGerada;
  } catch { /* fallback abaixo */ }
  // fallback estruturado se o modelo não devolver JSON limpo
  return {
    titulo: `Proposta comercial — ${b.cliente || 'Cliente'}`,
    resumo: raw.slice(0, 400) || 'Proposta gerada.',
    secoes: [{ titulo: 'Conteúdo', conteudo: raw || 'Sem conteúdo.' }],
  };
}
