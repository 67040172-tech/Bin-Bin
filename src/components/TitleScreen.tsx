import { useState } from 'react';
import { BookOpen, Play, Trophy, Volume2, VolumeX } from 'lucide-react';
import type { TimeOption } from '../types/game';
import { BINS, BIN_ORDER, HERO_IMAGE_SRC, TIME_OPTIONS } from '../data/wasteData';
import { BinIcon } from './BinIcon';

interface TitleScreenProps {
  selectedTime: TimeOption;
  onSelectTime: (time: TimeOption) => void;
  bestScore: number;
  muted: boolean;
  onToggleMute: () => void;
  onStart: () => void;
  onOpenGuide: () => void;
}

export function TitleScreen({
  selectedTime,
  onSelectTime,
  bestScore,
  muted,
  onToggleMute,
  onStart,
  onOpenGuide,
}: TitleScreenProps) {
  const [heroImgError, setHeroImgError] = useState(false);

  return (
    <div className="min-h-dvh flex flex-col">
      {/* Compact single-row top bar */}
      <header className="w-full border-b border-[#DCE5DC] bg-white/85 backdrop-blur-md sticky top-0 z-20">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <span className="font-display text-lg font-bold tracking-tight text-[#142419] whitespace-nowrap shrink-0">
            แยกขยะให้ถูกถัง
          </span>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenGuide}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 text-sm font-medium text-[#35523D] transition-colors hover:bg-[#EAF1EB] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>คู่มือ 4 ถัง</span>
            </button>
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={muted ? 'เปิดเสียงประกอบ' : 'ปิดเสียงประกอบ'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#35523D] transition-colors hover:bg-[#EAF1EB] cursor-pointer"
            >
              {muted ? (
                <VolumeX className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Volume2 className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-6 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        {/* Hero Split */}
        <section className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Left: Title + Controls */}
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="text-sm font-medium text-[#2F6F44]">
              เกมฝึกแยกขยะ 4 สีมาตรฐานประเทศไทย
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold leading-tight tracking-tight text-[#142419] text-balance sm:text-5xl">
              แยกขยะให้ถูกถัง ก่อนเวลาหมด
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#4B5D50]">
              ดูภาพขยะที่สุ่มขึ้นมา แล้วเลือกทิ้งลงถังสีที่ถูกต้องให้ได้มากที่สุด
              ตอบถูกได้ +10 คะแนน พร้อมคำอธิบายสั้นๆ ให้จำได้แม่นยำ
            </p>

            {/* Time Mode Selector */}
            <div className="mt-7">
              <div className="mb-2 text-sm font-medium text-[#2B3D30]">
                เลือกระยะเวลาเล่น
              </div>
              <div
                className="grid grid-cols-3 gap-1.5 rounded-xl bg-[#E6EFE7] p-1.5"
                role="radiogroup"
                aria-label="เลือกระยะเวลาเล่น"
              >
                {TIME_OPTIONS.map((opt) => {
                  const active = opt.value === selectedTime;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => onSelectTime(opt.value)}
                      className={`min-h-[44px] rounded-lg px-2 py-2 text-center transition-all duration-150 whitespace-nowrap cursor-pointer ${
                        active
                          ? 'bg-white text-[#142419] font-semibold shadow-sm'
                          : 'text-[#4B5D50] hover:text-[#142419] font-medium'
                      }`}
                    >
                      <span className="block text-sm tabular-nums">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary CTA + Best Score */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStart}
                className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2.5 rounded-xl bg-[#16A34A] px-8 py-3 font-display text-lg font-bold text-white shadow-sm transition-all duration-150 hover:bg-[#15803D] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A] sm:flex-none whitespace-nowrap cursor-pointer"
              >
                <Play className="h-5 w-5 fill-current" aria-hidden="true" />
                <span>เริ่มเกม</span>
              </button>

              <div className="flex items-center gap-2 text-sm text-[#4B5D50]">
                <Trophy className="h-4 w-4 text-[#CA8A04]" aria-hidden="true" />
                <span>
                  สถิติสูงสุด ({selectedTime} วิ):{' '}
                  <strong className="font-semibold text-[#142419] tabular-nums">
                    {bestScore}
                  </strong>{' '}
                  คะแนน
                </span>
              </div>
            </div>

            <p className="mt-4 text-xs text-[#647468]">
              ไม่ต้องสมัครสมาชิก · เล่นได้ทันทีในเบราว์เซอร์ · รองรับปุ่มลัด 1–4 บนคอมพิวเตอร์
            </p>
          </div>

          {/* Right: Hero Illustration */}
          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[220px] overflow-hidden rounded-2xl border border-[#DCE5DC] bg-white shadow-sm sm:min-h-[300px] lg:min-h-[380px]">
              {!heroImgError ? (
                <img
                  src={HERO_IMAGE_SRC}
                  alt="ภาพประกอบถังขยะ 4 สีมาตรฐานประเทศไทย ได้แก่ ถังสีเหลือง รีไซเคิล ถังสีเขียว ขยะเปียก ถังสีน้ำเงิน ขยะทั่วไป และถังสีแดง ขยะอันตราย"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center gap-4 bg-gradient-to-br from-[#ECFDF5] via-[#F8FAF8] to-[#FEF9C3] p-8">
                  {BIN_ORDER.map((id) => (
                    <BinIcon key={id} binId={id} className="h-24 w-20" />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Full-width 4-column bin quick guide */}
        <section className="mt-8 border-t border-[#DCE5DC] pt-7 sm:mt-10 sm:pt-8">
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <h2 className="font-display text-lg font-bold text-[#142419]">
              จำง่ายๆ ถังขยะ 4 สี
            </h2>
            <button
              type="button"
              onClick={onOpenGuide}
              className="text-sm font-medium text-[#15803D] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              ดูตัวอย่างทั้งหมด
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
            {BIN_ORDER.map((binId) => {
              const bin = BINS[binId];
              return (
                <div
                  key={binId}
                  className="flex items-start gap-3.5 rounded-xl border border-[#DCE5DC] bg-white p-4"
                >
                  <BinIcon binId={binId} className="h-14 w-12 shrink-0" />
                  <div className="min-w-0">
                    <div className="font-display text-base font-bold text-[#142419]">
                      {bin.colorName}
                    </div>
                    <div className="text-sm font-medium text-[#2F4435]">
                      {bin.label}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#586A5D]">
                      {bin.examples}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
