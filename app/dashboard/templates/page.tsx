'use client';

import { motion } from 'framer-motion';
import { Plus, LayoutTemplate, TrendingUp } from 'lucide-react';
import { templates, type Template } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';

export default function TemplatesPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-white tracking-tight">Templates</h1>
          <p className="mt-1 text-sm text-white/50">
            {templates.length} templates · personalize com sua identidade
          </p>
        </div>
        <Button className="bg-[#c1fbd4] text-black hover:bg-[#c1fbd4]/90 rounded-full gap-1.5">
          <Plus className="h-4 w-4" />
          Novo template
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {templates.map((t, i) => (
          <TemplateCard key={t.id} template={t} index={i} />
        ))}
      </div>
    </div>
  );
}

function TemplateCard({ template, index }: { template: Template; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="group rounded-2xl border border-white/10 bg-white/[0.02] p-5 hover:border-white/20 transition-all cursor-pointer overflow-hidden relative"
    >
      {/* Accent glow */}
      <div
        className="absolute -top-12 -right-12 h-32 w-32 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity"
        style={{ background: template.cor }}
      />

      <div className="relative">
        <div className="flex items-start justify-between mb-4">
          <div
            className="h-11 w-11 rounded-xl flex items-center justify-center"
            style={{ background: `${template.cor}20`, border: `1px solid ${template.cor}40` }}
          >
            <LayoutTemplate className="h-5 w-5" style={{ color: template.cor }} />
          </div>
          <span className="text-[10px] text-white/40 uppercase tracking-wider px-2 py-1 rounded-full bg-white/5 border border-white/10">
            {template.setor}
          </span>
        </div>

        <h3 className="text-white font-medium mb-1">{template.nome}</h3>
        <p className="text-xs text-white/50 leading-relaxed mb-5">
          {template.descricao}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <div>
            <div className="text-[10px] text-white/40 uppercase tracking-wider">Usos</div>
            <div className="text-sm text-white font-medium">{template.usos}</div>
          </div>
          <div>
            <div className="text-[10px] text-white/40 uppercase tracking-wider flex items-center gap-1">
              <TrendingUp className="h-2.5 w-2.5" /> Conversão
            </div>
            <div className="text-sm text-[#c1fbd4] font-medium">{template.conversao}%</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
