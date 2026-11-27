import { Link } from "react-router-dom";
import MediaImage from "../components/MediaImage";
import { useLanguage } from "../i18n/useLanguage";
import { media } from "../media";
import styles from "./pages.module.css";
import home from "./Home.module.css";

export default function Home() {
  const { t, href, isUsa } = useLanguage();
  const icons = isUsa
    ? ["👕", "🍽", "🧸", "🤝"]
    : ["🎓", "🍽", "🩺", "👕"];

  return (
    <>
      <section className={home.hero}>
        <div className={`container ${home.heroGrid}`}>
          <div className={home.heroText}>
            <span className={home.kicker}>{t.home.badge}</span>
            <h1>{t.home.tagline}</h1>
            <p className={home.subtitle}>{t.home.subtitle}</p>
            <div className={`${styles.actions} ${home.heroActions}`}>
              <Link to={href("/faire-un-don")} className={styles.btn}>
                {t.home.ctaDon}
              </Link>
              <Link to={href("/notre-mission")} className={`${styles.btn} ${styles.btnSecondary}`}>
                {t.home.ctaDiscover}
              </Link>
            </div>
            <div className={home.heroNotes}>
              <span>✓ {t.home.pillars[0].title}</span>
              <span>✓ {t.home.pillars[1].title}</span>
              <span>✓ {t.home.pillars[2].title}</span>
              <span>✓ {t.home.pillars[3].title}</span>
            </div>
          </div>

          <div className={home.heroVisual}>
            <div className={home.imgMain}>
              <MediaImage
                src={media.heroFamily}
                alt={t.home.heroAltMain}
                loading="eager"
              />
            </div>
            <div className={home.imgSmall}>
              <MediaImage src={media.heroHousing} alt={t.home.heroAltHousing} />
            </div>
            <div className={home.imgSmall}>
              <MediaImage src={media.heroChildren} alt={t.home.heroAltChildren} />
            </div>
            <div className={home.floatCard}>
              <strong>{t.home.floatYear}</strong>
              <span>{t.home.floatPlace}</span>
            </div>
          </div>
        </div>
      </section>

      <section className={`container ${styles.section}`}>
        <span className="eyebrow">{t.home.brandEyebrow}</span>
        <h2 className="sectionTitle">{t.home.actionsTitle}</h2>
        <div className={`${styles.grid} ${styles.grid4}`}>
          {t.home.pillars.map((pillar, i) => (
            <article key={pillar.title} className={styles.card}>
              <div className={styles.pillarIcon}>{icons[i]}</div>
              <h3>{pillar.title}</h3>
              <p>{pillar.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={home.figures}>
        <div className="container">
          <span className={`eyebrow ${home.figuresEyebrow}`}>{t.home.brandEyebrow}</span>
          <h2>{t.home.figuresTitle}</h2>
          <div className={`${styles.grid} ${styles.grid4}`}>
            {t.home.figures.map((fig) => (
              <div key={fig.value + fig.label} className={styles.figure}>
                <span className={styles.value}>{fig.value}</span>
                <span className={styles.label}>{fig.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`container ${styles.split} ${styles.section}`}>
        <div>
          <span className="eyebrow">{t.home.historyEyebrow}</span>
          <h2 className="sectionTitle">{t.home.historyTitle}</h2>
          <p className="lead">{t.home.historyText}</p>
          <div className={styles.actions}>
            <Link to={href("/galerie")} className={`${styles.btn} ${styles.btnSecondary}`}>
              {t.home.ctaGallery}
            </Link>
            <Link to={href("/notre-association")} className={styles.btn}>
              {t.nav.association}
            </Link>
          </div>
        </div>
        <div className={home.historyImage}>
          <MediaImage src={media.historyMembers} alt={t.home.historyAlt} />
        </div>
      </section>

      <section className={home.impact}>
        <div className={`container ${home.impactInner}`}>
          <div>
            <span className={`eyebrow ${home.impactEyebrow}`}>{t.nav.donate}</span>
            <h2>{t.home.impactTitle}</h2>
            <p>{t.home.impactText}</p>
          </div>
          <Link to={href("/faire-un-don")} className={home.impactBtn}>
            {t.home.ctaButton} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
