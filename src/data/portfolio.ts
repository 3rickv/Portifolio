export type ProjectCategory =
  | "Todos"
  | "Reels & Social"
  | "VFX & Motion"
  | "Humor & Viral";

export type VideoSourceType = "gdrive" | "youtube" | "mp4" | "drive-folder";

export interface VideoProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "Todos">;
  duration: string;
  /**
   * Tipo de mídia suportada pelo player modal:
   * - "gdrive": cole o link de compartilhamento do arquivo no Google Drive (ex: https://drive.google.com/file/d/FILE_ID/view)
   * - "youtube": cole o link do YouTube Shorts ou vídeo normal
   * - "mp4": caminho local na pasta public/ (ex: "/videos/reel-01.mp4") ou URL direta .mp4
   * - "drive-folder": abre preview + botão direto para o acervo no Google Drive
   */
  sourceType: VideoSourceType;
  videoUrl: string;
  /** Opcional: imagem de capa local em /public/thumbs/... ou URL externa */
  thumbnailUrl?: string;
  /** Gradiente visual exibido quando não há thumbnailUrl definida */
  accentGradient: string;
  tags: string[];
  description: string;
  timecode: string;
}

export interface MetricItem {
  value: string;
  label: string;
}

export interface ClientItem {
  name: string;
  segment: string;
  code: string;
}

