import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "../i18n/useLanguage";
import styles from "./pages.module.css";
import local from "./Donor.module.css";

type Kind = "success" | "failed" | "history" | "dashboard";

function kindFromPath(pathname: string): Kind {
  if (pathname.includes("confirmation")) return "success";
  if (pathname.includes("failed")) return "failed";
  if (pathname.includes("history")) return "history";
  return "dashboard";
}

export default function Donor() {
  const { pathname } = useLocation();
  const { t, href } = useLanguage();
  const kind = kindFromPath(pathname);
  const icon = { success: "♥", failed: "!", history: "◷", dashboard: "✦" }[kind];
  const title = {
    success: t.donor.successTitle,
    failed: t.donor.failedTitle,
    history: t.donor.historyTitle,
    dashboard: t.donor.dashboardTitle,
  }[kind];
  const text = {
    success: t.donor.successText,
    failed: t.donor.failedText,
    history: t.donor.historyText,
    dashboard: t.donor.dashboardText,
  }[kind];

  return (
    <section className={styles.pageHero}>
      <div className="container">
        <div className={local.panel}>
          <span className={`${local.icon} ${kind === "failed" ? local.iconWarn : ""}`}>{icon}</span>
          <h1>{title}</h1>
          <p>{text}</p>
          <p className={local.note}>{t.donor.demoNote}</p>
          <div className={styles.actions}>
            <Link to={href("/faire-un-don")} className={styles.btn}>
              {t.donor.cta}
            </Link>
            <Link to={href("/nous-contacter")} className={`${styles.btn} ${styles.btnSecondary}`}>
              {t.nav.contact}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
