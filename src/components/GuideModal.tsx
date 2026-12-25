import { X } from 'lucide-react';
import { BINS, BIN_ORDER, WASTE_ITEMS } from '../data/wasteData';
import { BinIcon } from './BinIcon';

interface GuideModalProps {
  open: boolean;
  onClose: () => void;
}

export function GuideModal({ open, onClose }: GuideModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#DCE5DC] px-5 py-4 sm:px-6">
          <div>
            <h2
              id="guide-modal-title"
              className="font-display text-xl font-bold text-[#142419]"
            >
              คู่มือแยกขยะ 4 สี
            </h2>
            <p className="text-xs text-[#586A5D] sm:text-sm">
              มาตรฐานถังขยะในโรงเรียนและชุมชนประเทศไทย
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดคู่มือ"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#4B5D50] transition-colors hover:bg-[#F1F5F2] cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-5 sm:px-6">
          <div className="space-y-4">
            {BIN_ORDER.map((binId) => {
              const bin = BINS[binId];
              const items = WASTE_ITEMS.filter((w) => w.correctBin === binId);
              return (
                <div
                  key={binId}
                  className="flex flex-col gap-3 rounded-xl border border-[#DCE5DC] p-4 sm:flex-row sm:items-start sm:gap-4"
                >
                  <BinIcon binId={binId} className="h-14 w-12 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <h3
                        className="font-display text-lg font-bold"
                        style={{ color: bin.darkHex }}
                      >
                        {bin.colorName}
                      </h3>
                      <span className="text-sm font-medium text-[#2B3D30]">
                        {bin.label}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-[#4B5D50]">{bin.description}</p>
                    <p className="mt-2 text-xs leading-relaxed text-[#586A5D]">
                      ตัวอย่างในเกม:{' '}
                      {items.map((item) => item.name).join(' · ')}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="border-t border-[#DCE5DC] px-5 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[46px] rounded-xl bg-[#16A34A] px-6 font-display text-sm font-bold text-white transition-colors hover:bg-[#15803D] cursor-pointer"
          >
            เข้าใจแล้ว กลับไปเล่นเกม
          </button>
        </div>
      </div>
    </div>
  );
}
