"use client";

import { useEffect } from "react";
import { startParticles } from "./startParticles";

/** Drifting dots joined by lines, behind the whole page. */
export function Particles() {
  // Covers client-side navigation (PT/EN), where the inline script below does not run.
  useEffect(() => startParticles(), []);

  return (
    <>
      <canvas
        id="particles"
        aria-hidden="true"
        style={{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: -1 }}
        // The script below sets width, height and data-running before React arrives.
        suppressHydrationWarning
      />
      {/* Runs while the browser is still reading the HTML. Inert when rendered on the client. */}
      <script
        type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: `(${startParticles.toString()})()` }}
      />
    </>
  );
}
