import { useState, type FormEvent } from "react";
import DemoNotice from "../components/DemoNotice";
import { useLanguage } from "../i18n/useLanguage";
import styles from "./pages.module.css";

export default function Donate() {
  const { t } = useLanguage();
  const [amount, setAmount] = useState("25");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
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
          <h1>{t.donate.title}</h1>
          <p>{t.donate.intro}</p>
        </div>
      </section>

      <section className={`container ${styles.split} ${styles.section}`}>
        <form className={styles.form} onSubmit={onSubmit}>
          <DemoNotice />
          <div className={styles.field}>
            <label>{t.donate.amountLabel}</label>
            <div className={styles.amountRow}>
              {t.donate.presets.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  className={
                    amount === preset ? styles.amountChipActive : styles.amountChip
                  }
                  onClick={() => setAmount(preset)}
                >
                  {preset} {t.donate.currency}
                </button>
              ))}
            </div>
            <input
              type="number"
              min="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="don-name">{t.donate.nameLabel}</label>
            <input
              id="don-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="don-email">{t.donate.emailLabel}</label>
            <input
              id="don-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="don-message">{t.donate.messageLabel}</label>
            <textarea
              id="don-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <button type="submit" className={styles.btn}>
            {t.donate.submit}
          </button>

          {sent && <p className={styles.success}>{t.donate.success}</p>}
        </form>

        <div className={styles.card}>
          <h3>{t.donate.infoTitle}</h3>
          <ul className={styles.results}>
            {t.donate.info.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
