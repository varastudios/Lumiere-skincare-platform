import { BottleSilhouette } from '../types';

interface BottleIllustrationProps {
  silhouette: BottleSilhouette;
  label?: string;
  className?: string;
}

export function BottleIllustration({
  silhouette,
  label = 'LUMIÈRE',
  className = 'w-full h-full',
}: BottleIllustrationProps) {
  return (
    <div
      className={`relative flex flex-col items-center justify-center bg-gradient-to-b from-[#FFFFFF] via-[#F7F7F7] to-[#EFEFEF] p-6 select-none ${className}`}
    >
      <svg
        viewBox="0 0 180 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-36 h-44 text-[#141414]"
        aria-hidden="true"
      >
        <ellipse cx="90" cy="196" rx="46" ry="7" fill="#D4D4D4" fillOpacity="0.6" />

        {silhouette === 'dropper' && (
          <g>
            <path d="M81 26 C81 18, 99 18, 99 26 L99 44 L81 44 Z" fill="#C8102E" fillOpacity="0.88" stroke="#141414" strokeWidth="1.2" />
            <rect x="75" y="44" width="30" height="14" rx="2" fill="#E5E5E5" stroke="#141414" strokeWidth="1.2" />
            <path
              d="M78 58 L102 58 L118 76 C121 79 122 83 122 88 L122 184 C122 189 118 193 113 193 L67 193 C62 193 58 189 58 184 L58 88 C58 83 59 79 62 76 Z"
              fill="#FFFFFF"
              stroke="#141414"
              strokeWidth="1.2"
            />
            <line x1="90" y1="58" x2="90" y2="165" stroke="#C8102E" strokeWidth="1.4" strokeDasharray="2 2" />
            <rect x="67" y="102" width="46" height="58" fill="#FFFFFF" stroke="#C8102E" strokeWidth="1" />
          </g>
        )}

        {silhouette === 'jar' && (
          <g>
            <rect x="48" y="88" width="84" height="24" rx="3" fill="#C8102E" stroke="#141414" strokeWidth="1.2" />
            <path
              d="M46 112 L134 112 L134 176 C134 186 126 193 116 193 L64 193 C54 193 46 186 46 176 Z"
              fill="#FFFFFF"
              stroke="#141414"
              strokeWidth="1.2"
            />
            <rect x="60" y="128" width="60" height="44" fill="#FFFFFF" stroke="#E5E5E5" strokeWidth="1" />
          </g>
        )}

        {silhouette === 'pump' && (
          <g>
            <path d="M84 28 L108 28 L108 35 L95 35 L95 48 L84 48 Z" fill="#C8102E" stroke="#141414" strokeWidth="1.2" />
            <rect x="76" y="48" width="28" height="16" rx="2" fill="#E5E5E5" stroke="#141414" strokeWidth="1.2" />
            <rect x="58" y="64" width="64" height="129" rx="6" fill="#FFFFFF" stroke="#141414" strokeWidth="1.2" />
            <rect x="67" y="96" width="46" height="66" fill="#FFFFFF" stroke="#C8102E" strokeWidth="1" />
          </g>
        )}

        {silhouette === 'flacon' && (
          <g>
            <rect x="72" y="32" width="36" height="28" rx="2" fill="#C8102E" stroke="#141414" strokeWidth="1.2" />
            <rect x="58" y="60" width="64" height="133" rx="5" fill="#FFFFFF" stroke="#141414" strokeWidth="1.2" />
            <rect x="67" y="92" width="46" height="64" fill="#FFFFFF" stroke="#C8102E" strokeWidth="1" />
          </g>
        )}

        {(silhouette === 'tube' || silhouette === 'ampoule') && (
          <g>
            <path
              d="M58 40 L122 40 L110 156 L70 156 Z"
              fill="#FFFFFF"
              stroke="#141414"
              strokeWidth="1.2"
            />
            <rect x="76" y="156" width="28" height="36" rx="2" fill="#C8102E" stroke="#141414" strokeWidth="1.2" />
            <line x1="58" y1="48" x2="122" y2="48" stroke="#C8102E" strokeWidth="1" />
          </g>
        )}

        <text
          x="90"
          y={silhouette === 'jar' ? 152 : silhouette === 'tube' || silhouette === 'ampoule' ? 105 : 132}
          textAnchor="middle"
          fill="#141414"
          fontSize="8.5"
          letterSpacing="2.4"
          fontFamily="Playfair Display, serif"
        >
          LUMIÈRE
        </text>
      </svg>
      <p className="mt-2 text-[11px] tracking-[0.18em] uppercase text-[#6E6E6E] text-center truncate max-w-[180px]">
        {label}
      </p>
    </div>
  );
}
