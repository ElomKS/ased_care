import styles from "./Placeholder.module.css";

const palettes = [
  ["#fed7aa", "#fb923c"],
  ["#bbf7d0", "#4ade80"],
  ["#fde68a", "#d97706"],
  ["#fecaca", "#f87171"],
  ["#ddd6fe", "#a78bfa"],
  ["#bae6fd", "#38bdf8"],
];

function hashString(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

interface PlaceholderProps {
  label: string;
  seed?: string;
  className?: string;
}

export default function Placeholder({ label, seed, className }: PlaceholderProps) {
  const [from, to] = palettes[hashString(seed ?? label) % palettes.length];
  const id = `ph-${hashString(seed ?? label)}`;

  return (
    <div className={[styles.placeholder, className].filter(Boolean).join(" ")} role="img" aria-label={label}>
      <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" width="100%" height="100%">
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={from} />
            <stop offset="100%" stopColor={to} />
          </linearGradient>
        </defs>
        <rect width="400" height="260" fill={`url(#${id})`} />
        <circle cx="320" cy="40" r="60" fill="#ffffff" opacity="0.18" />
        <circle cx="60" cy="220" r="80" fill="#000000" opacity="0.06" />
        <path d="M0 200 Q100 160 200 200 T400 200 L400 260 L0 260 Z" fill="#000000" opacity="0.08" />
        <text
          x="200"
          y="135"
          textAnchor="middle"
          fill="#431407"
          fontSize="17"
          fontWeight="600"
          fontFamily="Segoe UI, system-ui, sans-serif"
        >
          {label}
        </text>
      </svg>
    </div>
  );
}
