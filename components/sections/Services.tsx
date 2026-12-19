import { Reveal } from "@/components/effects/Reveal";
import { FeaturedProject } from "@/components/services/FeaturedProject";
import { Gallery } from "@/components/services/Gallery";
import { Mockup } from "@/components/services/Mockup";
import type { Content, ShotKind } from "@/content/types";
import styles from "./Services.module.css";

// Demo screens come in one file per language (name.png and name-en.png).
const shots: Record<ShotKind, string> = { contracts: "/contrato/contrato", dashboard: "/dashboard/dashboard" };
// Same order as the titles and descriptions in the content files.
const crmShots = ["/crm/crm-funil", "/crm/crm-cliente", "/crm/crm-relatorios"];
// The landing page is a real site in Portuguese, so both languages share its files.
const landingShots = ["/landing/landing-computador.webp", "/landing/landing-impacto.webp", "/landing/landing-jornadas.webp", "/landing/landing-midia.webp"];

/** The real project first, then the demo services. */
export function Services({ services }: { services: Content["services"] }) {
  return (
    <section id="services" className="container section">
      <h2 className="section-title">{services.title}</h2>
      <ul className={styles.grid}>
        <li>
          <Reveal className={styles.service}>
            <FeaturedProject project={services.featured} zoom={services.zoom} />
          </Reveal>
        </li>
        {services.items.map((service) => (
          <li key={service.kind}>
            <Reveal className={styles.service}>
              {"screens" in service ? (
                <Gallery
                  shots={service.screens.map((screen, index) => ({ ...screen, src: service.kind === "crm" ? `${crmShots[index]}${services.imageSuffix}.png` : landingShots[index] }))}
                  more={service.more}
                  labels={{ ...services.zoom, open: services.zoom.zoomDesktop }}
                />
              ) : (
                <Mockup
                  desktop={{ src: `${shots[service.kind]}-computador${services.imageSuffix}.png`, alt: service.desktopAlt, width: 2880, height: 1800 }}
                  mobile={{ src: `${shots[service.kind]}-celular${services.imageSuffix}.png`, alt: service.mobileAlt, width: 1280, height: 2560 }}
                  labels={services.zoom}
                />
              )}
              <h3>{service.name}</h3>
              <blockquote className={styles.problem}>“{service.problem}”</blockquote>
              <p className={styles.delivery}>{service.delivery}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
