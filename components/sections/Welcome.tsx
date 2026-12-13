import { Reveal } from "@/components/effects/Reveal";
import { Typewriter } from "@/components/effects/Typewriter";
import type { Content } from "@/content/types";
import styles from "./Welcome.module.css";

export function Welcome({ welcome }: { welcome: Content["welcome"] }) {
  return (
    <section id="welcome" className={`container section ${styles.welcome}`}>
      <Typewriter before={welcome.before} highlight={welcome.highlight} after={welcome.after} />
      <Reveal>
        <p className={styles.intro}>{welcome.intro}</p>
      </Reveal>
    </section>
  );
}
