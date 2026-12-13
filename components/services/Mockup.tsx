"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import frame from "@/components/sections/Services.module.css";
import styles from "./Mockup.module.css";

type Device = "desktop" | "mobile";
type Shot = { src: string; alt: string; width: number; height: number };
export type ZoomLabels = { zoomDesktop: string; zoomMobile: string; close: string };

/** Screenshots in a laptop and a phone. Clicking either one enlarges it. */
export function Mockup({ desktop, mobile, labels }: { desktop: Shot; mobile: Shot; labels: ZoomLabels }) {
  const [zoomed, setZoomed] = useState<Device>("desktop");
  const dialog = useRef<HTMLDialogElement>(null);
  const shot = zoomed === "desktop" ? desktop : mobile;

  const zoom = (device: Device) => {
    setZoomed(device);
    dialog.current?.showModal();
  };

  return (
    <>
      <div className={frame.devices}>
        <div className={frame.laptop}>
          {/* sizes are generous on purpose: smaller files looked blurry in the frame. */}
          <Image {...desktop} alt={desktop.alt} quality={92} sizes="(min-width: 52rem) 62rem, 180vw" />
          <button type="button" className={styles.open} aria-label={`${labels.zoomDesktop}: ${desktop.alt}`} onClick={() => zoom("desktop")} />
        </div>
        <div className={frame.phone}>
          <Image {...mobile} alt={mobile.alt} quality={92} sizes="(min-width: 52rem) 14rem, 44vw" />
          <button type="button" className={styles.open} aria-label={`${labels.zoomMobile}: ${mobile.alt}`} onClick={() => zoom("mobile")} />
        </div>
      </div>

      {/* Clicking anywhere inside the dialog closes it, and so does Esc. */}
      <dialog ref={dialog} className={styles.dialog} aria-label={shot.alt} onClick={() => dialog.current?.close()}>
        <Image key={shot.src} {...shot} alt={shot.alt} quality={92} sizes="95vw" />
        <button type="button" className="button" autoFocus>
          {labels.close}
        </button>
      </dialog>
    </>
  );
}
