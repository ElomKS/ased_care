import { createContext } from "react";
import type { Dict, Lang } from "./translations";

export interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dict;
  /** Préfixe de la section courante : "" pour le Mali, "/usa" pour ASED USA. */
  basePath: string;
  isUsa: boolean;
  /** Construit une URL interne dans la section courante. */
  href: (path: string) => string;
}

export const LanguageContext = createContext<LanguageContextValue | null>(null);
