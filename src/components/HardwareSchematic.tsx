import React from 'react';
import { RigUnit } from '../types/sfx';

interface HardwareSchematicProps {
  type: RigUnit['schematicType'];
  model: string;
}

export const HardwareSchematic: React.FC<HardwareSchematicProps> = ({ type, model }) => {
  return (
    <div className="relative w-full h-36 rounded bg-[#0d0e12] border border-white/[0.07] overflow-hidden flex items-center justify-center">
      <svg
        viewBox="0 0 280 120"
        className="w-full h-full"
        role="img"
        aria-label={`${model} technical hardware schematic`}
      >
        <defs>
          <pattern id={`grid-${model}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="280" height="120" fill={`url(#grid-${model})`} />

        {type === 'flame' && (
          <g>
            <rect x="96" y="76" width="88" height="28" rx="2" fill="#1a1b20" stroke="#525462" strokeWidth="1.2" />
            <rect x="116" y="54" width="16" height="22" fill="#292a2e" stroke="#9496a1" strokeWidth="1" />
            <rect x="148" y="54" width="16" height="22" fill="#292a2e" stroke="#9496a1" strokeWidth="1" />
            <path d="M124 52 C118 34, 122 20, 124 12 C128 24, 132 36, 124 52 Z" fill="#ff6b35" opacity="0.85" />
            <path d="M156 52 C150 30, 155 18, 156 8 C161 20, 164 34, 156 52 Z" fill="#e50914" opacity="0.9" />
            <line x1="80" y1="104" x2="200" y2="104" stroke="#e50914" strokeWidth="1" strokeDasharray="3 3" />
          </g>
        )}

        {type === 'laser' && (
          <g>
            <rect x="44" y="42" width="76" height="36" rx="2" fill="#1a1b20" stroke="#9496a1" strokeWidth="1.2" />
            <rect x="120" y="51" width="10" height="18" fill="#292a2e" stroke="#e50914" strokeWidth="1" />
            <line x1="130" y1="60" x2="255" y2="20" stroke="#e50914" strokeWidth="2" opacity="0.9" />
            <line x1="130" y1="60" x2="260" y2="46" stroke="#ff6b35" strokeWidth="1.4" opacity="0.8" />
            <line x1="130" y1="60" x2="258" y2="74" stroke="#ffb4aa" strokeWidth="1.4" opacity="0.85" />
            <line x1="130" y1="60" x2="252" y2="100" stroke="#e50914" strokeWidth="2" opacity="0.9" />
            <circle cx="130" cy="60" r="3" fill="#ffffff" />
          </g>
        )}

        {type === 'cryo' && (
          <g>
            <rect x="118" y="72" width="44" height="30" rx="2" fill="#1a1b20" stroke="#9496a1" strokeWidth="1.2" />
            <rect x="132" y="54" width="16" height="18" fill="#292a2e" stroke="#e3e2e8" strokeWidth="1" />
            <path d="M140 52 L114 14 L166 14 Z" fill="rgba(227, 226, 232, 0.16)" stroke="rgba(227, 226, 232, 0.45)" strokeWidth="1" strokeDasharray="3 2" />
            <line x1="140" y1="52" x2="140" y2="12" stroke="#ffffff" strokeWidth="1.5" opacity="0.7" />
          </g>
        )}

        {type === 'spark' && (
          <g>
            <rect x="98" y="80" width="84" height="22" rx="2" fill="#1a1b20" stroke="#9496a1" strokeWidth="1.2" />
            <circle cx="140" cy="80" r="5" fill="#ff6b35" />
            {[
              [140, 74, 122, 24],
              [140, 74, 134, 16],
              [140, 74, 146, 18],
              [140, 74, 158, 26],
              [140, 74, 114, 38],
              [140, 74, 166, 36],
            ].map(([x1, y1, x2, y2], idx) => (
              <line
                key={idx}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={idx % 2 === 0 ? '#ffb59d' : '#ff6b35'}
                strokeWidth="1.4"
                strokeDasharray="2 3"
              />
            ))}
          </g>
        )}

        {type === 'haze' && (
          <g>
            <rect x="64" y="38" width="96" height="54" rx="2" fill="#1a1b20" stroke="#9496a1" strokeWidth="1.2" />
            <circle cx="94" cy="65" r="14" fill="none" stroke="#525462" strokeWidth="1.2" />
            <circle cx="94" cy="65" r="5" fill="#e50914" />
            <rect x="160" y="54" width="16" height="22" fill="#292a2e" stroke="#9496a1" strokeWidth="1" />
            <path d="M178 58 Q210 46 244 54" fill="none" stroke="rgba(227,226,232,0.5)" strokeWidth="2" />
            <path d="M178 66 Q216 64 252 70" fill="none" stroke="rgba(227,226,232,0.35)" strokeWidth="2" />
            <path d="M178 74 Q208 84 240 82" fill="none" stroke="rgba(227,226,232,0.25)" strokeWidth="2" />
          </g>
        )}

        {type === 'controller' && (
          <g>
            <rect x="46" y="32" width="188" height="56" rx="2" fill="#1a1b20" stroke="#9496a1" strokeWidth="1.2" />
            <rect x="58" y="44" width="70" height="32" fill="#0d0e12" stroke="#525462" strokeWidth="1" />
            <polyline
              points="64,66 76,66 82,50 90,70 98,56 108,66 122,66"
              fill="none"
              stroke="#e50914"
              strokeWidth="1.6"
            />
            {[0, 1, 2, 3].map((idx) => (
              <g key={idx}>
                <rect x={144 + idx * 20} y="46" width="12" height="28" fill="#292a2e" stroke="#525462" strokeWidth="1" />
                <rect x={144 + idx * 20} y={52 + (idx % 2) * 8} width="12" height="4" fill="#ffb4aa" />
              </g>
            ))}
          </g>
        )}
      </svg>
      <span className="absolute bottom-2 right-2.5 text-[11px] font-mono tracking-[0.08em] text-[#9496a1]">
        {model}
      </span>
    </div>
  );
};
