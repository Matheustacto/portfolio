import { Reveal } from "@/components/effects/Reveal";
import { FeaturedProject } from "@/components/services/FeaturedProject";
import { Gallery } from "@/components/services/Gallery";
import { Mockup } from "@/components/services/Mockup";
import type { Content, ShotKind } from "@/content/types";
import styles from "./Services.module.css";

const shots: Record<ShotKind, { desktop: string; mobile: string }> = {
  contracts: { desktop: "/contrato/contrato-computador.png", mobile: "/contrato/contrato-celular.png" },
  dashboard: { desktop: "/dashboard/dashboard-computador.png", mobile: "/dashboard/dashboard-celular.png" },
};
// Same order as the titles and descriptions in the content files.
const crmShots = ["/crm/crm-funil.png", "/crm/crm-cliente.png", "/crm/crm-relatorios.png"];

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
              {service.kind === "crm" ? (
                <Gallery
                  shots={service.screens.map((screen, index) => ({ ...screen, src: crmShots[index] }))}
                  more={service.more}
                  labels={{ ...services.zoom, open: services.zoom.zoomDesktop }}
                />
              ) : (
                <Mockup
                  desktop={{ src: shots[service.kind].desktop, alt: service.desktopAlt, width: 2880, height: 1800 }}
                  mobile={{ src: shots[service.kind].mobile, alt: service.mobileAlt, width: 1280, height: 2560 }}
                  labels={services.zoom}
                />
              )}
              <h3>{service.name}</h3>
              <p className={styles.demo}>{services.demoLabel}</p>
              <blockquote className={styles.problem}>“{service.problem}”</blockquote>
              <p className={styles.delivery}>{service.delivery}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
