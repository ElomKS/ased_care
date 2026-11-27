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
  const { t, href, isUsa } = useLanguage();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div>
          <h3 className={styles.brand}>{t.brand.name}</h3>
          <p>{t.footer.about}</p>
        </div>

        <FooterGroup title={t.footer.links}>
          <li><Link to={href("/notre-association")}>{t.nav.association}</Link></li>
          <li><Link to={href("/notre-equipe")}>{t.nav.team}</Link></li>
          <li><Link to={href("/notre-vision")}>{t.nav.vision}</Link></li>
          <li><Link to={href("/notre-mission")}>{t.nav.mission}</Link></li>
          <li><Link to={href("/projets-et-programmes")}>{t.nav.projects}</Link></li>
          <li><Link to={href("/actualites")}>{t.nav.news}</Link></li>
          <li><Link to={href("/galerie")}>{t.nav.gallery}</Link></li>
        </FooterGroup>

        <FooterGroup title={t.nav.takeAction}>
          <li><Link to={href("/faire-un-don")}>{t.nav.donate}</Link></li>
          <li><Link to={href("/parrainer-un-enfant")}>{t.nav.sponsor}</Link></li>
          <li><Link to={href("/partenariats")}>{t.nav.partnerships}</Link></li>
        </FooterGroup>

        <FooterGroup title={t.footer.contactTitle}>
          <li><Link to={href("/nous-contacter")}>{t.nav.contact}</Link></li>
          <li><a href="mailto:asedkidal@yahoo.fr">{t.contact.email}</a></li>
          <li>{t.footer.location}</li>
        </FooterGroup>

        <FooterGroup title={t.footer.socialTitle}>
          <li>
            <a href="https://www.facebook.com/ASED.BAMAKO.MALI" target="_blank" rel="noreferrer">
              {t.footer.facebook}
            </a>
          </li>
          <li>
            <a href="https://www.facebook.com/ASEDMALI/" target="_blank" rel="noreferrer">
              {t.footer.facebookMali}
            </a>
          </li>
        </FooterGroup>
      </div>

      <div className={styles.bottom}>
        <div className="container">
          © {currentYear} {t.brand.name} — {t.footer.rights} · {t.footer.location}
          {" · "}
          <Link to={isUsa ? "/" : "/usa"}>
            {isUsa ? t.nav.mali : t.nav.usa}
          </Link>
        </div>
      </div>
    </footer>
  );
}
