import type { Metadata } from "next";
import { Poppins, Space_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { notFound } from "next/navigation";
import { getContent, isLocale, locales } from "@/content";
import "../globals.css";

const sans = Poppins({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-sans" });
const mono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-mono" });

// Absolute base for social preview URLs. Update if the site moves to its own domain.
const siteUrl = "https://matheustacto.vercel.app";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type Props = { children: React.ReactNode; params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { title, description } = getContent(locale).meta;
  const image = { url: `/og-${locale}.png`, width: 1200, height: 630, alt: title };
  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: { "pt-BR": "/pt", en: "/en", "x-default": "/pt" },
    },
    openGraph: {
      type: "website",
      siteName: title,
      title,
      description,
      url: `/${locale}`,
      locale: locale === "pt" ? "pt_BR" : "en_US",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html
      lang={getContent(locale).htmlLang}
      data-scroll-behavior="smooth"
      className={`${sans.variable} ${mono.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
