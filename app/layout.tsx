import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";
import "./aureon-depth.css";
import "./portfolio-refinements.css";
import "./minimal-ambient.css";
import "./metal-depth.css";
import "./office-studio.css";
import { PortfolioDepthExperience } from "./components/PortfolioDepthExperience";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap"
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  display: "swap"
});

const siteUrl = "https://ofmrmatte-production.up.railway.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Matheus Ferreira Folgado | Gestão de processos, dados e software",
  description:
    "Portfólio de Matheus Ferreira Folgado. Projetos independentes em análise de dados, gestão operacional e automação, incluindo ARCHI e AutoDDS.",
  alternates: {
    canonical: "/"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  openGraph: {
    title: "Matheus Ferreira Folgado | Gestão de processos, dados e software",
    description:
      "Projetos independentes de análise de dados, gestão operacional e automação.",
    url: siteUrl,
    siteName: "Matheus Ferreira Folgado",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Matheus Ferreira Folgado"
      }
    ]
  },
  icons: {
    icon: "/favicon.svg"
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#09090b"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${newsreader.variable}`} data-scroll-behavior="smooth">
      <body><PortfolioDepthExperience />{children}</body>
    </html>
  );
}
