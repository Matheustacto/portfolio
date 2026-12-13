"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Lightbox, type LightboxLabels } from "./Lightbox";
import styles from "./Gallery.module.css";

type Picture = { src: string; title: string; alt: string };
export type GalleryLabels = LightboxLabels & { open: string };

/** The first screenshot at full card width. Clicking it opens all of them, enlarged. */
export function Gallery({ shots, more, labels }: { shots: Picture[]; more: string; labels: GalleryLabels }) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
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

      <Lightbox
        ref={dialog}
        shots={shots.map((shot) => ({ ...shot, width: 2560, height: 1600 }))}
        index={index}
        onStep={step}
        labels={labels}
      />
    </>
  );
}
