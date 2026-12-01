"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Mail,
  Copy,
  Check,
  Linkedin,
  MessageCircle,
  Phone,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";
import { CONTACT_INFO, REFERENCES } from "@/data/portfolio";

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = CONTACT_INFO.email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <footer
      id="contato"
      className="relative border-t border-white/[0.08] bg-[#070709] pt-20 pb-12"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        {/* Discreet Professional References */}
        <div className="mb-16">
          <div className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-zinc-500">
            <ShieldCheck className="h-4 w-4 text-violet-400" />
            <span>Referências Profissionais</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {REFERENCES.map((ref) => (
              <motion.div
                key={ref.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col justify-between gap-3 rounded-xl border border-white/[0.07] bg-[#0b0b0f] px-5 py-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-[family-name:var(--font-space-grotesk)] text-base font-semibold text-white">
                    {ref.name}
                  </p>
                  <p className="text-xs text-zinc-400">
                    {ref.role} na{" "}
                    <span className="text-zinc-200">{ref.company}</span>
                  </p>
                </div>

                <a
                  href={`tel:+${ref.phoneRaw}`}
                  className="inline-flex items-center gap-2 self-start rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-zinc-300 transition-colors hover:border-violet-500/40 hover:text-white sm:self-auto"
                >
                  <Phone className="h-3.5 w-3.5 text-violet-400" />
                  {ref.phone}
                </a>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Main CTA & Direct Channels */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-950/40 via-[#0c0c12] to-[#08080b] p-8 md:p-12"
        >
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-violet-600/20 blur-3xl" />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-zinc-300">
                <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                {CONTACT_INFO.location}
              </div>

              <h2 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[2.65rem] md:leading-[1.12]">
                Vamos escalar a retenção dos seus vídeos?
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-relaxed text-zinc-400 sm:text-base">
                Envie uma mensagem com a sua ideia ou demanda recorrente e
                alinhamos o melhor formato para o seu perfil ou marca.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href={CONTACT_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-violet-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_25px_rgba(139,92,246,0.45)] transition-all hover:bg-violet-500 hover:shadow-[0_0_35px_rgba(139,92,246,0.65)]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Chamar no WhatsApp
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href={CONTACT_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3.5 text-sm font-semibold text-zinc-200 transition-all hover:border-cyan-400/50 hover:text-white"
                >
                  <Linkedin className="h-4 w-4 text-cyan-400" />
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-3.5 lg:col-span-5">
              {/* WhatsApp Card */}
              <a
                href={CONTACT_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-white/[0.09] bg-black/40 p-4 transition-colors hover:border-violet-500/45"
              >
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
                    <MessageCircle className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="block text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                      WhatsApp
                    </span>
                    <span className="text-sm font-semibold text-white">
                      {CONTACT_INFO.whatsappDisplay}
                    </span>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-violet-300" />
              </a>

              {/* Email Card with Copy Feedback */}
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/[0.09] bg-black/40 p-4">
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="flex min-w-0 items-center gap-3.5"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[11px] font-mono uppercase tracking-wider text-zinc-500">
                      E-mail
                    </span>
                    <span className="block truncate text-sm font-semibold text-white">
                      {CONTACT_INFO.email}
                    </span>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copiar e-mail"
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-all ${
                    copied
                      ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-300"
                      : "border-white/10 bg-white/[0.04] text-zinc-300 hover:border-violet-500/50 hover:text-white"
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copiar
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {CONTACT_INFO.brandName} (@
            {CONTACT_INFO.handle}). Todos os direitos reservados.
          </p>
          <p className="font-mono text-[11px] text-zinc-600">
            CUT • COLOR • VFX • SOUND
          </p>
        </div>
      </div>
    </footer>
  );
}
