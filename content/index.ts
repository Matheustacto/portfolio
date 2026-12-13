import { en } from "./en";
import { pt } from "./pt";
import type { Content, Locale } from "./types";

export const locales: Locale[] = ["pt", "en"];

const dictionaries: Record<Locale, Content> = { pt, en };

export const isLocale = (value: string): value is Locale => (locales as string[]).includes(value);

export const getContent = (locale: Locale): Content => dictionaries[locale];
