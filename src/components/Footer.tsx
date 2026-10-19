import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/useLanguage";
import styles from "./Footer.module.css";

const currentYear = new Date().getFullYear();

function FooterGroup({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <details
      className={styles.group}
      open={open}
      onToggle={(e) => setOpen(e.currentTarget.open)}
    >
      <summary>{title}</summary>
      <ul onClick={() => setOpen(false)}>{children}</ul>
    </details>
  );
}

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div>
          <h3 className={styles.brand}>ASED Care</h3>
          <p>{t.footer.about}</p>
          <p className={styles.email}>
            <a href="mailto:asedkidal@yahoo.fr">asedkidal@yahoo.fr</a>
          </p>
        </div>

        <FooterGroup title={t.footer.links}>
          <li><Link to="/notre-association">{t.nav.association}</Link></li>
          <li><Link to="/notre-equipe">{t.nav.team}</Link></li>
          <li><Link to="/notre-vision">{t.nav.vision}</Link></li>
          <li><Link to="/notre-mission">{t.nav.mission}</Link></li>
          <li><Link to="/projets-et-programmes">{t.nav.projects}</Link></li>
          <li><Link to="/actualites">{t.nav.news}</Link></li>
          <li><Link to="/galerie">{t.nav.gallery}</Link></li>
        </FooterGroup>

        <FooterGroup title={t.nav.takeAction}>
          <li><Link to="/faire-un-don">{t.nav.donate}</Link></li>
          <li><Link to="/parrainer-un-enfant">{t.nav.sponsor}</Link></li>
          <li><Link to="/partenariats">{t.nav.partnerships}</Link></li>
        </FooterGroup>

        <FooterGroup title={t.footer.contactTitle}>
          <li><Link to="/nous-contacter">{t.nav.contact}</Link></li>
          <li><a href="mailto:asedkidal@yahoo.fr">{t.contact.email}</a></li>
          <li>{t.contact.city}</li>
        </FooterGroup>

        <FooterGroup title="Suivre">
          <li>
            <a href="https://www.facebook.com/ASED.BAMAKO.MALI" target="_blank" rel="noreferrer">
              Facebook
            </a>
          </li>
          <li>
            <a href="https://www.facebook.com/ASEDMALI/" target="_blank" rel="noreferrer">
              Facebook (ASED Mali)
            </a>
          </li>
        </FooterGroup>
      </div>

      <div className={styles.bottom}>
        <div className="container">
          © {currentYear} ASED Care — {t.footer.rights} · Kidal, Mali
        </div>
      </div>
    </footer>
  );
}
