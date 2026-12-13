import type { Content, Locale } from "@/content/types";
import { LanguageSwitch } from "./LanguageSwitch";
import styles from "./TopBar.module.css";

type Props = { locale: Locale; nav: Content["nav"]; languageLabel: string };

export function TopBar({ locale, nav, languageLabel }: Props) {
  return (
    <header className={styles.bar}>
      <nav aria-label={nav.label} className={`${styles.pill} ${styles.sections}`}>
        <a href="#services">{nav.services}</a>
        <a href="#skills">{nav.skills}</a>
        <a href="#about">{nav.about}</a>
        <a href="#contact">{nav.contact}</a>
      </nav>
      <nav aria-label={languageLabel} className={styles.pill}>
        <LanguageSwitch locale={locale} />
      </nav>
    </header>
  );
}
