import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Erick Duarte | Editor de Vídeo & VFX",
  description:
    "Portfólio de Erick Viana (Erick Duarte / 3rickvfx) — Editor de Vídeo e Criador de Conteúdo especialista em vídeos curtos, retenção de audiência, storytelling e VFX para redes sociais.",
  keywords: [
    "Editor de Vídeo",
    "VFX",
    "Reels",
    "TikTok",
    "Motion Graphics",
    "Color Grading",
    "Premiere Pro",
    "After Effects",
    "Erick Duarte",
    "Erick Viana",
    "3rickvfx",
    "Belo Horizonte",
  ],
  authors: [{ name: "Erick Duarte (3rickvfx)" }],
  openGraph: {
    title: "Erick Duarte | Editor de Vídeo & VFX",
    description:
      "Edição dinâmica que prende a atenção nos primeiros segundos. Vídeos curtos, retenção de audiência, storytelling e VFX.",
    type: "website",
    locale: "pt_BR",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="bg-[#050505] text-white antialiased selection:bg-violet-500/35 selection:text-white">
        {children}
      </body>
    </html>
  );
}
