"use client";

import { motion } from "framer-motion";
import { CLIENTS } from "@/data/portfolio";

export default function ClientsSection() {
  return (
    <section
      aria-label="Clientes e segmentos atendidos"
      className="border-t border-white/[0.06] bg-[#08080a] py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
              // Versatilidade de Linguagem
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Clientes & Segmentos Atendidos
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Ritmo e estética adaptados ao posicionamento de cada marca, do
            corporativo ao entretenimento.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CLIENTS.map((client, idx) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="group relative overflow-hidden rounded-xl border border-white/[0.08] bg-[#0c0c10] p-6 transition-all duration-300 hover:border-violet-500/40 hover:bg-[#101016]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-zinc-500 transition-colors group-hover:text-violet-400">
                  {client.code}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-700 transition-colors group-hover:bg-cyan-400" />
              </div>

              <h3 className="mt-5 font-[family-name:var(--font-space-grotesk)] text-xl font-bold tracking-tight text-white">
                {client.name}
              </h3>
              <p className="mt-1.5 text-xs font-medium text-zinc-400">
                {client.segment}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
