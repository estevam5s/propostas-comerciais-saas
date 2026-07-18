'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export function HoverCard({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -4 }}
      className={`group relative rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-white/20 transition-all duration-300 overflow-hidden ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#c1fbd4]/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="absolute -top-px left-6 right-6 h-px bg-gradient-to-r from-transparent via-[#c1fbd4]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <div className="relative">{children}</div>
    </motion.div>
  );
}

export function HoverLink({
  href,
  title,
  description,
  icon: Icon,
}: {
  href: string;
  title: string;
  description: string;
  icon: typeof ArrowUpRight;
}) {
  return (
    <a href={href} className="group block">
      <div className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-6 hover:border-white/20 transition-all duration-300 hover:-translate-y-1 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#c1fbd4]/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="relative flex items-start gap-4">
          <div className="h-11 w-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#c1fbd4]/10 group-hover:border-[#c1fbd4]/30 transition-colors">
            <Icon className="h-5 w-5 text-white/60 group-hover:text-[#c1fbd4] transition-colors" strokeWidth={1.75} />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-1.5">
              <h3 className="text-white font-medium group-hover:text-[#c1fbd4] transition-colors">{title}</h3>
              <ArrowUpRight className="h-3.5 w-3.5 text-white/30 group-hover:text-[#c1fbd4] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </div>
            <p className="mt-1.5 text-sm text-white/50 leading-relaxed">{description}</p>
          </div>
        </div>
      </div>
    </a>
  );
}

export function GlowButton({
  href,
  children,
  variant = 'primary',
}: {
  href: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-7 h-12 text-base font-medium transition-all duration-300 ${
        variant === 'primary'
          ? 'bg-[#c1fbd4] text-black hover:bg-[#c1fbd4]/90 shadow-glow-green hover:shadow-[0_0_60px_rgba(193,251,212,0.4)]'
          : 'border border-white/15 text-white hover:bg-white/5 hover:border-white/25'
      }`}
    >
      {children}
    </a>
  );
}
