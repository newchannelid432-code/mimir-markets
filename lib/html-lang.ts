import { routing } from "../i18n/routing";

/**
 * Resolves a candidate locale to a supported HTML `lang` attribute value,
 * falling back to `routing.defaultLocale` for missing or unsupported locales.
 */
export function resolveHtmlLang(
  locale: string | undefined | null,
): (typeof routing.locales)[number] {
  const supported = routing.locales.find((candidate) => candidate === locale);
  return supported ?? routing.defaultLocale;
}
