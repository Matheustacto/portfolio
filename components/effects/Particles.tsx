"use client";

import { useEffect, useRef } from "react";

const LINK_DISTANCE = 130;

type Point = { x: number; y: number };
type Dot = Point & { vx: number; vy: number; r: number };

/** Drifting dots joined by lines, behind the whole page. */
export function Particles() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -999, y: -999 };
    let dots: Dot[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;

    function line(a: Point, b: Point, color: string, strength: number) {
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (distance > LINK_DISTANCE) return;
      context!.strokeStyle = `rgb(${color} / ${(1 - distance / LINK_DISTANCE) * strength})`;
      context!.beginPath();
      context!.moveTo(a.x, a.y);
      context!.lineTo(b.x, b.y);
      context!.stroke();
    }

    function draw() {
      context!.clearRect(0, 0, width, height);
      dots.forEach((dot, index) => {
        context!.fillStyle = "rgb(150 175 255 / 0.75)";
        context!.beginPath();
        context!.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
        context!.fill();
        for (let next = index + 1; next < dots.length; next++) {
          line(dot, dots[next], "120 150 255", 0.28);
        }
        line(pointer, dot, "255 194 26", 0.6);
      });
    }

    function resize() {
      const ratio = window.devicePixelRatio || 1;
      // Phones change only the height while scrolling (address bar): keep the same dots then.
      const sameWidth = width === window.innerWidth;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = width * ratio;
      canvas!.height = height * ratio;
      context!.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (!sameWidth) {
        const count = Math.min(110, Math.round((width * height) / 13000));
        dots = Array.from({ length: count }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.6 + 0.6,
        }));
      }
      draw();
    }

    function tick() {
      for (const dot of dots) {
        dot.x += dot.vx;
        dot.y += dot.vy;
        if (dot.x < 0 || dot.x > width) dot.vx *= -1;
        if (dot.y < 0) dot.vy = Math.abs(dot.vy);
        if (dot.y > height) dot.vy = -Math.abs(dot.vy);
      }
      draw();
      frame = requestAnimationFrame(tick);
    }

    function move(event: PointerEvent) {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    }

    resize();
    window.addEventListener("resize", resize);
    if (!still) {
      window.addEventListener("pointermove", move);
      frame = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{ position: "fixed", inset: 0, width: "100%", height: "100%", zIndex: -1 }}
    />
  );
}
