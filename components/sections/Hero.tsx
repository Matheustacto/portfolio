import { Icon } from "@/components/ui/Icons";
import { SocialLink } from "@/components/ui/SocialLink";
import { getContactLinks } from "@/content/links";
import { brand } from "@/content/shared";
import type { Content } from "@/content/types";
import styles from "./Hero.module.css";

type Props = { hero: Content["hero"]; contact: Content["contact"] };

export function Hero({ hero, contact }: Props) {
  const links = getContactLinks(contact);

  return (
    <section id="home" className={`container ${styles.hero}`}>
      <p className={styles.greeting}>{hero.greeting}</p>
      <h1 className={styles.name}>{brand}</h1>
      <p className={styles.tagline}>{hero.tagline}</p>
      <ul className={styles.social} aria-label={hero.social}>
        {(["linkedin", "whatsapp", "email"] as const).map((key) => (
          <li key={key}>
            <SocialLink icon={key} href={links[key]} label={contact[key]} newTab={contact.newTab} />
          </li>
        ))}
      </ul>
      <a href="#welcome" className={styles.down} aria-label={hero.scroll}>
        <Icon name="down" />
      </a>
    </section>
  );
}
