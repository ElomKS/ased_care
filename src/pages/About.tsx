import { Link } from "react-router-dom";
import Placeholder from "../components/Placeholder";
import { useLanguage } from "../i18n/useLanguage";
import styles from "./pages.module.css";

export default function About() {
  const { t } = useLanguage();

  return (
    <>
      <section className={styles.pageHero}>
        <div className="container">
          <h1>{t.association.title}</h1>
          <p>{t.association.intro}</p>
        </div>
      </section>

      <section className={`container ${styles.section}`}>
        <div className={`${styles.grid} ${styles.grid3}`}>
          {t.association.sections.map((s, i) => (
            <article key={s.title} className={styles.card}>
              <div className={styles.pillarIcon}>{["🤝", "💛", "📍"][i]}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
        <div className={styles.actions}>
          <Link to="/notre-vision" className={styles.btn}>
            {t.association.cta}
          </Link>
        </div>
      </section>

      <section className={`container ${styles.split} ${styles.section}`}>
        <div style={{ aspectRatio: "16/9", borderRadius: "var(--radius)", overflow: "hidden" }}>
          <Placeholder label="Kidal — Quartier Kassabougou" seed="about-kidal" />
        </div>
        <div style={{ aspectRatio: "16/9", borderRadius: "var(--radius)", overflow: "hidden" }}>
          <Placeholder label="Enfants accompagnés par ASED" seed="about-children" />
        </div>
      </section>
    </>
  );
}
