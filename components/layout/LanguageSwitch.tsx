"use client";

import Link from "next/link";
import { useEffect } from "react";
import { locales } from "@/content";
import type { Locale } from "@/content/types";

const KEY = "language-switch-position";

/** Remembers which section is on screen, and how far into it, as a fraction. */
function savePosition() {
  const sections = [...document.querySelectorAll<HTMLElement>("main > section[id]")];
  const current = sections.findLast((section) => section.getBoundingClientRect().top <= 1) ?? sections[0];
  if (!current) return;
  const box = current.getBoundingClientRect();
  sessionStorage.setItem(KEY, JSON.stringify({ id: current.id, ratio: -box.top / box.height }));
}

export function LanguageSwitch({ locale }: { locale: Locale }) {
  // Text length differs between languages, so the position is restored per section, not in pixels.
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const saved = sessionStorage.getItem(KEY);
      if (!saved) return;
      sessionStorage.removeItem(KEY);
      const { id, ratio } = JSON.parse(saved) as { id: string; ratio: number };
      const section = document.getElementById(id);
      if (!section) return;
      const box = section.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + box.top + ratio * box.height, behavior: "instant" });
    });
    return () => cancelAnimationFrame(frame);
  }, [locale]);

  return (
    <>
      {locales.map((item) => (
        <Link
          key={item}
          href={`/${item}`}
          hrefLang={item === "pt" ? "pt-BR" : "en"}
          aria-current={item === locale ? "true" : undefined}
          scroll={false}
          onClick={(event) => {
            if (item === locale) event.preventDefault();
            // With Ctrl, Cmd or Shift the link opens elsewhere and this page stays put.
            else if (!event.ctrlKey && !event.metaKey && !event.shiftKey) savePosition();
          }}
        >
          {item.toUpperCase()}
        </Link>
      ))}
    </>
  );
}
