import { SEAL_COLORS } from '../data/presets';
import { SealColor, SealEmblem } from '../types/letter';

interface WaxSealProps {
  color: SealColor;
  emblem: SealEmblem;
  initial?: string;
  size?: number;
  className?: string;
}

export function WaxSeal({
  color,
  emblem,
  initial,
  size = 92,
  className = '',
}: WaxSealProps) {
  const palette = SEAL_COLORS[color];

  const renderEmblem = () => {
    switch (emblem) {
      case 'estrella':
        return (
          <path
            d="M50 31L54.2 43.2L67 44.1L57.1 52.3L60.2 65L50 57.9L39.8 65L42.9 52.3L33 44.1L45.8 43.2L50 31Z"
            fill="none"
            stroke="rgba(255,248,238,0.88)"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
        );
      case 'luna':
        return (
          <path
            d="M55.5 34.5C47.5 35.8 41.5 42.8 41.5 51.2C41.5 60.5 49 68 58.3 68C61.2 68 63.9 67.2 66.2 65.9C58.8 65.4 53 59.2 53 51.6C53 44.6 57.9 38.8 64.5 37.3C61.8 35.4 58.8 34.2 55.5 34.5Z"
            fill="none"
            stroke="rgba(255,248,238,0.88)"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
        );
      case 'corazon':
        return (
          <path
            d="M50 64.5C50 64.5 34 54.4 34 43.6C34 38.7 37.8 35 42.4 35C45.6 35 48.4 36.8 50 39.4C51.6 36.8 54.4 35 57.6 35C62.2 35 66 38.7 66 43.6C66 54.4 50 64.5 50 64.5Z"
            fill="none"
            stroke="rgba(255,248,238,0.88)"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
        );
      case 'rosa':
        return (
          <g
            fill="none"
            stroke="rgba(255,248,238,0.88)"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="50" cy="46" r="8.5" />
            <path d="M50 37.5C55 37.5 59 41.5 59 46.5C59 52.5 53.5 56 48 54.5" />
            <path d="M44 45C44 41.5 47 39 50 39" />
            <path d="M50 55V66" />
            <path d="M50 61C54 59.5 56.5 57.5 57.5 55" />
          </g>
        );
      case 'olivo':
        return (
          <g
            fill="none"
            stroke="rgba(255,248,238,0.88)"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M38 63C44 55 52 46 62 36" />
            <path d="M45 54C41 51 39 47 41 43C45 45 47 49 45 54Z" />
            <path d="M52 47C56 49 60 48 62 44C58 42 54 43 52 47Z" />
            <path d="M55 43C52 39 51 35 54 32C58 34 58 39 55 43Z" />
          </g>
        );
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`wax-grad-${color}`} cx="36%" cy="30%" r="70%">
          <stop offset="0%" stopColor={palette.waxLight} />
          <stop offset="55%" stopColor={palette.waxBase} />
          <stop offset="100%" stopColor={palette.waxDark} />
        </radialGradient>
        <filter id="wax-shadow" x="-18%" y="-18%" width="136%" height="140%">
          <feDropShadow dx="0" dy="5" stdDeviation="4" floodColor="#1C1917" floodOpacity="0.28" />
        </filter>
      </defs>

      {/* Organic hand-poured wax silhouette */}
      <path
        d="M50 5C58 5 64 8 71 10C78 12 85 17 89 24C93 31 94 39 95 47C96 55 93 64 89 72C85 80 78 86 70 90C62 94 53 95 45 94C36 93 27 91 20 85C13 79 8 71 6 62C4 53 5 43 8 34C11 25 16 17 24 12C32 7 41 5 50 5Z"
        fill={`url(#wax-grad-${color})`}
        filter="url(#wax-shadow)"
      />

      {/* Recessed inner stamp ring */}
      <circle
        cx="50"
        cy="50"
        r="30"
        fill="none"
        stroke={palette.waxDark}
        strokeWidth="3"
        opacity="0.6"
      />
      <circle
        cx="50"
        cy="50"
        r="27.5"
        fill="none"
        stroke="rgba(255,248,238,0.28)"
        strokeWidth="1"
      />

      {renderEmblem()}

      {initial && (
        <text
          x="50"
          y="74"
          textAnchor="middle"
          fill="rgba(255,248,238,0.72)"
          fontSize="10"
          fontFamily="Cormorant Garamond, Georgia, serif"
          fontWeight="600"
          letterSpacing="1.5"
        >
          {initial.slice(0, 1).toUpperCase()}
        </text>
      )}
    </svg>
  );
}