export interface ExperienceItem {
  role: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface SoftwareItem {
  name: string;
  badge: string;
  role: string;
  accent: string;
}

export interface ReferenceItem {
  name: string;
  role: string;
  company: string;
  phone: string;
  phoneRaw: string;
}

export const DRIVE_PORTFOLIO_URL =
  "https://drive.google.com/drive/folders/1uSGp7nswJ9Ne9VX9_QsjCzOBcQJg7uoe?usp=drive_link";

export const WHATSAPP_NUMBER = "5531995217810";
export const WHATSAPP_DISPLAY = "(31) 99521-7810";
export const WHATSAPP_MESSAGE =
  "Olá Erick! Vi seu portfólio e gostaria de conversar sobre edição de vídeos.";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

export const CONTACT_INFO = {
  brandName: "Erick Duarte",
  handle: "3rickvfx",
  location: "Sabará / Belo Horizonte - MG",
  email: "3rickv07@gmail.com",
  whatsappDisplay: WHATSAPP_DISPLAY,
  whatsappUrl: WHATSAPP_URL,
  linkedinUrl: "https://www.linkedin.com/in/3rickvfx/?skipRedirect=true",
  driveUrl: DRIVE_PORTFOLIO_URL,
};

export const HERO_METRICS: MetricItem[] = [
  {
    value: "+200",
    label: "Vídeos produzidos para Instagram Reels",
  },
  {
    value: "+56 mil",
    label: "Seguidores construídos organicamente no TikTok",
  },
  {
    value: "4+",
    label: "Anos de experiência prática em conteúdo digital",
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Todos",
  "Reels & Social",
  "VFX & Motion",
  "Humor & Viral",
];

/**
 * COMO ADICIONAR SEUS VÍDEOS REAIS:
 * 1. Para um vídeo do Google Drive: mude sourceType para "gdrive" e cole o link do arquivo em videoUrl
 *    (ex: "https://drive.google.com/file/d/SEU_ID_AQUI/view?usp=sharing").
 * 2. Para YouTube Shorts: mude sourceType para "youtube" e cole o link do Short em videoUrl.
 * 3. Para arquivo local .mp4: coloque o arquivo em /public/videos/nome.mp4, mude sourceType para "mp4"
 *    e defina videoUrl como "/videos/nome.mp4".
 */
export const PORTFOLIO_PROJECTS: VideoProject[] = [
  {
    id: "reel-retencao-corporativo",
    title: "Posicionamento & Retenção",
    category: "Reels & Social",
    duration: "00:42",
    sourceType: "drive-folder",
    videoUrl: DRIVE_PORTFOLIO_URL,
    accentGradient: "from-violet-600/40 via-fuchsia-900/20 to-[#0a0a0a]",
    tags: ["Cortes Dinâmicos", "Legendas Dinâmicas", "Sound Design"],
    description:
      "Edição orientada à retenção nos primeiros 3 segundos, com ritmo acelerado, tipografia cinética e camada sonora limpa.",
    timecode: "00:00:42:18",
  },
  {
    id: "vfx-transicoes-composicao",
    title: "Transições & Composição VFX",
    category: "VFX & Motion",
    duration: "00:28",
    sourceType: "drive-folder",
    videoUrl: DRIVE_PORTFOLIO_URL,
    accentGradient: "from-cyan-500/35 via-violet-900/25 to-[#0a0a0a]",
    tags: ["VFX", "Motion Graphics", "Color Grading"],
    description:
      "Integração de efeitos visuais no After Effects, speed ramps suaves e tratamento de cor de alto contraste.",
    timecode: "00:00:28:09",
  },
  {
    id: "humor-gancho-viral",
    title: "Comédia & Timing Viral",
    category: "Humor & Viral",
    duration: "00:35",
    sourceType: "drive-folder",
    videoUrl: DRIVE_PORTFOLIO_URL,
    accentGradient: "from-fuchsia-500/35 via-purple-900/20 to-[#0a0a0a]",
    tags: ["Storytelling", "Sound Design", "Legendas Dinâmicas"],
    description:
      "Construção de punchlines com cortes secos, efeitos sonoros pontuais e ganchos testados para engajamento orgânico.",
    timecode: "00:00:35:04",
  },
  {
    id: "reels-aftermovie-energia",
    title: "Aftermovie & Energia de Palco",
    category: "Reels & Social",
    duration: "00:48",
    sourceType: "drive-folder",
    videoUrl: DRIVE_PORTFOLIO_URL,
    accentGradient: "from-indigo-500/40 via-cyan-900/20 to-[#0a0a0a]",
    tags: ["Color Grading", "Beat Sync", "Sound Design"],
    description:
      "Sincronia precisa no beat da trilha, transições orgânicas e atmosfera cinematográfica adaptada ao formato vertical.",
    timecode: "00:00:48:22",
  },
  {
    id: "vfx-hud-tipografia",
    title: "Tipografia 3D & Tracking",
    category: "VFX & Motion",
    duration: "00:31",
    sourceType: "drive-folder",
    videoUrl: DRIVE_PORTFOLIO_URL,
    accentGradient: "from-violet-500/40 via-sky-900/25 to-[#0a0a0a]",
    tags: ["VFX", "Camera Tracking", "Motion"],
    description:
      "Rastreamento de câmera e elementos gráficos inseridos na cena para elevar a percepção de valor da marca.",
    timecode: "00:00:31:15",
  },
  {
    id: "humor-tendencia-formato",
    title: "Trend & Narrativa Curta",
    category: "Humor & Viral",
    duration: "00:24",
    sourceType: "drive-folder",
    videoUrl: DRIVE_PORTFOLIO_URL,
    accentGradient: "from-purple-500/35 via-cyan-900/20 to-[#0a0a0a]",
    tags: ["Ritmo Viral", "Legendas Dinâmicas", "Audio Mix"],
    description:
      "Adaptação ágil de tendências com narrativa direta, zoom-ins estratégicos e leitura instantânea em tela mobile.",
    timecode: "00:00:24:11",
  },
];

export const CLIENTS: ClientItem[] = [
  {
    name: "Quorum RH",
    segment: "Corporativo & Recursos Humanos",
    code: "01",
  },
  {
    name: "Evoca Group",
    segment: "Negócios & Posicionamento",
    code: "02",
  },
  {
    name: "Oitava Igreja",
    segment: "Eventos & Comunidade",
    code: "03",
  },
  {
    name: "DJ Bill",
    segment: "Música & Entretenimento",
    code: "04",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Editor de Vídeo Freelancer",
    period: "Dez/2022 – Atual",
    summary:
      "Edição estratégica voltada para performance e retenção. Pós-produção completa incluindo cortes dinâmicos, legendagem criativa, color grading, tratamento de áudio, VFX e entrega ágil dentro dos prazos.",
    highlights: ["Pós-produção completa", "Foco em retenção", "Entrega ágil"],
  },
  {
    role: "Criador de Conteúdo Digital — TikTok",
    period: "Jan/2020 – Atual",
    summary:
      "Roteirização, gravação e edição de vídeos de humor. Domínio de tendências, formatos virais, testes A/B de ganchos e análise de comportamento de audiência.",
    highlights: ["Testes A/B de ganchos", "Formatos virais", "Análise de audiência"],
  },
];

export const SOFTWARES: SoftwareItem[] = [
  {
    name: "Adobe Premiere Pro",
    badge: "Pr",
    role: "Montagem, ritmo, cortes dinâmicos, áudio e colorização",
    accent: "from-violet-500/25 to-purple-900/30 border-violet-500/40 text-violet-300",
  },
  {
    name: "Adobe After Effects",
    badge: "Ae",
    role: "VFX, composição, tracking e motion graphics",
    accent: "from-cyan-500/25 to-indigo-900/30 border-cyan-400/40 text-cyan-300",
  },
];

export const SPECIALTIES: string[] = [
  "Retenção de Audiência",
  "Storytelling Visual",
  "Color Grading",
  "VFX",
  "Tratamento de Áudio",
  "Adaptação de Linguagem para Reels & TikTok",
];

export const REFERENCES: ReferenceItem[] = [
  {
    name: "Gabrielle",
    role: "Gestora de RH",
    company: "Quorum RH",
    phone: "(31) 98509-8961",
    phoneRaw: "5531985098961",
  },
  {
    name: "Guilherme",
    role: "Editor de Vídeos",
    company: "Oitava Igreja",
    phone: "(31) 99531-1564",
    phoneRaw: "5531995311564",
  },
];

/**
 * Converte links do Google Drive ou YouTube em URLs prontas para iframe embed.
 */
export function getEmbedUrl(sourceType: VideoSourceType, url: string): string | null {
  if (sourceType === "gdrive") {
    const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
    const id = match ? match[1] : url;
    return `https://drive.google.com/file/d/${id}/preview`;
  }

  if (sourceType === "youtube") {
    const shortsMatch = url.match(/shorts\/([a-zA-Z0-9_-]+)/);
    const watchMatch = url.match(/[?&]v=([a-zA-Z0-9_-]+)/);
    const shortLinkMatch = url.match(/youtu\.be\/([a-zA-Z0-9_-]+)/);
    const id = shortsMatch?.[1] || watchMatch?.[1] || shortLinkMatch?.[1];
    return id ? `https://www.youtube.com/embed/${id}?autoplay=1&rel=0` : null;
  }

  return null;
}
