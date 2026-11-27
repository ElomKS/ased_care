import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../i18n/useLanguage";

type Meta = { title: string; description: string };

/**
 * Gère le <title>, la meta description et le canonical pour chaque route.
 * L'URL canonique est calculée à partir de l'origine réelle du déploiement.
 */
export default function Seo() {
  const { pathname } = useLocation();
  const { t } = useLanguage();

  // React Router accepte les variantes de casse ; on les canonise en minuscules.
  const path = pathname.replace(/\/+$/, "").toLowerCase() || "/";
  const metaMap = t.seo as unknown as Record<string, Meta>;
  const meta: Meta = metaMap[path] ?? {
    title: `${t.notFound.title} — ${t.brand.name}`,
    description: t.notFound.text,
  };

  useEffect(() => {
    document.title = meta.title;

    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.appendChild(description);
    }
    description.content = meta.description;

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = `${window.location.origin}${path === "/" ? "/" : `${path}/`}`;
  }, [meta, path]);

  return null;
}
