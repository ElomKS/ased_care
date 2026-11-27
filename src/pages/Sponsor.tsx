import { useState, type FormEvent } from "react";
import DemoNotice from "../components/DemoNotice";
import { useLanguage } from "../i18n/useLanguage";
import styles from "./pages.module.css";

export default function Sponsor() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [childAge, setChildAge] = useState<string>(t.sponsor.childOptions[0]);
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
          <h1>{t.sponsor.title}</h1>
          <p>{t.sponsor.intro}</p>
        </div>
      </section>

      <section className={`container ${styles.section}`} style={{ maxWidth: 680 }}>
        <form className={styles.form} onSubmit={onSubmit}>
          <DemoNotice />
          <div className={styles.field}>
            <label htmlFor="sp-name">{t.donate.nameLabel}</label>
            <input
              id="sp-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="sp-email">{t.donate.emailLabel}</label>
            <input
              id="sp-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="sp-age">{t.sponsor.childLabel}</label>
            <select
              id="sp-age"
              value={childAge}
              onChange={(e) => setChildAge(e.target.value)}
            >
              {t.sponsor.childOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor="sp-message">{t.donate.messageLabel}</label>
            <textarea
              id="sp-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <button type="submit" className={styles.btn}>
            {t.sponsor.submit}
          </button>

          {sent && <p className={styles.success}>{t.sponsor.success}</p>}
        </form>
      </section>
    </>
  );
}
