import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { translations, type Lang, type Translations } from "./translations";
import { usaTranslations } from "./usa";
import { LanguageContext } from "./context";

const STORAGE_KEY = "ased-lang";

function getInitialLang(): Lang {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored === "en" || stored === "fr" ? stored : "fr";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Fusion récursive : les clés USA absentes reprennent le contenu principal. */
function mergeTranslations<T>(base: T, override: unknown): T {
  if (Array.isArray(base) || Array.isArray(override)) {
    return (override ?? base) as T;
  }
  if (isRecord(base) && isRecord(override)) {
    const result: Record<string, unknown> = { ...base };
    for (const [key, value] of Object.entries(override)) {
      result[key] = key in result ? mergeTranslations(result[key], value) : value;
    }
    return result as T;
  }
  return (override ?? base) as T;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const { pathname } = useLocation();

  const isUsa = pathname === "/usa" || pathname.startsWith("/usa/");
  const basePath = isUsa ? "/usa" : "";

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const t = useMemo<Translations[Lang]>(
    () =>
      isUsa
        ? mergeTranslations(translations[lang], usaTranslations[lang])
        : translations[lang],
    [lang, isUsa],
  );

  const value = useMemo(() => {
    const href = (path: string) => {
      if (path === "/") return basePath || "/";
      return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
    };

    return { lang, setLang, t, basePath, isUsa, href };
  }, [lang, t, basePath, isUsa]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
