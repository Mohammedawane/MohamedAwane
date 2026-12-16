import "server-only";

// The site is French only; proxy.ts sends /en/* to /fr/*.
const dictionaries = {
  fr: () => import("./dictionaries/fr.json").then((m) => m.default),
};

export type Locale = keyof typeof dictionaries;

export const locales: Locale[] = ["fr"];

export const hasLocale = (lang: string): lang is Locale => lang in dictionaries;

export const getDictionary = (locale: Locale) => dictionaries[locale]();
