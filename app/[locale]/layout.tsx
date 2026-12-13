import type { Metadata } from "next";
import { Poppins, Space_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { getContent, isLocale, locales } from "@/content";
import "../globals.css";

const sans = Poppins({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-sans" });
const mono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-mono" });

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return getContent(locale).meta;
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html
      lang={getContent(locale).htmlLang}
      data-scroll-behavior="smooth"
      className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
