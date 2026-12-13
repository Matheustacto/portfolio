"use client";

import Image from "next/image";
import type { Ref } from "react";
import styles from "./Lightbox.module.css";

export type Shot = { src: string; alt: string; width: number; height: number; title?: string };
export type LightboxLabels = { previous: string; next: string; close: string; drag: string };

type Props = {
  ref: Ref<HTMLDialogElement>;
  shots: Shot[];
  index: number;
  onStep: (delta: number) => void;
  labels: LightboxLabels;
};

/** Enlarged screenshots. On phones, wide ones keep a readable size and are dragged sideways. */
export function Lightbox({ ref, shots, index, onStep, labels }: Props) {
  const shot = shots[index];
  const wide = shot.width > shot.height;
  const many = shots.length > 1;

  return (
    <dialog
      ref={ref}
      className={styles.dialog}
      aria-label={shot.title ?? shot.alt}
      // A click outside the content closes it, and so does Esc.
      onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      onKeyDown={(event) => {
        if (!many) return;
        if (event.key === "ArrowLeft") onStep(-1);
        if (event.key === "ArrowRight") onStep(1);
      }}
    >
      {shot.title && (
        <p className={styles.caption} aria-live="polite">
          {shot.title} ({index + 1}/{shots.length})
        </p>
      )}
      {/* The key puts the scroll back at the start when the screen changes. */}
      <div key={shot.src} className={wide ? `${styles.frame} ${styles.wide}` : styles.frame}>
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          quality={92}
          sizes={wide ? "(max-width: 40rem) 60rem, 95vw" : "(max-width: 40rem) 95vw, 30rem"}
        />
      </div>
      {wide && <p className={styles.drag}>{labels.drag}</p>}
      <div className={styles.controls}>
        {many && (
          <>
            <button type="button" className="button" onClick={() => onStep(-1)}>
              {labels.previous}
            </button>
            <button type="button" className="button" onClick={() => onStep(1)}>
              {labels.next}
            </button>
          </>
        )}
        <button type="button" className="button" autoFocus onClick={(event) => event.currentTarget.closest("dialog")?.close()}>
          {labels.close}
        </button>
      </div>
    </dialog>
  );
}
