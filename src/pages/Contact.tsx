import { useState, type FormEvent } from "react";
import DemoNotice from "../components/DemoNotice";
import { useLanguage } from "../i18n/useLanguage";
import styles from "./pages.module.css";

export default function Contact() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <section className={styles.pageHero}>
        <div className="container">
          <h1>{t.contact.title}</h1>
          <p>{t.contact.intro}</p>
        </div>
      </section>

      <section className={`container ${styles.split} ${styles.section}`}>
        <form className={styles.form} onSubmit={onSubmit}>
          <DemoNotice />
          <div className={styles.field}>
            <label htmlFor="ct-email">{t.contact.emailLabel}</label>
            <input
              id="ct-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="ct-subject">{t.contact.subjectLabel}</label>
            <input
              id="ct-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="ct-message">{t.contact.messageLabel}</label>
            <textarea
              id="ct-message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            />
          </div>

          <button type="submit" className={styles.btn}>
            {t.contact.submit}
          </button>

          {sent && <p className={styles.success}>{t.contact.success}</p>}
        </form>

        <div className={styles.card}>
          <h3>{t.contact.infoTitle}</h3>
          <p style={{ marginBottom: "0.6rem" }}>
            ✉️ <a href={`mailto:${t.contact.email}`}>{t.contact.email}</a>
          </p>
          <p style={{ marginBottom: "0.6rem" }}>📍 {t.contact.city}</p>
          <p>
            <a
              href="https://www.facebook.com/ASED.BAMAKO.MALI"
              target="_blank"
              rel="noreferrer"
            >
              {t.contact.facebook}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
