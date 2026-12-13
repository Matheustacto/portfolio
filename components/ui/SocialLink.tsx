import { Icon, type IconName } from "./Icons";
import styles from "./SocialLink.module.css";

type Props = { icon: IconName; href: string; label: string; newTab: string };

/** Round icon link with a tooltip in the site's own style. */
export function SocialLink({ icon, href, label, newTab }: Props) {
  return (
    <a
      className={styles.link}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (${newTab})`}
    >
      <Icon name={icon} />
      <span className={styles.tooltip} aria-hidden="true">
        {label}
      </span>
    </a>
  );
}
