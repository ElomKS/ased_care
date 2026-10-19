import { useEffect } from "react";
import styles from "./Lightbox.module.css";

interface LightboxProps {
  label: string;
  onClose: () => void;
}

export default function Lightbox({ label, onClose }: LightboxProps) {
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
          <svg viewBox="0 0 640 420" width="100%" height="100%">
            <defs>
              <linearGradient id="lb-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fed7aa" />
                <stop offset="100%" stopColor="#fb923c" />
              </linearGradient>
            </defs>
            <rect width="640" height="420" fill="url(#lb-grad)" />
            <text x="320" y="215" textAnchor="middle" fill="#431407" fontSize="22" fontWeight="600">
              {label}
            </text>
          </svg>
        </div>
        <p className={styles.caption}>{label}</p>
        <button type="button" className={styles.close} onClick={onClose} aria-label="Close">
          ✕
        </button>
      </div>
    </div>
  );
}
