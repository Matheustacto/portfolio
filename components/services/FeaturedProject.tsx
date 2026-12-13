"use client";

import { useState } from "react";
import { Mockup, type ZoomLabels } from "@/components/services/Mockup";
import type { Content } from "@/content/types";
import styles from "./FeaturedProject.module.css";

/** The real project: screenshots in a laptop and a phone, one screen at a time. */
export function FeaturedProject({ project, zoom }: { project: Content["services"]["featured"]; zoom: ZoomLabels }) {
  const [selected, setSelected] = useState(project.screens[0].id);
  const screen = project.screens.find((item) => item.id === selected)!;
  const source = (device: "desktop" | "mobile") => `/projects/fitflow/${screen.id}-${device}.webp`;

  return (
    <article>
      <Mockup
        desktop={{ src: source("desktop"), alt: screen.alt, width: 1600, height: 1000 }}
        mobile={{ src: source("mobile"), alt: screen.alt, width: 585, height: 1170 }}
        labels={zoom}
      />

      <h3>{project.name}</h3>
      <p className={styles.badge}>{project.badge}</p>
      <blockquote className={styles.problem}>“{project.problem}”</blockquote>
      <p className={styles.delivery}>{project.delivery}</p>

      <div className={styles.tabs} role="group" aria-label={project.screensLabel}>
        {project.screens.map((item) => (
          <button key={item.id} type="button" aria-pressed={item.id === selected} onClick={() => setSelected(item.id)}>
            {item.label}
          </button>
        ))}
      </div>
    </article>
  );
}
