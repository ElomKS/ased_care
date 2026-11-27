import { useState } from "react";
import Placeholder from "./Placeholder";
import styles from "./MediaImage.module.css";

interface MediaImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: "lazy" | "eager";
}

/** Image locale de l'association, avec repli si le fichier est indisponible. */
export default function MediaImage({
  src,
  alt,
  className,
  loading = "lazy",
}: MediaImageProps) {
  const [failed, setFailed] = useState(false);
  const classes = [styles.image, className].filter(Boolean).join(" ");

  if (failed) {
    return <Placeholder label={alt} seed={src} className={classes} />;
  }

  return (
    <img
      src={src}
      alt={alt}
      className={classes}
      loading={loading}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
