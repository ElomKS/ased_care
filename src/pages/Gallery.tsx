import { useState } from "react";
import Lightbox from "../components/Lightbox";
import MediaImage from "../components/MediaImage";
import { useLanguage } from "../i18n/useLanguage";
import { media } from "../media";
import styles from "./pages.module.css";
import gallery from "./Gallery.module.css";

export default function Gallery() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState<number | null>(null);

  const photos = [
    { label: t.gallery.caption2006Members, src: media.gallery.members },
    { label: t.gallery.caption2006Housing, src: media.gallery.housing },
    { label: t.gallery.caption2006Boys, src: media.gallery.boys },
    { label: t.gallery.caption2008Families, src: media.gallery.families },
    { label: t.gallery.caption2006Girls, src: media.gallery.girls },
    { label: t.gallery.caption2006Family, src: media.gallery.family },
    { label: t.gallery.captionSchool, src: media.gallery.school },
    { label: t.gallery.captionMeal, src: media.gallery.meal },
    { label: t.gallery.captionHealth, src: media.gallery.health },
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
          {photos.map((photo, index) => (
            <button
              key={photo.src + photo.label}
              type="button"
              className={gallery.item}
              onClick={() => setSelected(index)}
            >
              <div className={gallery.thumb}>
                <MediaImage src={photo.src} alt={photo.label} />
              </div>
              <span className={gallery.caption}>{photo.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className={`container ${styles.section}`}>
        <h2>{t.gallery.videoTitle}</h2>
        <p className={gallery.videoText}>{t.gallery.videoText}</p>
        <video className={gallery.video} controls preload="metadata" poster={media.gallery.school}>
          <source src={media.video} type="video/mp4" />
          {t.gallery.videoTitle}
        </video>
      </section>

      {selected !== null && (
        <Lightbox
          src={photos[selected].src}
          label={photos[selected].label}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  );
}
