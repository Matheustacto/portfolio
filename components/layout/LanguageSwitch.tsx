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

const names: Record<Locale, string> = { pt: "Português", en: "English" };

/** Inline SVG: flag emojis render as plain letters ("BR", "US") on Windows. */
function Flag({ locale }: { locale: Locale }) {
  const props = { width: 24, height: 24, viewBox: "0 0 24 24", "aria-hidden": true, focusable: false } as const;

  if (locale === "pt") {
    return (
      <svg {...props}>
        <clipPath id="flag-pt"><circle cx="12" cy="12" r="11" /></clipPath>
        <g clipPath="url(#flag-pt)">
          <rect width="24" height="24" fill="#009b3a" />
          <path d="M12 3.5 22 12 12 20.5 2 12Z" fill="#ffdf00" />
          <circle cx="12" cy="12" r="4.4" fill="#002776" />
          <path d="M7.9 11.1c2.6-.6 5.6-.2 8.2 1.4" stroke="#fff" strokeWidth="1" fill="none" />
        </g>
      </svg>
    );
  }

  return (
    <svg {...props}>
      <clipPath id="flag-en"><circle cx="12" cy="12" r="11" /></clipPath>
      <g clipPath="url(#flag-en)">
        <rect width="24" height="24" fill="#fff" />
        {[0, 2, 4, 6, 8, 10, 12].map((i) => (
          <rect key={i} y={i * (24 / 13)} width="24" height={24 / 13} fill="#b22234" />
        ))}
        <rect width="11" height={7 * (24 / 13)} fill="#3c3b6e" />
        {[[3, 3], [7, 3], [5, 5.6], [3, 8.2], [7, 8.2]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="0.7" fill="#fff" />
        ))}
      </g>
    </svg>
  );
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
          aria-label={names[item]}
          title={names[item]}
          aria-current={item === locale ? "true" : undefined}
          scroll={false}
          onClick={(event) => {
            if (item === locale) event.preventDefault();
            // With Ctrl, Cmd or Shift the link opens elsewhere and this page stays put.
            else if (!event.ctrlKey && !event.metaKey && !event.shiftKey) savePosition();
          }}
        >
          <Flag locale={item} />
        </Link>
      ))}
    </>
  );
}
