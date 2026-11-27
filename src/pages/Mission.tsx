import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/useLanguage";
import styles from "./pages.module.css";

const icons = ["🎯", "🏫", "🩺"];

export default function Mission() {
  const { t, href } = useLanguage();

  return (
    <>
      <section className={styles.pageHero}>
        <div className="container">
          <h1>{t.mission.title}</h1>
          <p>{t.mission.intro}</p>
        </div>
      </section>

      <section className={`container ${styles.section}`}>
        <div className={`${styles.grid} ${styles.grid3}`}>
          {t.mission.items.map((item, i) => (
            <article key={item.title} className={styles.card}>
              <div className={styles.pillarIcon}>{icons[i]}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={`container ${styles.section}`}>
        <h2>{t.mission.resultsTitle}</h2>
        <ul className={styles.results}>
          {t.mission.results.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <div className={styles.actions}>
          <Link to={href("/faire-un-don")} className={styles.btn}>
            {t.mission.cta}
          </Link>
        </div>
      </section>
    </>
  );
}
