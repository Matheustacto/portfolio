"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Typewriter.module.css";

type Props = { before: string; highlight: string; after: string };

/** Types the sentence once it is on screen. Screen readers get the full sentence. */
export function Typewriter({ before, highlight, after }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);
  const text = before + highlight + after;
  // null: show the whole sentence (before JavaScript runs, or with reduced motion).
  const [length, setLength] = useState<number | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        let count = 0;
        setLength(0);
        timer = window.setInterval(() => {
          count += 1;
          setLength(count);
          if (count >= text.length) window.clearInterval(timer);
        }, 55);
      },
      { threshold: 0.6 },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [text]);

  const count = length ?? text.length;
  const marked = before.length + highlight.length;

  // Each part is split into what is already typed and the invisible remainder,
  // which keeps the line breaks stable while typing.
  const part = (value: string, start: number) => {
    const shown = Math.max(0, Math.min(value.length, count - start));
    const cursorHere = count >= start && (count < start + value.length || start + value.length === text.length);
    return (
      <>
        {value.slice(0, shown)}
        {cursorHere && <span className={styles.cursor} />}
        <span className={styles.rest}>{value.slice(shown)}</span>
      </>
    );
  };

  return (
    <h2 ref={ref} className={styles.title}>
      <span className="visually-hidden">{text}</span>
      <span aria-hidden="true">
        {part(before, 0)}
        <em className={styles.highlight}>{part(highlight, before.length)}</em>
        {part(after, marked)}
      </span>
    </h2>
  );
}
