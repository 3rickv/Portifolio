"use client";

import { motion } from "framer-motion";
import { Briefcase, Layers, CheckCircle2 } from "lucide-react";
import { EXPERIENCES, SOFTWARES, SPECIALTIES } from "@/data/portfolio";

export default function ExperienceSkills() {
  return (
    <section
      id="experiencia"
      className="relative border-t border-white/[0.06] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mb-12">
          <span className="font-mono text-xs uppercase tracking-widest text-violet-400">
            // Trajetória & Arsenal Criativo
          </span>
          <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Experiência & Habilidades
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Column 1: Trajetória Profissional */}
          <div className="lg:col-span-7">
            <div className="mb-6 flex items-center gap-2.5 text-sm font-semibold text-zinc-200">
              <Briefcase className="h-4 w-4 text-violet-400" />
              <span>Trajetória Profissional</span>
            </div>

            <div className="relative space-y-6 border-l border-white/10 pl-6">
              {EXPERIENCES.map((exp, idx) => (
                <motion.div
                  key={exp.role}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="relative rounded-2xl border border-white/[0.08] bg-[#0a0a0d] p-6 transition-colors hover:border-violet-500/35"
                >
                  {/* Timeline node dot */}
                  <span className="absolute -left-[31px] top-7 flex h-3 w-3 items-center justify-center rounded-full bg-violet-500 ring-4 ring-[#050505]" />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold text-white sm:text-xl">
                      {exp.role}
                    </h3>
                    <span className="rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-1 font-mono text-xs text-violet-300">
                      {exp.period}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    {exp.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {exp.highlights.map((item) => (
                      <span
                        key={item}
                        className="rounded-md bg-white/[0.04] px-2.5 py-1 text-xs font-medium text-zinc-400"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Column 2: Stack de Ferramentas & Competências */}
          <div className="lg:col-span-5">
            <div className="mb-6 flex items-center gap-2.5 text-sm font-semibold text-zinc-200">
              <Layers className="h-4 w-4 text-cyan-400" />
              <span>Stack de Ferramentas & Competências</span>
            </div>

            {/* Softwares */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45 }}
              className="rounded-2xl border border-white/[0.08] bg-[#0a0a0d] p-6"
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Softwares Principais
              </span>

              <div className="mt-4 space-y-3.5">
                {SOFTWARES.map((sw) => (
                  <div
                    key={sw.name}
                    className="flex items-center gap-4 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5 transition-colors hover:border-white/15"
                  >
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br font-[family-name:var(--font-space-grotesk)] text-lg font-bold ${sw.accent}`}
                    >
                      {sw.badge}
                    </div>
                    <div>
                      <h4 className="font-semibold text-white">{sw.name}</h4>
                      <p className="mt-0.5 text-xs leading-snug text-zinc-400">
                        {sw.role}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Especialidades */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="mt-5 rounded-2xl border border-white/[0.08] bg-[#0a0a0d] p-6"
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Especialidades
              </span>

              <div className="mt-4 flex flex-wrap gap-2.5">
                {SPECIALTIES.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-cyan-400/40 hover:text-white"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-violet-400" />
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
