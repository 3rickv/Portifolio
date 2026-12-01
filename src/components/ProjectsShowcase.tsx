"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  X,
  ExternalLink,
  FolderOpen,
  Film,
  Sparkles,
} from "lucide-react";
import {
  PORTFOLIO_PROJECTS,
  PROJECT_CATEGORIES,
  DRIVE_PORTFOLIO_URL,
  getEmbedUrl,
  type ProjectCategory,
  type VideoProject,
} from "@/data/portfolio";

export default function ProjectsShowcase() {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategory>("Todos");
  const [selectedProject, setSelectedProject] = useState<VideoProject | null>(
    null
  );

  const filteredProjects =
    activeCategory === "Todos"
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    if (selectedProject) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projetos"
      className="relative border-t border-white/[0.06] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-violet-400">
              // Showreel & Vitrine 9:16
            </span>
            <h2 className="mt-2 font-[family-name:var(--font-space-grotesk)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Projetos em Destaque
            </h2>
            <p className="mt-2 max-w-xl text-sm text-zinc-400 sm:text-base">
              Seleção vertical pensada para mobile. Filtre por estilo e clique
              para visualizar os detalhes de edição e pós-produção.
            </p>
          </div>

          {/* Interactive Category Filters */}
          <div
            role="tablist"
            aria-label="Filtrar projetos por categoria"
            className="flex flex-wrap gap-2"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                    isActive
                      ? "bg-violet-600 text-white shadow-[0_0_20px_rgba(139,92,246,0.4)]"
                      : "border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 9:16 Vertical Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: index * 0.04 }}
                onClick={() => setSelectedProject(project)}
                className="group relative flex aspect-[9/16] cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0a0a0a] p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-violet-500/50 hover:shadow-[0_20px_50px_-15px_rgba(139,92,246,0.3)]"
              >
                {/* Visual Backdrop or Thumbnail */}
                {project.thumbnailUrl ? (
                  <img
                    src={project.thumbnailUrl}
                    alt={project.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${project.accentGradient} transition-opacity duration-500 group-hover:opacity-100`}
                  />
                )}

                {/* Subtle grid & dark scrim for legibility */}
                <div className="pointer-events-none absolute inset-0 bg-timeline-grid opacity-40" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/45 to-transparent" />

                {/* Top HUD */}
                <div className="relative z-10 flex items-center justify-between gap-2">
                  <span className="rounded-full border border-white/15 bg-black/55 px-3 py-1 text-[11px] font-medium text-zinc-200 backdrop-blur-md">
                    {project.category}
                  </span>
                  <span className="rounded-md bg-black/60 px-2 py-1 font-mono text-[11px] text-cyan-300 backdrop-blur-md">
                    {project.duration}
                  </span>
                </div>

                {/* Center Play Button */}
                <div className="relative z-10 flex flex-1 flex-col items-center justify-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-violet-400 group-hover:bg-violet-600 group-hover:shadow-[0_0_30px_rgba(139,92,246,0.75)]">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </div>
                  <span className="mt-3 font-mono text-[10px] tracking-widest text-zinc-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    TC {project.timecode}
                  </span>
                </div>

                {/* Bottom Metadata & Tags */}
                <div className="relative z-10">
                  {/* Miniature editor track bar */}
                  <div className="mb-3 flex h-1 w-full overflow-hidden rounded-full bg-white/10">
                    <div className="w-2/5 bg-violet-500 transition-all duration-500 group-hover:w-3/5" />
                    <div className="w-1/5 bg-cyan-400" />
                  </div>

                  <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-300">
                    {project.description}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/10 bg-white/[0.06] px-2 py-0.5 text-[11px] font-medium text-zinc-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Highlight Banner: Complete Google Drive Catalog */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mt-12 overflow-hidden rounded-2xl border border-violet-500/30 bg-gradient-to-r from-violet-950/50 via-[#0d0d12] to-cyan-950/30 p-6 sm:p-8"
        >
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/15 text-violet-300">
                <Film className="h-6 w-6" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-cyan-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Catálogo Completo em Alta Definição
                </div>
                <h3 className="mt-1 font-[family-name:var(--font-space-grotesk)] text-xl font-bold text-white sm:text-2xl">
                  Explore todo o acervo de edições no Google Drive
                </h3>
                <p className="mt-1.5 max-w-xl text-sm text-zinc-300">
                  Assista na íntegra aos Reels, cortes, experimentos de VFX e
                  entregas recentes diretamente na pasta oficial do portfólio.
                </p>
              </div>
            </div>

            <a
              href={DRIVE_PORTFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#050505] transition-all hover:bg-violet-400 hover:text-white"
            >
              <FolderOpen className="h-4 w-4" />
              Abrir Catálogo no Drive
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Video Player Modal */}
      <AnimatePresence>
        {selectedProject && (
          <VideoModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

function VideoModal({
  project,
  onClose,
}: {
  project: VideoProject;
  onClose: () => void;
}) {
  const embedUrl = getEmbedUrl(project.sourceType, project.videoUrl);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 12 }}
        transition={{ duration: 0.22 }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0a0a0d] shadow-2xl md:flex-row"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar player"
          className="absolute top-3 right-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/70 text-zinc-200 transition-colors hover:border-violet-400 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left: 9:16 Video Container */}
        <div className="flex items-center justify-center bg-black p-4 md:w-[340px] md:shrink-0">
          <div className="relative aspect-[9/16] w-full max-w-[280px] overflow-hidden rounded-xl border border-white/10 bg-[#050505] md:max-w-none">
            {project.sourceType === "mp4" ? (
              <video
                src={project.videoUrl}
                controls
                autoPlay
                playsInline
                className="h-full w-full object-cover"
              />
            ) : embedUrl ? (
              <iframe
                src={embedUrl}
                title={project.title}
                allow="autoplay; fullscreen; encrypted-media"
                allowFullScreen
                className="h-full w-full border-0"
              />
            ) : (
              <div
                className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${project.accentGradient} p-6 text-center`}
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-black/50 text-violet-300">
                  <FolderOpen className="h-6 w-6" />
                </div>
                <p className="mt-4 font-[family-name:var(--font-space-grotesk)] text-base font-bold text-white">
                  Disponível no Acervo Drive
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                  Assista ao arquivo em qualidade original diretamente na pasta
                  do Google Drive.
                </p>
                <a
                  href={project.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-violet-500"
                >
                  Assistir no Drive
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Right: Project Breakdown */}
        <div className="flex flex-1 flex-col justify-between p-6 md:p-8">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-300">
                {project.category}
              </span>
              <span className="font-mono text-xs text-zinc-400">
                {project.duration} • TC {project.timecode}
              </span>
            </div>

            <h3 className="mt-4 font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-white">
              {project.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              {project.description}
            </p>

            <div className="mt-6">
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Técnicas aplicadas
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-white/[0.08] pt-5">
            <a
              href={project.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-violet-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-violet-500"
            >
              Abrir no Google Drive
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-white/15 px-5 py-2.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/30 hover:text-white"
            >
              Fechar
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
