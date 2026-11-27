import { useEffect } from "react";
import { useLanguage } from "../i18n/useLanguage";
import styles from "./Lightbox.module.css";

interface LightboxProps {
  src: string;
  label: string;
  onClose: () => void;
}

export default function Lightbox({ src, label, onClose }: LightboxProps) {
  const { t } = useLanguage();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className={styles.overlay} onClick={onClose} role="dialog" aria-modal="true" aria-label={label}>
      <div className={styles.content} onClick={(e) => e.stopPropagation()}>
        <div className={styles.image}>
          <img src={src} alt={label} />
        </div>
        <p className={styles.caption}>{label}</p>
        <button type="button" className={styles.close} onClick={onClose} aria-label={t.common.close}>
          ✕
        </button>
      </div>
    </div>
  );
}
