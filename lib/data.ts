'use client';

import { getSupabaseBrowser } from './supabase/client';

export type Proposal = {
  id: string;
  owner_id: string;
  title: string;
  client_name: string | null;
  client_email: string | null;
  status: 'draft' | 'sent' | 'accepted' | 'rejected' | 'archived';
  briefing: Record<string, unknown>;
  content: { titulo?: string; resumo?: string; secoes?: { titulo: string; conteudo: string }[] };
  value_cents: number;
  public_slug: string | null;
  created_at: string;
  updated_at: string;
};

export async function listProposals(): Promise<Proposal[]> {
  const supabase = getSupabaseBrowser();
  const { data } = await supabase.from('proposals').select('*').order('updated_at', { ascending: false });
  return (data as Proposal[]) || [];
}

export async function getProposal(id: string): Promise<Proposal | null> {
  const supabase = getSupabaseBrowser();
  const { data } = await supabase.from('proposals').select('*').eq('id', id).maybeSingle();
  return (data as Proposal) || null;
}

export async function createProposal(input: Partial<Proposal>): Promise<Proposal | null> {
  const supabase = getSupabaseBrowser();
  const { data: userRes } = await supabase.auth.getUser();
  const uid = userRes.user?.id;
  if (!uid) return null;
  const { data } = await supabase.from('proposals').insert({ owner_id: uid, ...input }).select('*').single();
  return (data as Proposal) || null;
}

export async function updateProposal(id: string, patch: Partial<Proposal>): Promise<void> {
  const supabase = getSupabaseBrowser();
  await supabase.from('proposals').update({ ...patch, updated_at: new Date().toISOString() }).eq('id', id);
}

export async function deleteProposal(id: string): Promise<void> {
  const supabase = getSupabaseBrowser();
  await supabase.from('proposals').delete().eq('id', id);
}

export type Template = { id: string; name: string; category: string; blocks: string[]; is_default: boolean };

export async function listTemplates(): Promise<Template[]> {
  const supabase = getSupabaseBrowser();
  const { data } = await supabase.from('templates').select('*').order('created_at');
  return (data as Template[]) || [];
}

export const STATUS_LABEL: Record<Proposal['status'], string> = {
  draft: 'Rascunho', sent: 'Enviada', accepted: 'Aceita', rejected: 'Recusada', archived: 'Arquivada',
};

export function formatBRL(cents: number): string {
  return (cents / 100).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 0, maximumFractionDigits: 0 });
}
