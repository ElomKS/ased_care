import { useState } from "react";
import Lightbox from "../components/Lightbox";
import Placeholder from "../components/Placeholder";
import { useLanguage } from "../i18n/useLanguage";
import styles from "./pages.module.css";
import gallery from "./Gallery.module.css";

export default function Gallery() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<string | null>(null);

  const photos = [
    { label: t.gallery.caption2006Members, seed: "g-2006-members" },
    { label: t.gallery.caption2006Housing, seed: "g-2006-housing" },
    { label: t.gallery.caption2006Boys, seed: "g-2006-boys" },
    { label: t.gallery.caption2008Families, seed: "g-2008-families" },
    { label: t.gallery.caption2006Girls, seed: "g-2006-girls" },
    { label: t.gallery.caption2006Family, seed: "g-2006-family" },
    { label: t.gallery.captionSchool, seed: "g-school" },
    { label: t.gallery.captionMeal, seed: "g-meal" },
    { label: t.gallery.captionHealth, seed: "g-health" },
  ];

  return (
    <>
      <section className={styles.pageHero}>
        <div className="container">
          <h1>{t.gallery.title}</h1>
          <p>{t.gallery.intro}</p>
        </div>
      </section>

      <section className={`container ${styles.section}`}>
        <div className={gallery.grid}>
          {photos.map((photo) => (
            <button
              key={photo.seed}
              type="button"
              className={gallery.item}
              onClick={() => setSelected(photo.label)}
            >
              <div style={{ aspectRatio: "4/3" }}>
                <Placeholder label={photo.label} seed={photo.seed} />
              </div>
              <span className={gallery.caption}>{photo.label}</span>
            </button>
          ))}
        </div>
      </section>

      {selected && <Lightbox label={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
