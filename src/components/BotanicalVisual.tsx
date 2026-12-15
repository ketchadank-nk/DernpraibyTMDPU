import React, { useState } from 'react';
import { BotanicalMotif } from '../types';

interface BotanicalVisualProps {
  imageUrl?: string;
  alt: string;
  motif: BotanicalMotif;
  accentHue?: string;
  partLabel?: string;
  scientificName?: string;
  className?: string;
}

/**
 * Renders generated high-res photography when available,
 * and falls back seamlessly to a crisp, domain-authentic botanical specimen SVG
 * (zero broken images policy).
 */
export const BotanicalVisual: React.FC<BotanicalVisualProps> = ({
  imageUrl,
  alt,
  motif,
  accentHue = '#1E3F20',
  partLabel,
  scientificName,
  className = 'w-full h-full',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <img
        src={imageUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`${className} object-cover`}
      />
    );
  }

  return (
    <div
      className={`${className} relative flex flex-col items-center justify-center overflow-hidden bg-[#ECEAE2] text-[#1E3F20]`}
      style={{
        backgroundImage: `radial-gradient(circle at 25% 20%, ${accentHue}18 0%, transparent 55%), radial-gradient(circle at 80% 80%, #7A9E7E22 0%, transparent 55%)`,
      }}
    >
      {/* Subtle botanical herbarium grid lines */}
      <svg
        className="w-28 h-28 md:w-36 md:h-36 opacity-85"
        viewBox="0 0 140 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="70" cy="70" r="56" stroke={accentHue} strokeOpacity="0.2" strokeWidth="1" strokeDasharray="3 4" />
        {motif === 'rhizome' && (
          <g stroke={accentHue} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M42 92C50 76 62 72 78 76C90 79 102 72 108 62" fill="#D9822B" fillOpacity="0.14" />
            <path d="M56 79C52 60 54 44 64 28C72 44 74 60 68 76" fill="#7A9E7E" fillOpacity="0.22" />
            <path d="M74 76C74 54 82 38 96 26C98 46 92 64 82 77" fill="#7A9E7E" fillOpacity="0.16" />
            <path d="M52 88V106M66 86V110M82 88V104" strokeOpacity="0.65" strokeWidth="1.6" />
          </g>
        )}
        {motif === 'fan-leaf' && (
          <g stroke={accentHue} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M70 112V64" />
            <path
              d="M70 64C50 64 38 50 40 34C48 31 56 34 60 28C66 25 74 25 80 28C84 34 92 31 100 34C102 50 90 64 70 64Z"
              fill="#7A9E7E"
              fillOpacity="0.22"
            />
            <path d="M70 64L52 44M70 64V34M70 64L88 44" strokeOpacity="0.6" strokeWidth="1.4" />
          </g>
        )}
        {motif === 'vine-climber' && (
          <g stroke={accentHue} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M46 114C46 90 90 86 90 64C90 42 54 42 56 22" />
            <path d="M62 84C44 82 36 70 42 58C54 60 62 70 62 84Z" fill="#7A9E7E" fillOpacity="0.22" />
            <path d="M84 58C100 54 106 42 98 32C86 34 80 46 84 58Z" fill="#7A9E7E" fillOpacity="0.18" />
            <circle cx="70" cy="40" r="6" fill="#D9822B" fillOpacity="0.25" stroke="#D9822B" />
          </g>
        )}
        {motif === 'berry-tree' && (
          <g stroke={accentHue} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M70 114V44M70 84L48 64M70 68L94 50" />
            <circle cx="46" cy="58" r="8" fill="#7A9E7E" fillOpacity="0.25" />
            <circle cx="96" cy="46" r="8" fill="#7A9E7E" fillOpacity="0.25" />
            <circle cx="70" cy="36" r="9" fill="#D9822B" fillOpacity="0.25" />
            <path d="M52 94C64 94 76 94 88 94" strokeOpacity="0.35" strokeWidth="1.5" />
          </g>
        )}
        {motif === 'aromatic-spice' && (
          <g stroke={accentHue} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M70 112V30" />
            <path d="M70 82C50 76 42 60 48 44C62 48 70 62 70 82Z" fill="#7A9E7E" fillOpacity="0.22" />
            <path d="M70 72C90 66 98 50 92 34C78 38 70 52 70 72Z" fill="#7A9E7E" fillOpacity="0.18" />
            <circle cx="64" cy="32" r="4" fill="#D9822B" fillOpacity="0.35" />
            <circle cx="76" cy="28" r="4" fill="#D9822B" fillOpacity="0.35" />
          </g>
        )}
        {motif === 'rosette' && (
          <g stroke={accentHue} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
            <path d="M70 102V32" />
            <path d="M70 102C48 100 34 90 36 78C50 80 62 88 70 102Z" fill="#7A9E7E" fillOpacity="0.22" />
            <path d="M70 102C92 100 106 90 104 78C90 80 78 88 70 102Z" fill="#7A9E7E" fillOpacity="0.22" />
            <path d="M70 102C56 88 52 72 60 60C68 72 72 86 70 102Z" fill="#7A9E7E" fillOpacity="0.16" />
            <circle cx="70" cy="30" r="7" fill="#D9822B" fillOpacity="0.25" stroke="#D9822B" />
          </g>
        )}
        {(motif === 'serrated-leaf' || motif === 'lanceolate-flower') && (
          <g stroke={accentHue} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M70 112V34" />
            <path
              d="M70 92C48 84 42 62 52 44C60 32 70 26 70 26C70 26 80 32 88 44C98 62 92 84 70 92Z"
              fill="#7A9E7E"
              fillOpacity="0.22"
            />
            <path d="M70 76L54 64M70 60L56 50M70 76L86 64M70 60L84 50" strokeOpacity="0.65" strokeWidth="1.5" />
            {motif === 'lanceolate-flower' && (
              <circle cx="70" cy="24" r="5" fill="#D9822B" fillOpacity="0.3" stroke="#D9822B" />
            )}
          </g>
        )}
      </svg>

      <div className="mt-1 px-4 text-center">
        {partLabel && (
          <p className="text-xs font-medium text-[#1E3F20]/80">{partLabel}</p>
        )}
        {scientificName && (
          <p className="font-scientific italic text-xs text-[#526454] mt-0.5">{scientificName}</p>
        )}
      </div>
    </div>
  );
};
