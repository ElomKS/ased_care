import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useLanguage } from "../i18n/useLanguage";
import type { Lang } from "../i18n/translations";
import styles from "./Header.module.css";

const associationLinks = [
  { to: "/notre-association", key: "association" as const },
  { to: "/notre-equipe", key: "team" as const },
  { to: "/notre-vision", key: "vision" as const },
  { to: "/notre-mission", key: "mission" as const },
  { to: "/projets-et-programmes", key: "projects" as const },
  { to: "/nous-contacter", key: "contact" as const },
];

export default function Header() {
  const { t, lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!dropdown) return;
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdown(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDropdown(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [dropdown]);

  const close = () => {
    setOpen(false);
    setDropdown(false);
  };

  const langBtn = (code: Lang, label: string) => (
    <button
      key={code}
      type="button"
      className={lang === code ? styles.langActive : styles.langBtn}
      onClick={() => setLang(code)}
      aria-pressed={lang === code}
    >
      {label}
    </button>
  );

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.logo} onClick={close}>
          <span className={styles.logoMark}>♥</span>
          <span className={styles.logoText}>
            <strong>ASED Care</strong>
            <small>Aide et Soutien à l'Enfant Démuni</small>
          </span>
        </Link>

        <button
          type="button"
          className={styles.burger}
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
          aria-expanded={open}
        >
          {open ? "✕" : "☰"}
        </button>

        <div className={`${styles.navWrap} ${open ? styles.open : ""}`}>
          <nav className={styles.nav}>
            <NavLink to="/" end onClick={close}>
              {t.nav.home}
            </NavLink>

            <div
              className={`${styles.dropdown} ${dropdown ? styles.dropdownActive : ""}`}
              ref={dropdownRef}
            >
              <button
                type="button"
                className={styles.dropdownToggle}
                onClick={() => setDropdown((v) => !v)}
                aria-expanded={dropdown}
                aria-haspopup="true"
              >
                {t.nav.association} <span className={styles.caret}>▾</span>
              </button>
              <div className={`${styles.dropdownMenu} ${dropdown ? styles.dropdownOpen : ""}`}>
                {associationLinks.map((link) => (
                  <NavLink key={link.to} to={link.to} onClick={close}>
                    {t.nav[link.key]}
                  </NavLink>
                ))}
              </div>
            </div>

            <NavLink to="/partenariats" onClick={close}>
              {t.nav.partnerships}
            </NavLink>
            <NavLink to="/actualites" onClick={close}>
              {t.nav.news}
            </NavLink>
            <NavLink to="/galerie" onClick={close}>
              {t.nav.gallery}
            </NavLink>
            <NavLink to="/parrainer-un-enfant" onClick={close}>
              {t.nav.sponsor}
            </NavLink>
            <NavLink to="/faire-un-don" className={styles.cta} onClick={close}>
              {t.nav.donate}
            </NavLink>
          </nav>

          <div className={styles.langs}>
            {langBtn("fr", "FR")}
            {langBtn("en", "EN")}
          </div>
        </div>
      </div>
    </header>
  );
}
