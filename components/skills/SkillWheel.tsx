"use client";

import { useRef, useState } from "react";
import type { Content } from "@/content/types";
import { logos } from "./logos";
import styles from "./SkillWheel.module.css";

function Mark({ id }: { id: string }) {
  const logo = logos[id];
  if (!logo.path) return <span className={styles.monogram}>{logo.monogram}</span>;
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={logo.path} />
    </svg>
  );
}

/** Keycaps in a circle. The selected one turns to the top. */
export function SkillWheel({ skills }: { skills: Content["skills"] }) {
  const total = skills.items.length;
  // Unbounded on purpose: the wheel keeps turning the short way instead of rewinding.
  const [position, setPosition] = useState(0);
  const dragStart = useRef<number | null>(null);
  const active = ((position % total) + total) % total;
  const current = skills.items[active];

  const turn = (steps: number) => setPosition((value) => value + steps);

  function select(index: number) {
    const half = Math.floor(total / 2);
    turn(((index - active + total + half) % total) - half);
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    turn(event.key === "ArrowRight" ? 1 : -1);
  }

  function onPointerUp(event: React.PointerEvent) {
    if (dragStart.current === null) return;
    const distance = event.clientX - dragStart.current;
    dragStart.current = null;
    if (Math.abs(distance) > 40) turn(distance < 0 ? 1 : -1);
  }

  return (
    <div className={styles.wheel} onKeyDown={onKeyDown}>
      <div
        className={styles.ring}
        onPointerDown={(event) => (dragStart.current = event.clientX)}
        onPointerUp={onPointerUp}
      >
        <ul>
          {skills.items.map((skill, index) => {
            const angle = ((index - position) * 360) / total;
            const logo = logos[skill.id];
            return (
              <li
                key={skill.id}
                className={styles.slot}
                style={{ transform: `rotate(${angle}deg) translateY(var(--radius)) rotate(${-angle}deg)` }}
              >
                <button
                  type="button"
                  className={styles.key}
                  style={{ "--key": logo.color, "--ink": logo.ink } as React.CSSProperties}
                  aria-label={logo.name}
                  aria-pressed={index === active}
                  onClick={() => select(index)}
                >
                  <Mark id={skill.id} />
                </button>
              </li>
            );
          })}
        </ul>

        <div
          className={styles.center}
          style={{ "--key": logos[current.id].color } as React.CSSProperties}
          aria-live="polite"
        >
          <h3 key={current.id}>{logos[current.id].name}</h3>
        </div>
      </div>

      <p key={current.id} className={styles.description}>
        {current.description}
      </p>

      <div className={styles.controls}>
        <button type="button" className="button" onClick={() => turn(-1)} aria-label={skills.previous}>
          ←
        </button>
        <span>
          {active + 1} / {total}
        </span>
        <button type="button" className="button" onClick={() => turn(1)} aria-label={skills.next}>
          →
        </button>
      </div>
      <p className={styles.hint}>{skills.hint}</p>
    </div>
  );
}
