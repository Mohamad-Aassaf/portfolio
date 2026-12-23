import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";
import { Footer } from "@/components/navigation/Footer";
import { Header } from "@/components/navigation/Header";
import { dictionary } from "@/data/dictionary";
import { site } from "@/data/site";
import { htmlLang, isLang, langs } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import "../globals.css";

const display = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });
const body = Inter({ subsets: ["latin"], variable: "--font-inter" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", preload: false });

type Props = { children: ReactNode; params: Promise<{ lang: string }> };

// Só existem /en e /pt; qualquer outro idioma dá 404.
export const dynamicParams = false;
export const generateStaticParams = () => langs.map((lang) => ({ lang }));

export const viewport: Viewport = { themeColor: "#080d18", colorScheme: "dark" };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const { title, description } = dictionary[lang].meta;
  return { metadataBase: new URL(site.url), ...pageMetadata(lang, "", title, description) };
}

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dictionary[lang];

  return (
    <html lang={htmlLang[lang]} data-scroll-behavior="smooth" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="font-sans antialiased">
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <a href="#main" className="fixed top-3 left-3 z-[60] -translate-y-20 rounded-md bg-blue px-4 py-2 text-white focus:translate-y-0">
          {t.nav.skip}
        </a>
        <MotionConfig reducedMotion="user">
          <Header lang={lang} t={t.nav} />
          <main id="main" tabIndex={-1} className="outline-none">{children}</main>
          <Footer top={t.footer.top} />
        </MotionConfig>
      </body>
    </html>
  );
}
