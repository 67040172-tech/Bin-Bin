import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Home,
  RotateCcw,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import type { AnswerRecord, BinId, WasteItem } from '../types/game';
import { BINS, BIN_ORDER } from '../data/wasteData';
import { WasteIllustration } from './WasteIllustration';
import { BinIcon } from './BinIcon';

interface GameScreenProps {
  currentItem: WasteItem;
  itemNumber: number;
  score: number;
  streak: number;
  timeLeft: number;
  totalTime: number;
  muted: boolean;
  lastFeedback: AnswerRecord | null;
  onSelectBin: (binId: BinId) => void;
  onNextImmediately: () => void;
  onRestart: () => void;
  onHome: () => void;
  onToggleMute: () => void;
}

export function GameScreen({
  currentItem,
  itemNumber,
  score,
  streak,
  timeLeft,
  totalTime,
  muted,
  lastFeedback,
  onSelectBin,
  onNextImmediately,
  onRestart,
  onHome,
  onToggleMute,
}: GameScreenProps) {
  const progressRatio = Math.max(0, Math.min(1, timeLeft / totalTime));
  const isLowTime = timeLeft <= 10;

  return (
    <div className="flex min-h-dvh flex-col bg-[#F4F7F4]">
      {/* Compact Sticky HUD */}
      <header className="sticky top-0 z-20 border-b border-[#DCE5DC] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 px-3 sm:px-6">
          {/* Left: Home & Restart */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={onHome}
              aria-label="กลับหน้าหลัก"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#35523D] transition-colors hover:bg-[#EAF1EB] cursor-pointer"
            >
              <Home className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onRestart}
              aria-label="เริ่มเกมใหม่"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#35523D] transition-colors hover:bg-[#EAF1EB] cursor-pointer"
            >
              <RotateCcw className="h-4.5 w-4.5" aria-hidden="true" />
            </button>
          </div>

          {/* Center: Timer & Score (clean unboxed tabular numerals) */}
          <div className="flex items-center gap-4 text-sm sm:gap-7 sm:text-base">
            <div
              className={`flex items-center gap-1.5 font-display font-bold tabular-nums ${
                isLowTime ? 'text-red-600' : 'text-[#142419]'
              }`}
              aria-live="polite"
            >
              <Clock className="h-4.5 w-4.5" aria-hidden="true" />
              <span>{timeLeft} วิ</span>
            </div>

            <span className="h-4 w-px bg-[#DCE5DC]" aria-hidden="true" />

            <div className="font-display font-bold text-[#142419] tabular-nums whitespace-nowrap">
              {score} <span className="text-xs font-medium text-[#586A5D] sm:text-sm">คะแนน</span>
            </div>

            {streak >= 2 && (
              <>
                <span className="hidden h-4 w-px bg-[#DCE5DC] sm:inline-block" aria-hidden="true" />
                <div className="hidden text-sm font-semibold text-[#15803D] tabular-nums whitespace-nowrap sm:block">
                  ต่อเนื่อง {streak}
                </div>
              </>
            )}
          </div>

          {/* Right: Mute */}
          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'เปิดเสียงประกอบ' : 'ปิดเสียงประกอบ'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-[#35523D] transition-colors hover:bg-[#EAF1EB] cursor-pointer"
          >
            {muted ? (
              <VolumeX className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Volume2 className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Smooth countdown progress bar (compositor-only scaleX) */}
        <div className="h-1.5 w-full bg-[#E6EFE7] overflow-hidden">
          <div
            className={`h-full w-full origin-left transition-transform duration-300 ease-linear ${
              isLowTime ? 'bg-red-500' : 'bg-[#16A34A]'
            }`}
            style={{ transform: `scaleX(${progressRatio})` }}
          />
        </div>
      </header>

      {/* Main Play Area */}
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-between gap-4 px-3 py-4 sm:gap-6 sm:px-6 sm:py-6">
        {/* Center Waste Item Stage */}
        <section className="flex flex-1 flex-col items-center justify-center">
          <div className="mb-2 flex items-center gap-2 text-xs font-medium text-[#586A5D] sm:text-sm">
            <span className="tabular-nums">ชิ้นที่ {itemNumber}</span>
            <span aria-hidden="true">·</span>
            <span>ชิ้นนี้ควรทิ้งถังสีไหน?</span>
            {streak >= 2 && (
              <>
                <span className="sm:hidden" aria-hidden="true">·</span>
                <span className="font-semibold text-[#15803D] tabular-nums sm:hidden">
                  ต่อเนื่อง {streak}
                </span>
              </>
            )}
          </div>

          <div
            key={`${currentItem.id}-${itemNumber}`}
            className={`relative flex w-full max-w-lg flex-col items-center rounded-2xl border bg-white p-5 shadow-sm transition-colors sm:p-7 ${
              lastFeedback
                ? lastFeedback.isCorrect
                  ? 'border-green-500 animate-pop-feedback'
                  : 'border-red-500 animate-shake-wrong'
                : 'border-[#DCE5DC] animate-card-enter'
            }`}
          >
            {/* Illustration container */}
            <div className="flex h-44 w-44 items-center justify-center rounded-xl bg-white sm:h-56 sm:w-56">
              <WasteIllustration item={currentItem} />
            </div>

            <h2 className="mt-3 text-center font-display text-2xl font-bold text-[#142419] text-balance sm:text-3xl">
              {currentItem.name}
            </h2>

            {/* Instant feedback panel */}
            <div className="mt-3 min-h-[76px] w-full">
              {lastFeedback ? (
                <div
                  className={`flex w-full flex-col gap-2 rounded-xl p-3.5 text-sm ${
                    lastFeedback.isCorrect
                      ? 'bg-green-50 text-green-950'
                      : 'bg-red-50 text-red-950'
                  }`}
                  role="status"
                  aria-live="assertive"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-display text-base font-bold">
                      {lastFeedback.isCorrect ? (
                        <>
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-green-600" aria-hidden="true" />
                          <span>ถูกต้อง! +10 คะแนน</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-5 w-5 shrink-0 text-red-600" aria-hidden="true" />
                          <span>
                            ต้องทิ้ง{BINS[lastFeedback.item.correctBin].colorName} (
                            {BINS[lastFeedback.item.correctBin].shortLabel})
                          </span>
                        </>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={onNextImmediately}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-white px-3 text-xs font-semibold text-[#142419] shadow-xs transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>ถัดไป</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  <p className="text-xs leading-relaxed opacity-90 sm:text-sm">
                    {lastFeedback.item.tip}
                  </p>
                </div>
              ) : (
                <div className="flex h-full min-h-[76px] items-center justify-center text-center text-sm text-[#647468]">
                  แตะหรือกดเลือกถังขยะด้านล่างให้ตรงกับประเภท
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Bottom Thumb-Zone: 4 Official Thai Waste Bins */}
        <section aria-label="เลือกถังขยะ" className="pb-2 sm:pb-0">
          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {BIN_ORDER.map((binId) => {
              const bin = BINS[binId];
              const isChosen = lastFeedback?.chosenBin === binId;
              const isCorrectBin = lastFeedback?.item.correctBin === binId;
              const dimmed = Boolean(lastFeedback && !isChosen && !isCorrectBin);

              let stateClasses =
                'border-[#DCE5DC] bg-white hover:-translate-y-0.5 hover:shadow-md active:scale-[0.97]';
              if (lastFeedback) {
                if (isCorrectBin) {
                  stateClasses = 'border-green-600 bg-green-50 ring-2 ring-green-500/40';
                } else if (isChosen && !lastFeedback.isCorrect) {
                  stateClasses = 'border-red-500 bg-red-50 ring-2 ring-red-400/40';
                } else {
                  stateClasses = 'border-[#DCE5DC] bg-white opacity-45';
                }
              }

              return (
                <button
                  key={binId}
                  type="button"
                  disabled={Boolean(lastFeedback)}
                  onClick={() => onSelectBin(binId)}
                  className={`relative flex min-h-[124px] flex-col items-center justify-center rounded-2xl border-2 p-3 text-center transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 sm:min-h-[148px] sm:p-4 ${stateClasses} ${
                    lastFeedback ? 'cursor-default' : 'cursor-pointer'
                  } ${dimmed ? '' : ''}`}
                >
                  {/* Keyboard shortcut hint (desktop only) */}
                  <span
                    aria-hidden="true"
                    className="hidden sm:inline-flex absolute right-2.5 top-2.5 h-6 w-6 items-center justify-center rounded-md bg-[#F1F5F2] text-xs font-semibold text-[#586A5D]"
                  >
                    {bin.shortcut}
                  </span>

                  {/* Status marker when revealed */}
                  {lastFeedback && isCorrectBin && (
                    <span className="absolute left-2.5 top-2.5 text-green-600">
                      <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    </span>
                  )}
                  {lastFeedback && isChosen && !lastFeedback.isCorrect && (
                    <span className="absolute left-2.5 top-2.5 text-red-600">
                      <XCircle className="h-5 w-5" aria-hidden="true" />
                    </span>
                  )}

                  <BinIcon binId={binId} className="h-14 w-12 sm:h-16 sm:w-14" />

                  <span
                    className="mt-2 font-display text-sm font-bold sm:text-base"
                    style={{ color: bin.darkHex }}
                  >
                    {bin.colorName}
                  </span>
                  <span className="text-xs font-medium text-[#3B4C40] sm:text-sm">
                    {bin.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
