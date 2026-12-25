import type { BinId } from '../types/game';
import { BINS } from '../data/wasteData';

interface BinIconProps {
  binId: BinId;
  className?: string;
}

export function BinIcon({ binId, className = 'w-14 h-16' }: BinIconProps) {
  const bin = BINS[binId];

  return (
    <svg viewBox="0 0 80 96" className={className} aria-hidden="true">
      {/* Wheels */}
      <circle cx="22" cy="86" r="7" fill="#1E293B" />
      <circle cx="22" cy="86" r="3" fill="#94A3B8" />
      <circle cx="58" cy="86" r="7" fill="#1E293B" />
      <circle cx="58" cy="86" r="3" fill="#94A3B8" />

      {/* Body */}
      <path
        d="M15 30h50l-5 52a6 6 0 0 1-6 5H26a6 6 0 0 1-6-5l-5-52z"
        fill={bin.bodyColor}
        stroke="#1E293B"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Highlight strip */}
      <path d="M22 36l4 42" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.35" />

      {/* Lid */}
      <path
        d="M11 23a5 5 0 0 1 5-5h48a5 5 0 0 1 5 5v7H11v-7z"
        fill={bin.lidColor}
        stroke="#1E293B"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <rect x="30" y="12" width="20" height="6" rx="3" fill={bin.lidColor} stroke="#1E293B" strokeWidth="3.5" />

      {/* Symbol inside bin */}
      {binId === 'recycle' && (
        <g transform="translate(27, 45)" fill="none" stroke={bin.accentColor} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 2l8 14h-16l8-14z" />
          <path d="M13 2l4 5M13 2l-4 5" />
          <path d="M21 16l-5 2M5 16l5-2" />
        </g>
      )}
      {binId === 'organic' && (
        <path
          d="M28 66c0-13 10-22 24-22-1 13-10 24-24 22zm0 0l19-17"
          fill="none"
          stroke={bin.accentColor}
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {binId === 'general' && (
        <g fill="none" stroke={bin.accentColor} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M30 46h20l-2 20H32l-2-20z" />
          <path d="M28 46h24" />
          <path d="M37 52v8M43 52v8" />
        </g>
      )}
      {binId === 'hazardous' && (
        <g>
          <path d="M40 43l14 23H26l14-23z" fill="#FEF08A" stroke="#1E293B" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M40 52v7M40 62v0.5" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}
