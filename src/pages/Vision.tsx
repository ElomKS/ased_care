import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/useLanguage";
import styles from "./pages.module.css";

const icons = ["📚", "🍚"];

export default function Vision() {
  const { t, href } = useLanguage();

  return (
    <>
      <section className={styles.pageHero}>
        <div className="container">
          <h1>{t.vision.title}</h1>
          <p>{t.vision.intro}</p>
        </div>
      </section>

      <section className={`container ${styles.section}`}>
        <div className={`${styles.grid} ${styles.grid2}`}>
          {t.vision.items.map((item, i) => (
            <article key={item.title} className={styles.card}>
              <div className={styles.pillarIcon}>{icons[i]}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>

        <blockquote className={styles.quote}>{t.vision.quote}</blockquote>

        <div className={styles.actions}>
          <Link to={href("/notre-mission")} className={styles.btn}>
            {t.vision.cta} →
          </Link>
        </div>
      </section>
    </>
  );
}
