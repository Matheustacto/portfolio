import Image from "next/image";
import { Reveal } from "@/components/effects/Reveal";
import type { Content } from "@/content/types";
import styles from "./About.module.css";

export function About({ about }: { about: Content["about"] }) {
  return (
    <section id="about" className={`container section ${styles.about}`}>
      <Reveal>
        <div className={styles.photo}>
          <Image
            src="/matheus.jpg"
            alt={about.photoAlt}
            width={900}
            height={1125}
            sizes="(min-width: 52rem) 26rem, 80vw"
          />
        </div>
      </Reveal>

      <Reveal>
        <h2>{about.title}</h2>
        <p className={styles.story}>{about.story}</p>
        <ul className={styles.facts}>
          {about.facts.map((fact) => (
            <li key={fact.text}>
              <span aria-hidden="true">{fact.icon}</span>
              {fact.text}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
