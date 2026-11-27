import MediaImage from "../components/MediaImage";
import { useLanguage } from "../i18n/useLanguage";
import { media } from "../media";
import styles from "./pages.module.css";

const images = [media.gallery.school, media.gallery.health, media.gallery.meal];

export default function News() {
  const { t } = useLanguage();

  return (
    <>
      <section className={styles.pageHero}>
        <div className="container">
          <h1>{t.news.title}</h1>
          <p>{t.news.intro}</p>
        </div>
      </section>

      <section className={`container ${styles.section}`}>
        <div className={`${styles.grid} ${styles.grid3}`}>
          {t.news.items.map((article, index) => (
            <article key={article.title} className={styles.card} style={{ padding: 0, overflow: "hidden" }}>
              <div style={{ aspectRatio: "16/9" }}>
                <MediaImage src={images[index % images.length]} alt={article.title} />
              </div>
              <div style={{ padding: "1.2rem 1.4rem 1.4rem" }}>
                <p style={{ fontSize: "0.8rem", color: "var(--color-gold)", fontWeight: 600 }}>
                  {new Date(article.date).toLocaleDateString("fr-FR")}
                </p>
                <h3 style={{ margin: "0.4rem 0 0.5rem" }}>{article.title}</h3>
                <p>{article.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
