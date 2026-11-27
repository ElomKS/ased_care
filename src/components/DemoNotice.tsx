import { useLanguage } from "../i18n/useLanguage";
import styles from "../pages/pages.module.css";

/** Rappel explicite que les formulaires sont une démonstration sans envoi réel. */
export default function DemoNotice() {
  const { t } = useLanguage();

  return (
    <p className={styles.demoNotice}>
      <strong>{t.form.demoNotice}</strong>
      <br />
      {t.form.demoContact}{" "}
      <a href="mailto:asedkidal@yahoo.fr">{t.form.demoContactLink}</a>
    </p>
  );
}
