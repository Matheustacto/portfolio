"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import mockup from "./Mockup.module.css";
import styles from "./Gallery.module.css";

type Shot = { src: string; title: string; alt: string };
export type GalleryLabels = { open: string; previous: string; next: string; close: string };

/** The first screenshot at full card width. Clicking it opens all of them, enlarged. */
export function Gallery({ shots, more, labels }: { shots: Shot[]; more: string; labels: GalleryLabels }) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const shot = shots[index];
  const step = (delta: number) => setIndex((current) => (current + delta + shots.length) % shots.length);

  const open = () => {
    setIndex(0);
    dialog.current?.showModal();
  };

  return (
    <>
      <button type="button" className={styles.preview} aria-label={`${labels.open}: ${shots[0].alt}`} onClick={open}>
        <Image src={shots[0].src} alt="" width={2560} height={1600} quality={92} sizes="(min-width: 52rem) 62rem, 180vw" />
        <span className={styles.more}>{more}</span>
      </button>

      {/* A click outside the content closes it, and so does Esc. */}
      <dialog
        ref={dialog}
        className={`${mockup.dialog} ${styles.gallery}`}
        aria-label={shot.title}
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}
      >
        <p className={styles.caption} aria-live="polite">
          {shot.title} ({index + 1}/{shots.length})
        </p>
        <Image key={shot.src} src={shot.src} alt={shot.alt} width={2560} height={1600} quality={92} sizes="95vw" />
        <div className={styles.controls}>
          <button type="button" className="button" onClick={() => step(-1)}>
            {labels.previous}
          </button>
          <button type="button" className="button" onClick={() => step(1)}>
            {labels.next}
          </button>
          <button type="button" className="button" autoFocus onClick={() => dialog.current?.close()}>
            {labels.close}
          </button>
        </div>
      </dialog>
    </>
  );
}
