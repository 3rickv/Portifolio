"use client";

import { motion } from "framer-motion";
import { Play, FolderOpen, Sparkles } from "lucide-react";
import { CONTACT_INFO, HERO_METRICS } from "@/data/portfolio";

export default function Hero() {
  return (
    <section
      id="sobre"
      className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28"
    >
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 bg-timeline-grid opacity-70" />
      <div className="pointer-events-none absolute inset-0 hero-glow" />

      {/* Decorative subtle timeline playhead line */}
      <div className="pointer-events-none absolute top-0 left-1/2 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-violet-500/25 via-transparent to-transparent lg:block" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="max-w-4xl">
          {/* Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1.5 text-xs font-medium text-violet-300"
          >
            <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
            <span>Editor de Vídeo • VFX • Conteúdo Vertical</span>
            <span className="ml-1 font-mono text-[10px] text-zinc-400">
              REC ● 60FPS
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="font-[family-name:var(--font-space-grotesk)] text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.25rem]"
          >
            Edição dinâmica que prende a atenção nos{" "}
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent">
              primeiros segundos.
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg md:text-xl"
          >
            Sou <strong className="font-semibold text-white">Erick Viana</strong>
            , Editor de Vídeo e Criador de Conteúdo especialista em vídeos
            curtos, retenção de audiência, storytelling e VFX para redes sociais.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <a
              href="#projetos"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-violet-600 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_0_30px_rgba(139,92,246,0.4)] transition-all hover:bg-violet-500 hover:shadow-[0_0_40px_rgba(139,92,246,0.6)]"
            >
              <Play className="h-4 w-4 fill-current transition-transform group-hover:scale-110" />
              Ver Portfólio
            </a>

            <a
              href={CONTACT_INFO.driveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/[0.03] px-7 py-3.5 text-sm font-semibold text-zinc-100 backdrop-blur-sm transition-all hover:border-cyan-400/50 hover:bg-white/[0.07] hover:text-white"
            >
              <FolderOpen className="h-4 w-4 text-cyan-400" />
              Acessar Acervo no Drive
            </a>
          </motion.div>
        </div>

        {/* Unique Social Proof Metrics Bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.34 }}
          className="mt-16 rounded-2xl border border-white/[0.08] bg-[#0a0a0a]/90 p-1 backdrop-blur-md md:mt-20"
        >
          {/* Decorative miniature timeline ruler */}
          <div className="flex items-center justify-between border-b border-white/[0.06] px-4 py-2 font-mono text-[10px] tracking-wider text-zinc-500">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              TIMELINE // PROVA DE PERFORMANCE
            </span>
            <span className="hidden sm:inline">00:00:00:00 — 00:04:00:00</span>
          </div>

          <div className="grid grid-cols-1 divide-y divide-white/[0.07] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {HERO_METRICS.map((metric) => (
              <div
                key={metric.value}
                className="flex flex-col gap-1.5 px-6 py-6 md:px-8"
              >
                <span className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-tight text-white md:text-4xl">
                  {metric.value}
                </span>
                <span className="text-sm leading-snug text-zinc-400">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
