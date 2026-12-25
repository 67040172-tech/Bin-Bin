import { ArrowRight, Award, Home, RotateCcw, Trophy } from 'lucide-react';
import type { AnswerRecord, TimeOption } from '../types/game';
import { BINS } from '../data/wasteData';
import { WasteIllustration } from './WasteIllustration';

interface SummaryScreenProps {
  score: number;
  bestScore: number;
  isNewBest: boolean;
  selectedTime: TimeOption;
  history: AnswerRecord[];
  maxStreak: number;
  onPlayAgain: () => void;
  onHome: () => void;
}

function getRankMessage(score: number, accuracy: number) {
  if (accuracy >= 90 && score >= 80) {
    return {
      title: 'ยอดเยี่ยมมาก ผู้พิทักษ์สิ่งแวดล้อม',
      subtitle: 'คุณแยกขยะทั้ง 4 สีได้แม่นยำสุดๆ นำไปใช้ในชีวิตจริงได้สบายเลย',
    };
  }
  if (accuracy >= 70 && score >= 40) {
    return {
      title: 'เก่งมาก นักแยกขยะมือโปร',
      subtitle: 'เข้าใจหลักการแยกขยะเป็นอย่างดี ลองทบทวนข้อที่พลาดเพื่อทำลายสถิติดูนะ',
    };
  }
  if (score > 0) {
    return {
      title: 'เริ่มต้นได้ดีมาก',
      subtitle: 'ลองดูคำอธิบายด้านล่างแล้วกดเล่นอีกครั้ง เพื่อเพิ่มความแม่นยำกันเถอะ',
    };
  }
  return {
    title: 'หมดเวลาแล้ว ลองใหม่อีกครั้งนะ',
    subtitle: 'ไม่เป็นไร ลองกดดูคู่มือ 4 สี หรือเริ่มรอบใหม่เพื่อฝึกแยกขยะให้คล่องขึ้น',
  };
}

export function SummaryScreen({
  score,
  bestScore,
  isNewBest,
  selectedTime,
  history,
  maxStreak,
  onPlayAgain,
  onHome,
}: SummaryScreenProps) {
  const totalAnswered = history.length;
  const correctCount = history.filter((r) => r.isCorrect).length;
  const wrongRecords = history.filter((r) => !r.isCorrect);
  const accuracy = totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;

  // Deduplicate missed items so review list stays tidy
  const uniqueWrong: AnswerRecord[] = [];
  const seenIds = new Set<string>();
  for (const record of wrongRecords) {
    if (!seenIds.has(record.item.id)) {
      seenIds.add(record.item.id);
      uniqueWrong.push(record);
    }
  }

  const rank = getRankMessage(score, accuracy);

  return (
    <div className="min-h-dvh bg-[#F4F7F4] px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto w-full max-w-3xl">
        {/* Main Result Card */}
        <section className="rounded-2xl border border-[#DCE5DC] bg-white p-6 text-center shadow-sm sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FEF9C3] text-[#CA8A04]">
            {isNewBest ? (
              <Trophy className="h-9 w-9" aria-hidden="true" />
            ) : (
              <Award className="h-9 w-9" aria-hidden="true" />
            )}
          </div>

          {isNewBest && (
            <p className="mt-4 text-sm font-bold text-[#15803D]">
              ทำลายสถิติใหม่ในโหมด {selectedTime} วินาที!
            </p>
          )}

          <h1 className="mt-2 font-display text-3xl font-bold text-[#142419] text-balance sm:text-4xl">
            {rank.title}
          </h1>
          <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#4B5D50] sm:text-base">
            {rank.subtitle}
          </p>

          {/* Big Score */}
          <div className="mt-7 flex flex-col items-center">
            <span className="text-sm font-medium text-[#586A5D]">คะแนนรวมของคุณ</span>
            <div className="mt-1 font-display text-6xl font-bold leading-none text-[#16A34A] tabular-nums sm:text-7xl">
              {score}
            </div>
          </div>

          {/* Unboxed Metrics Row */}
          <div className="mt-7 grid grid-cols-2 gap-4 border-y border-[#E6EFE7] py-5 sm:grid-cols-4">
            <div>
              <div className="font-display text-2xl font-bold text-[#142419] tabular-nums">
                {correctCount}/{totalAnswered}
              </div>
              <div className="mt-0.5 text-xs text-[#586A5D]">ตอบถูก (ชิ้น)</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-[#142419] tabular-nums">
                {accuracy}%
              </div>
              <div className="mt-0.5 text-xs text-[#586A5D]">ความแม่นยำ</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-[#142419] tabular-nums">
                {maxStreak}
              </div>
              <div className="mt-0.5 text-xs text-[#586A5D]">ถูกต่อเนื่องสูงสุด</div>
            </div>
            <div>
              <div className="font-display text-2xl font-bold text-[#142419] tabular-nums">
                {bestScore}
              </div>
              <div className="mt-0.5 text-xs text-[#586A5D]">สถิติสูงสุด ({selectedTime} วิ)</div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={onPlayAgain}
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-8 py-3 font-display text-base font-bold text-white shadow-sm transition-all hover:bg-[#15803D] active:scale-[0.98] whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="h-5 w-5" aria-hidden="true" />
              <span>เล่นอีกครั้ง</span>
            </button>

            <button
              type="button"
              onClick={onHome}
              className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-[#DCE5DC] bg-white px-7 py-3 font-display text-base font-semibold text-[#2B3D30] transition-colors hover:bg-[#F4F7F4] whitespace-nowrap cursor-pointer"
            >
              <Home className="h-5 w-5" aria-hidden="true" />
              <span>กลับหน้าหลัก</span>
            </button>
          </div>
        </section>

        {/* Mistake Review Section */}
        {uniqueWrong.length > 0 && (
          <section className="mt-8">
            <h2 className="mb-3 font-display text-xl font-bold text-[#142419]">
              ทบทวนข้อที่ควรจำ ({uniqueWrong.length} รายการ)
            </h2>
            <div className="divide-y divide-[#DCE5DC] overflow-hidden rounded-2xl border border-[#DCE5DC] bg-white">
              {uniqueWrong.map((record) => {
                const chosen = BINS[record.chosenBin];
                const correct = BINS[record.item.correctBin];
                return (
                  <div
                    key={record.item.id}
                    className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:gap-5 sm:p-5"
                  >
                    <div className="h-16 w-16 shrink-0 rounded-xl bg-[#F8FAF8] p-1">
                      <WasteIllustration item={record.item} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-display text-base font-bold text-[#142419]">
                        {record.item.name}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs sm:text-sm">
                        <span className="text-[#B91C1C]">คุณเลือก: {chosen.colorName}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#94A3B8]" aria-hidden="true" />
                        <span className="font-semibold" style={{ color: correct.darkHex }}>
                          ที่ถูก: {correct.colorName} ({correct.shortLabel})
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#4B5D50] sm:text-sm">
                        {record.item.tip}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
