import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/useLanguage";
import styles from "./pages.module.css";
import local from "./NotFound.module.css";

export default function NotFound() {
  const { t, href } = useLanguage();

  return (
    <section className={local.wrap}>
      <div className={`container ${local.inner}`}>
        <span className={local.code}>404</span>
        <span className="eyebrow">{t.nav.home}</span>
        <h1>{t.notFound.title}</h1>
        <p>{t.notFound.text}</p>
        <div className={styles.actions}>
          <Link to={href("/")} className={styles.btn}>
            {t.notFound.cta}
          </Link>
          <Link to={href("/nous-contacter")} className={`${styles.btn} ${styles.btnSecondary}`}>
            {t.nav.contact}
          </Link>
        </div>
      </div>
    </section>
  );
}
