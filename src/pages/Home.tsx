import { Link } from "react-router-dom";
import Placeholder from "../components/Placeholder";
import { useLanguage } from "../i18n/useLanguage";
import styles from "./pages.module.css";
import home from "./Home.module.css";

const icons = ["🎓", "🍽", "🩺", "👕"];

export default function Home() {
  const { t } = useLanguage();

  return (
    <>
      <section className={home.hero}>
        <div className={`container ${home.heroGrid}`}>
          <div className={home.heroText}>
            <p className={home.kicker}>ASED Care · Kidal, Mali</p>
            <h1>{t.home.tagline}</h1>
            <p className={home.subtitle}>{t.home.subtitle}</p>
            <div className={styles.actions}>
              <Link to="/faire-un-don" className={styles.btn}>
                {t.home.ctaDon}
              </Link>
              <Link to="/notre-mission" className={`${styles.btn} ${styles.btnSecondary}`}>
                {t.home.ctaDiscover}
              </Link>
            </div>
          </div>
          <div className={home.heroImages}>
            <div className={home.imgMain}>
              <Placeholder label="Membres & enfants d'ASED — Kidal" seed="hero-family" />
            </div>
            <div className={home.imgSmall}>
              <Placeholder label="Quartier Kassabougou" seed="hero-housing" />
            </div>
            <div className={home.imgSmall}>
              <Placeholder label="Enfants de ASED" seed="hero-children" />
            </div>
          </div>
        </div>
      </section>

      <section className={`container ${styles.section}`}>
        <h2>{t.home.actionsTitle}</h2>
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
          <h2>{t.home.historyTitle}</h2>
          <p style={{ color: "var(--color-text-muted)" }}>{t.home.historyText}</p>
          <div className={styles.actions}>
            <Link to="/galerie" className={`${styles.btn} ${styles.btnSecondary}`}>
              {t.home.ctaGallery}
            </Link>
            <Link to="/notre-association" className={styles.btn}>
              {t.nav.association}
            </Link>
          </div>
        </div>
        <div className={home.historyImage}>
          <Placeholder label="2006 — Photo des membres de ASED" seed="history-2006" />
        </div>
      </section>
    </>
  );
}
