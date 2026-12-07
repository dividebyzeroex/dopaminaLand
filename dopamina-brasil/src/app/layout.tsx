import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import "./globals.css";
import TrackingProvider from "@/components/TrackingProvider";
import PwaInit from "@/components/pwa/PwaInit";
import TabBar from "@/components/nav/TabBar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Ocupa a tela inteira, inclusive atrás da barra de status e do recorte da câmera.
  viewportFit: "cover",
  // No app instalado, a área da barra de status assume a cor do cabeçalho escuro
  // (o iOS usa a theme-color ali); no navegador, a cor do papel.
  themeColor: [
    { media: "(display-mode: standalone)", color: "#20211f" },
    { media: "(prefers-color-scheme: dark)", color: "#161715" },
    { color: "#f5f5f0" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.dopaminado.com.br'),
  title: {
    default: "Dopamina: buscador de preços com histórico — o desconto é real?",
    template: "%s · Dopamina",
  },
  description:
    "Buscador de preços grátis com histórico: compare o menor preço entre lojas, veja quanto o produto costuma custar e descubra se o desconto é real ou maquiado antes de comprar.",
  keywords: [
    "dopamina",
    "black friday",
    "histórico de preço",
    "desconto falso",
    "auditoria de preços",
    "comparador de preços",
    "preço justo",
    "alerta de preço",
    "sobrepreço",
    "histórico de preços",
    "dopaminado",
    "buscador de preços",
    "busca de preços",
    "busca desconto",
    "desconto real",
    "verificar preço",
    "comprar barato",
  ],
  robots: "index, follow",
  applicationName: "Dopamina",
  // iPhone: app de tela cheia com a barra de status sobre o cabeçalho escuro.
  appleWebApp: { capable: true, title: "Dopamina", statusBarStyle: "black-translucent" },
  formatDetection: { telephone: false },
  openGraph: {
    title: "Dopamina — desconto de verdade ou maquiagem?",
    description:
      "Histórico de preços e veredito honesto: descubra se o desconto é real antes de comprar.",
    siteName: "Dopamina",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dopamina — desconto de verdade ou maquiagem?",
    description: "Histórico de preços e veredito honesto: descubra se o desconto é real antes de comprar.",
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
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <TrackingProvider>
            <main className="flex-1 overflow-x-clip">{children}</main>
            <PwaInit />
            <TabBar />
        </TrackingProvider>
        <Analytics />
        <SpeedInsights />
        
      </body>
    </html>
  );
}
