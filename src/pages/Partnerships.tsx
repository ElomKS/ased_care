import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/useLanguage";
import styles from "./pages.module.css";

const icons = ["🏘", "🏛", "🤝"];

export default function Partnerships() {
  const { t, href } = useLanguage();

  return (
    <>
      <section className={styles.pageHero}>
        <div className="container">
          <h1>{t.partnerships.title}</h1>
          <p>{t.partnerships.intro}</p>
        </div>
      </section>

      <section className={`container ${styles.section}`}>
        <div className={`${styles.grid} ${styles.grid3}`}>
          {t.partnerships.items.map((item, i) => (
            <article key={item.title} className={styles.card}>
              <div className={styles.pillarIcon}>{icons[i]}</div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <div className={styles.actions}>
          <Link to={href("/nous-contacter")} className={styles.btn}>
            {t.partnerships.cta}
          </Link>
        </div>
      </section>
    </>
  );
}
