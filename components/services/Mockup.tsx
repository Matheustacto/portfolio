"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import frame from "@/components/sections/Services.module.css";
import { Lightbox, type LightboxLabels, type Shot } from "./Lightbox";
import styles from "./Mockup.module.css";

type Device = "desktop" | "mobile";
export type ZoomLabels = LightboxLabels & { zoomDesktop: string; zoomMobile: string };

/** Screenshots in a laptop and a phone. Clicking either one enlarges it. */
export function Mockup({ desktop, mobile, labels }: { desktop: Shot; mobile: Shot; labels: ZoomLabels }) {
  const [zoomed, setZoomed] = useState<Device>("desktop");
  const dialog = useRef<HTMLDialogElement>(null);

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

      <Lightbox ref={dialog} shots={[zoomed === "desktop" ? desktop : mobile]} index={0} onStep={() => {}} labels={labels} />
    </>
  );
}
