import { Link } from "react-router-dom";
import Placeholder from "../components/Placeholder";
import { useLanguage } from "../i18n/useLanguage";
import styles from "./pages.module.css";

export default function Team() {
  const { t, href } = useLanguage();

  return (
    <>
      <section className={styles.pageHero}>
        <div className="container">
          <h1>{t.team.title}</h1>
          <p>{t.team.intro}</p>
        </div>
      </section>

      <section className={`container ${styles.section}`}>
        <div className={`${styles.grid} ${styles.grid4}`}>
          {t.team.roles.map((member) => (
            <article key={member.role} className={styles.card} style={{ textAlign: "center" }}>
              <div style={{ borderRadius: "50%", overflow: "hidden", aspectRatio: "1", marginBottom: "1rem" }}>
                <Placeholder label={member.role} seed={member.role} />
              </div>
              <h3>{member.role}</h3>
              <p style={{ fontWeight: 600 }}>{member.name}</p>
              <p>{member.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={`container ${styles.section}`}>
        <div className={styles.card}>
          <h3>{t.team.joinTitle}</h3>
          <p>{t.team.joinText}</p>
          <div className={styles.actions}>
            <Link to={href("/nous-contacter")} className={styles.btn}>
              {t.team.cta}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
