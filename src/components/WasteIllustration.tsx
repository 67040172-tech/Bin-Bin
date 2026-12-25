import { useState } from 'react';
import type { WasteItem } from '../types/game';
import { Package } from 'lucide-react';

interface WasteIllustrationProps {
  item: WasteItem;
  className?: string;
}

const STROKE = '#1E293B';

function VectorArtwork({ type }: { type: WasteItem['illustrationKey'] }) {
  switch (type) {
    case 'glass_bottle':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <ellipse cx="90" cy="154" rx="44" ry="10" fill="#E2E8F0" />
          <path d="M78 30h24v28l22 26v58a12 12 0 0 1-12 12H68a12 12 0 0 1-12-12V84l22-26V30z" fill="#A7F3D0" stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
          <rect x="73" y="22" width="34" height="12" rx="4" fill="#059669" stroke={STROKE} strokeWidth="5" />
          <path d="M68 92h44v42a4 4 0 0 1-4 4H72a4 4 0 0 1-4-4V92z" fill="#FFFFFF" opacity="0.55" />
          <path d="M70 86v42" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" opacity="0.85" />
          <path d="M84 42v14" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
        </svg>
      );
    case 'milk_carton':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <ellipse cx="90" cy="154" rx="48" ry="10" fill="#E2E8F0" />
          <path d="M52 68l38-30 38 30v76a8 8 0 0 1-8 8H60a8 8 0 0 1-8-8V68z" fill="#FFFFFF" stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
          <path d="M52 68h76v18H52z" fill="#38BDF8" stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
          <path d="M90 38l38 30H90V38z" fill="#E0F2FE" stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
          <path d="M52 108h76v26H52z" fill="#0EA5E9" opacity="0.2" />
          <circle cx="90" cy="118" r="14" fill="#38BDF8" stroke={STROKE} strokeWidth="4" />
          <path d="M86 118c0-6 8-6 8 0s-4 8-4 8-4-2-4-8z" fill="#FFFFFF" />
          <path d="M114 54l16-14" stroke="#F59E0B" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );
    case 'fish_bone':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <ellipse cx="90" cy="144" rx="58" ry="10" fill="#E2E8F0" />
          <g transform="rotate(-10 90 90)">
            <path d="M36 90h98" stroke={STROKE} strokeWidth="7" strokeLinecap="round" />
            <path d="M40 90c6-24 24-30 36-30-6 18-6 42 0 60-12 0-30-6-36-30z" fill="#94A3B8" stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
            <circle cx="54" cy="82" r="5" fill="#FFFFFF" stroke={STROKE} strokeWidth="3.5" />
            <path d="M88 62v56M104 66v48M120 72v36" stroke={STROKE} strokeWidth="6" strokeLinecap="round" />
            <path d="M132 90l22-22-4 22 4 22-22-22z" fill="#94A3B8" stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
          </g>
        </svg>
      );
    case 'dry_leaves':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <ellipse cx="90" cy="150" rx="52" ry="10" fill="#E2E8F0" />
          <path d="M42 126C42 74 86 44 134 42c-2 48-34 90-92 84z" fill="#D97706" stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
          <path d="M42 126c30-30 58-54 90-82" stroke={STROKE} strokeWidth="4.5" strokeLinecap="round" />
          <path d="M74 100l26 4M92 82l24 2M66 108l-4-24" stroke={STROKE} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M108 134c0-26 24-44 48-44-2 26-20 48-48 44z" fill="#65A30D" stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
          <path d="M108 134l44-40" stroke={STROKE} strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'coffee_grounds':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <ellipse cx="90" cy="148" rx="54" ry="10" fill="#E2E8F0" />
          <path d="M36 138c6-40 30-66 54-66s48 26 54 66H36z" fill="#78350F" stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
          <circle cx="72" cy="112" r="4" fill="#451A03" />
          <circle cx="102" cy="106" r="5" fill="#451A03" />
          <circle cx="88" cy="126" r="4" fill="#451A03" />
          <circle cx="116" cy="124" r="4" fill="#451A03" />
          <circle cx="60" cy="126" r="3.5" fill="#451A03" />
          <path d="M88 72c0-18-8-26-2-36M106 66c0-14 8-20 4-30" stroke="#94A3B8" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <rect x="114" y="64" width="28" height="34" rx="4" transform="rotate(14 128 81)" fill="#FEF3C7" stroke={STROKE} strokeWidth="4.5" />
          <path d="M128 65v-18l16-6" stroke={STROKE} strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'egg_shell':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <ellipse cx="90" cy="148" rx="54" ry="10" fill="#E2E8F0" />
          <path d="M38 112l14-14 14 14 14-14 14 14c0 22-14 34-28 34s-28-12-28-34z" fill="#FEF3C7" stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
          <path d="M92 92c0-26 16-44 30-44s30 18 30 44l-14-12-14 12-14-12-18 12z" fill="#FDE68A" stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
          <path d="M46 116c2 12 10 20 18 22" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
        </svg>
      );
    case 'snack_bag':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <ellipse cx="90" cy="154" rx="44" ry="10" fill="#E2E8F0" />
          <g transform="rotate(-6 90 90)">
            <path d="M52 34l9 6 10-6 10 6 9-6 10 6 10-6 10 6 8-6 4 106-8 6-10-6-10 6-10-6-9 6-10-6-10 6-9-6-4-106z" fill="#F97316" stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
            <rect x="52" y="54" width="76" height="68" fill="#FDE047" stroke={STROKE} strokeWidth="4" />
            <circle cx="90" cy="88" r="20" fill="#EF4444" stroke={STROKE} strokeWidth="4" />
            <path d="M78 88c6-10 18-10 24 0-6 10-18 10-24 0z" fill="#FDE047" />
            <path d="M62 46h56" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.7" />
          </g>
        </svg>
      );
    case 'foam_box':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <ellipse cx="90" cy="148" rx="56" ry="10" fill="#E2E8F0" />
          <path d="M36 92l26-44h70l-16 44H36z" fill="#FFFFFF" stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
          <path d="M36 92h98l-10 44H46L36 92z" fill="#F1F5F9" stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
          <path d="M64 102c12 10 38 12 46 2-4 14-36 16-46-2z" fill="#FDBA74" opacity="0.9" />
          <circle cx="92" cy="72" r="7" fill="#FB923C" opacity="0.7" />
          <circle cx="72" cy="78" r="5" fill="#F97316" opacity="0.6" />
        </svg>
      );
    case 'plastic_cup_dirty':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <ellipse cx="90" cy="152" rx="46" ry="10" fill="#E2E8F0" />
          <path d="M60 40c0-10 14-14 14 4v18h32V44c0-18 14-14 14-4v36l16 58a14 14 0 0 1-14 14H58a14 14 0 0 1-14-14l16-58V40z" fill="#E0F2FE" stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
          <path d="M52 108c18 10 56-6 78 6l4 20a14 14 0 0 1-14 14H58a14 14 0 0 1-14-14l8-26z" fill="#F59E0B" opacity="0.85" stroke={STROKE} strokeWidth="4" />
          <circle cx="76" cy="126" r="5" fill="#B45309" />
          <circle cx="102" cy="132" r="4" fill="#DC2626" />
          <path d="M66 84l14 4" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity="0.85" />
        </svg>
      );
    case 'used_tissue':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <ellipse cx="90" cy="148" rx="48" ry="10" fill="#E2E8F0" />
          <path d="M52 124c-12-8-14-26-2-36-2-18 14-32 30-26 14-16 38-10 42 8 18 2 24 22 14 36 8 14-2 30-20 28-14 10-34 8-44 0-8 2-16-2-20-10z" fill="#FFFFFF" stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
          <path d="M66 88c14 6 18 20 8 30M108 82c-8 10-6 22 4 28M80 108c12-4 22 2 26 8" stroke="#CBD5E1" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <circle cx="94" cy="96" r="7" fill="#E2E8F0" />
        </svg>
      );
    case 'plastic_cutlery':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <ellipse cx="90" cy="150" rx="50" ry="10" fill="#E2E8F0" />
          <g transform="rotate(-18 90 90)">
            <rect x="64" y="84" width="12" height="62" rx="6" fill="#FFFFFF" stroke={STROKE} strokeWidth="5" />
            <ellipse cx="70" cy="60" rx="18" ry="26" fill="#FFFFFF" stroke={STROKE} strokeWidth="5" />
            <path d="M64 46c-4 8-4 18 0 26" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
          </g>
          <g transform="rotate(18 90 90)">
            <rect x="104" y="84" width="12" height="62" rx="6" fill="#F1F5F9" stroke={STROKE} strokeWidth="5" />
            <path d="M96 40v34a14 14 0 0 0 28 0V40" fill="#F1F5F9" stroke={STROKE} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M105 40v22M115 40v22" stroke={STROKE} strokeWidth="4.5" strokeLinecap="round" />
          </g>
        </svg>
      );
    case 'aa_battery':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <ellipse cx="90" cy="148" rx="54" ry="10" fill="#E2E8F0" />
          <g transform="rotate(-12 80 88)">
            <rect x="34" y="68" width="96" height="44" rx="8" fill="#1E293B" stroke={STROKE} strokeWidth="5" />
            <rect x="34" y="68" width="32" height="44" rx="6" fill="#F59E0B" stroke={STROKE} strokeWidth="5" />
            <rect x="130" y="80" width="10" height="20" rx="3" fill="#CBD5E1" stroke={STROKE} strokeWidth="5" />
            <path d="M50 82v16M42 90h16" stroke="#1E293B" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M92 80l-10 14h10l-4 10 14-16H92l4-8z" fill="#FACC15" />
          </g>
          <path d="M132 108l16 28h-32l16-28z" fill="#EF4444" stroke={STROKE} strokeWidth="4" strokeLinejoin="round" />
          <path d="M132 119v8M132 132v1" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'spray_can':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <ellipse cx="90" cy="154" rx="44" ry="10" fill="#E2E8F0" />
          <rect x="60" y="62" width="60" height="86" rx="10" fill="#DC2626" stroke={STROKE} strokeWidth="5" />
          <path d="M60 66c0-14 60-14 60 0" fill="#E2E8F0" stroke={STROKE} strokeWidth="5" />
          <rect x="78" y="34" width="24" height="22" rx="4" fill="#FFFFFF" stroke={STROKE} strokeWidth="5" />
          <circle cx="94" cy="44" r="4" fill="#DC2626" />
          <path d="M112 38l16-8M114 44h18M112 50l16 8" stroke="#F87171" strokeWidth="4" strokeLinecap="round" />
          <path d="M90 82l20 34H70l20-34z" fill="#FEF08A" stroke={STROKE} strokeWidth="4" strokeLinejoin="round" />
          <path d="M90 95v10M90 110v1" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    case 'light_bulb':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <ellipse cx="90" cy="154" rx="38" ry="9" fill="#E2E8F0" />
          <g transform="rotate(8 90 90)">
            <path d="M68 124h44v14a8 8 0 0 1-8 8H76a8 8 0 0 1-8-8v-14z" fill="#94A3B8" stroke={STROKE} strokeWidth="5" />
            <path d="M68 134h44" stroke={STROKE} strokeWidth="4" />
            <path d="M72 124V58c0-20 36-20 36 0v66" fill="none" stroke="#E0F2FE" strokeWidth="18" strokeLinecap="round" />
            <path d="M72 124V58c0-20 36-20 36 0v66" fill="none" stroke={STROKE} strokeWidth="5" strokeLinecap="round" />
            <path d="M90 124V70" stroke="#FDE047" strokeWidth="10" strokeLinecap="round" />
            <path d="M90 124V70" stroke={STROKE} strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="90" cy="40" r="10" fill="#FEF08A" opacity="0.9" />
            <path d="M124 38l12-8M128 52h12M54 40l-12-8" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          </g>
        </svg>
      );
    case 'medicine_bottle':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <ellipse cx="90" cy="152" rx="46" ry="10" fill="#E2E8F0" />
          <rect x="64" y="34" width="52" height="18" rx="4" fill="#FFFFFF" stroke={STROKE} strokeWidth="5" />
          <rect x="56" y="52" width="68" height="94" rx="14" fill="#F97316" stroke={STROKE} strokeWidth="5" />
          <rect x="62" y="76" width="56" height="46" rx="4" fill="#FFFFFF" stroke={STROKE} strokeWidth="4" />
          <path d="M90 86v26M77 99h26" stroke="#DC2626" strokeWidth="7" strokeLinecap="round" />
          <circle cx="136" cy="136" r="12" fill="#EF4444" stroke={STROKE} strokeWidth="4" />
          <path d="M128 136h16" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
    case 'cleaning_bottle':
      return (
        <svg viewBox="0 0 180 180" className="h-full w-full" aria-hidden="true">
          <ellipse cx="90" cy="154" rx="46" ry="10" fill="#E2E8F0" />
          <path d="M84 28h24l-4 22H88l-4-22z" fill="#DC2626" stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
          <path d="M68 50h46c14 0 22 14 22 30v54a12 12 0 0 1-12 12H58a12 12 0 0 1-12-12V90c0-22 8-40 22-40z" fill="#7C3AED" stroke={STROKE} strokeWidth="5" strokeLinejoin="round" />
          <path d="M108 66c10 0 14 10 14 24v10h-16V66z" fill="#F4F7F4" stroke={STROKE} strokeWidth="4.5" />
          <path d="M78 88l18 32H60l18-32z" fill="#FEF08A" stroke={STROKE} strokeWidth="4" strokeLinejoin="round" />
          <path d="M78 100v10M78 114v1" stroke="#1E293B" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <div className="flex h-full w-full items-center justify-center text-slate-400">
          <Package className="h-16 w-16" />
        </div>
      );
  }
}

export function WasteIllustration({ item, className = '' }: WasteIllustrationProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (item.imageSrc && !imgFailed) {
    return (
      <img
        src={item.imageSrc}
        alt={item.name}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`h-full w-full object-contain select-none ${className}`}
        draggable={false}
      />
    );
  }

  return (
    <div className={`h-full w-full select-none ${className}`}>
      <VectorArtwork type={item.illustrationKey} />
    </div>
  );
}
