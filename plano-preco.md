# Plano de Preços SaaS — Propostas Comerciais

> Data da análise: 2026-07-20 · Moeda: **BRL** · Cobrança: **mensal + anual (−20%)** · Trial: **7 dias** · Reembolso: **até 7 dias** · **Sem limite por GB**

Gerador de **propostas comerciais com IA** (motor **NVIDIA AI**), voltado a devs, agências e times de vendas técnicos. Inclui **API/CLI** para gerar e versionar propostas via terminal, editor com blocos, templates, exportação PDF white-label e assinatura de aceite.

---

## 1. Posicionamento

Propostas comerciais tomam horas: pesquisar, escrever, formatar, revisar. O **Propostas Comerciais** gera a proposta completa a partir de um briefing (empresa, dor, escopo, valor) usando IA da NVIDIA, entrega editor colaborativo, exporta PDF profissional e — diferencial — expõe uma **API/CLI** para integrar ao fluxo do dev (`propostas gerar --briefing …`). Público: freelancers/devs, agências de software, consultorias e times de pré-venda.

## 2. Premissas comerciais

- Preços em **R$**, **mensal** e **anual com −20%** (`anual = round(mensal × 12 × 0,8)`).
- **Trial de 7 dias** ao criar a conta (acesso liberado). Terminado o trial **sem plano**, as rotas de **geração via IA** e a **conexão com a API/CLI** ficam **bloqueadas** (demais telas permanecem em leitura).
- **Reembolso em até 7 dias** após a compra de um plano pago.
- Eixos de cobrança (nunca GB): **gerações de IA/mês** (cota de tokens NVIDIA), **projetos/propostas ativas simultâneas**, **assentos (usuários)**, **acesso e rate-limit da API/CLI**, **exportação/branding** e **nível de suporte**.

## 3. Análise de mercado (2026-07)

| Concorrente | Faixa pública (aprox.) | Observação |
|---|---|---|
| Proposify | US$ 35–65/usuário/mês | Foco em pipeline de propostas, sem IA generativa nativa |
| PandaDoc | US$ 19–49/usuário/mês | Documentos + assinatura; IA limitada |
| Better Proposals | US$ 19–49/mês | Templates, tracking |
| Qwilr | US$ 39–59/usuário/mês | Propostas interativas web |
| Prospero / Nusii | US$ 10–30/mês | Simples, sem IA/CLI |

**Conclusão para o Brasil:** os players cobram por assento em USD (R$ 100–350/assento/mês em paridade). Nenhum entrega **API/CLI para devs** nem **geração por IA como núcleo**. Posicionamos abaixo da paridade em dólar, com plano de entrada acessível e **Pro** competitivo (R$ 89/mês) — barato frente ao custo/hora de escrever propostas, e único com CLI + IA. Fontes: páginas públicas de preço dos produtos citados (consulta em 2026-07-20).

---

## 4. Planos

### 4.1 Inicial — **Grátis**
- **Objetivo:** aquisição/experimentação. **CTA:** Começar grátis.
- **Limites:** 1 usuário · **5 gerações de IA/mês** · **2 projetos ativos** · **sem API/CLI**.
- **Inclui:** editor de propostas, 3 templates básicos, exportação PDF **com marca "Propostas Comerciais"**, histórico de 30 dias.
- **Não inclui:** API/CLI, white-label, IA avançada, integrações, suporte prioritário.

### 4.2 Starter — **R$ 39/mês** · anual **R$ 374** (−20%)
- **Objetivo:** conversão do freelancer/dev individual. **CTA:** Assinar Starter.
- **Limites:** 1 usuário · **60 gerações de IA/mês** · **15 projetos ativos** · **API/CLI 1.000 req/mês**.
- **Inclui:** tudo do Inicial · todos os templates · **PDF sem marca** · IA padrão (modelo rápido NVIDIA) · **1 token de CLI** · suporte por e-mail.

### 4.3 Pro — **R$ 89/mês** · anual **R$ 854** (−20%) · ⭐ **Destaque**
- **Objetivo:** operação (agência/consultoria). **CTA:** Assinar Pro.
- **Limites:** **3 usuários** · **300 gerações de IA/mês** · **projetos ilimitados** · **API/CLI 10.000 req/mês**.
- **Inclui:** tudo do Starter · **PDF white-label** (logo/cores/domínio) · **IA avançada** (modelo maior NVIDIA) · integrações (webhook/Zapier) · biblioteca de blocos · **5 tokens de CLI** · suporte prioritário.

### 4.4 Enterprise — **R$ 249/mês** · anual **R$ 2.390** (−20%)
- **Objetivo:** B2B/times. **CTA:** Assinar Enterprise / Falar com vendas.
- **Limites:** **10 usuários** · **1.500 gerações de IA/mês** · **projetos ilimitados** · **API/CLI 100.000 req/mês**.
- **Inclui:** tudo do Pro · **auditoria e logs**, papéis/permissões, **gerente de conta**, prioridade no roadmap, **20 tokens de CLI**, faturamento por contrato.

### 4.5 Vitalício — **R$ 1.997** (pagamento único)
- **Objetivo:** early-adopters. **CTA:** Comprar vitalício.
- **Limites:** acesso **Pro vitalício** · **300 gerações de IA/mês** · **projetos ilimitados** · **API/CLI 10.000 req/mês** · **5 tokens de CLI**.
- **Inclui:** tudo do Pro, **sem mensalidade**, prioridade no roadmap.

---

## 5. Matriz de funcionalidades

| Recurso | Inicial | Starter | Pro ⭐ | Enterprise | Vitalício |
|---|:--:|:--:|:--:|:--:|:--:|
| Usuários | 1 | 1 | 3 | 10 | 3 |
| Gerações de IA / mês | 5 | 60 | 300 | 1.500 | 300 |
| Projetos ativos | 2 | 15 | ∞ | ∞ | ∞ |
| API / CLI | — | 1k req | 10k req | 100k req | 10k req |
| Tokens de CLI | — | 1 | 5 | 20 | 5 |
| Modelo de IA | Padrão | Padrão | Avançado | Avançado | Avançado |
| PDF sem marca / white-label | — | PDF | White-label | White-label | White-label |
| Integrações | — | — | ✓ | ✓ | ✓ |
| Auditoria / permissões | — | — | — | ✓ | — |
| Suporte | FAQ | E-mail | Prioritário | Gerente | Prioritário |

## 6. Riscos e conformidade

- **CDC/e-commerce:** preço final claro em R$, renovação automática avisada, **cancelamento a qualquer momento** e **reembolso em até 7 dias** exibidos no checkout e no painel.
- **LGPD:** dados do usuário e das propostas tratados com base legal; exclusão de conta apaga todos os dados (liberando o e-mail para novo cadastro).
- **Não anunciar sem implementar:** SSO/SAML e certificações (SOC2/ISO) ficam fora até existirem. IA "avançada" = modelo maior da NVIDIA, sem prometer resultados garantidos.

## 7. Gating (resumo técnico)

- Trial 7d → acesso liberado. Sem plano após o trial → **`ai_generate` e `cli_connect` retornam 402/403**; leitura permanece.
- Cota de gerações reseta mensalmente (cron `reset_nvidia_quota`). Tokens de CLI expirados invalidados (cron `invalidate_cli_tokens`). Credenciais temporárias limpas após 24h (cron `cleanup_temp_credentials`).
