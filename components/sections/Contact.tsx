import { Reveal } from "@/components/effects/Reveal";
import { Icon } from "@/components/ui/Icons";
import { getContactLinks } from "@/content/links";
import { contact as data } from "@/content/shared";
import type { Content } from "@/content/types";
import styles from "./Contact.module.css";

export function Contact({ contact }: { contact: Content["contact"] }) {
  const links = getContactLinks(contact);

  return (
    <section id="contact" className="container section">
      <Reveal className={styles.contact}>
        <h2>{contact.title}</h2>
        <p className={styles.lead}>{contact.lead}</p>
        <div className={styles.actions}>
          {(["whatsapp", "email", "linkedin"] as const).map((key) => (
            <a
              key={key}
              className={key === "whatsapp" ? "button button-solid" : "button"}
              href={links[key]}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name={key} size={22} />
              {contact[key]}
              <span className="visually-hidden"> ({contact.newTab})</span>
            </a>
          ))}
        </div>
        {/* For visitors without Gmail: the address can be copied. */}
        <p className={styles.address}>{data.email}</p>
      </Reveal>
    </section>
  );
}
