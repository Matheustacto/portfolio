import { notFound } from "next/navigation";
import { Particles } from "@/components/effects/Particles";
import { Footer } from "@/components/layout/Footer";
import { TopBar } from "@/components/layout/TopBar";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Skills } from "@/components/sections/Skills";
import { Welcome } from "@/components/sections/Welcome";
import { getContent, isLocale } from "@/content";

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const content = getContent(locale);

  return (
    <>
      <Particles />
      <TopBar locale={locale} nav={content.nav} languageLabel={content.languageLabel} />
      <main>
        <Hero hero={content.hero} contact={content.contact} />
        <Welcome welcome={content.welcome} />
        <Services services={content.services} />
        <Skills skills={content.skills} />
        <About about={content.about} />
        <Contact contact={content.contact} />
      </main>
      <Footer />
    </>
  );
}
