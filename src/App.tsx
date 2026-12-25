import { useCallback, useEffect, useRef, useState } from 'react';
import type { AnswerRecord, BinId, GameState, TimeOption, WasteItem } from './types/game';
import { BIN_ORDER, WASTE_ITEMS } from './data/wasteData';
import {
  playCorrectSound,
  playFinishSound,
  playStartSound,
  playTickSound,
  playWrongSound,
} from './utils/sound';
import { TitleScreen } from './components/TitleScreen';
import { GameScreen } from './components/GameScreen';
import { SummaryScreen } from './components/SummaryScreen';
import { GuideModal } from './components/GuideModal';

const STORAGE_BEST_KEY = 'thai_waste_sorter_best_scores_v1';
const STORAGE_MUTE_KEY = 'thai_waste_sorter_muted_v1';
const POINTS_PER_CORRECT = 10;

type BestScoreMap = Record<TimeOption, number>;

function loadBestScores(): BestScoreMap {
  try {
    const raw = window.localStorage.getItem(STORAGE_BEST_KEY);
    if (!raw) return { 30: 0, 60: 0, 90: 0 };
    const parsed = JSON.parse(raw) as Partial<BestScoreMap>;
    return {
      30: Number(parsed[30]) || 0,
      60: Number(parsed[60]) || 0,
      90: Number(parsed[90]) || 0,
    };
  } catch {
    return { 30: 0, 60: 0, 90: 0 };
  }
}

function saveBestScores(scores: BestScoreMap) {
  try {
    window.localStorage.setItem(STORAGE_BEST_KEY, JSON.stringify(scores));
  } catch {
    // Ignore storage quota errors
  }
}

function loadMuted(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_MUTE_KEY) === 'true';
  } catch {
    return false;
  }
}

function shuffleItems(items: WasteItem[], lastItemId?: string): WasteItem[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (lastItemId && arr.length > 1 && arr[0].id === lastItemId) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

export default function App() {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [selectedTime, setSelectedTime] = useState<TimeOption>(60);
  const [bestScores, setBestScores] = useState<BestScoreMap>(loadBestScores);
  const [muted, setMuted] = useState<boolean>(loadMuted);
  const [guideOpen, setGuideOpen] = useState(false);

  // Active gameplay state
  const [deck, setDeck] = useState<WasteItem[]>(() => shuffleItems(WASTE_ITEMS));
  const [deckIndex, setDeckIndex] = useState(0);
  const [itemNumber, setItemNumber] = useState(1);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [timeLeft, setTimeLeft] = useState<number>(60);
  const [history, setHistory] = useState<AnswerRecord[]>([]);
  const [lastFeedback, setLastFeedback] = useState<AnswerRecord | null>(null);
  const [isNewBest, setIsNewBest] = useState(false);

  const feedbackTimerRef = useRef<number | null>(null);
  const scoreRef = useRef(0);
  const selectedTimeRef = useRef<TimeOption>(60);
  const mutedRef = useRef(muted);
  const finishedRef = useRef(false);

  useEffect(() => {
    scoreRef.current = score;
  }, [score]);

  useEffect(() => {
    selectedTimeRef.current = selectedTime;
  }, [selectedTime]);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  const clearFeedbackTimer = useCallback(() => {
    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current);
      feedbackTimerRef.current = null;
    }
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_MUTE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const finishGame = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    clearFeedbackTimer();
    playFinishSound(mutedRef.current);

    const finalScore = scoreRef.current;
    const mode = selectedTimeRef.current;
    setBestScores((prev) => {
      if (finalScore > prev[mode]) {
        const updated = { ...prev, [mode]: finalScore };
        saveBestScores(updated);
        setIsNewBest(true);
        return updated;
      }
      setIsNewBest(false);
      return prev;
    });

    setGameState('GAME_OVER');
  }, [clearFeedbackTimer]);

  const startGame = useCallback(
    (timeToUse?: TimeOption) => {
      const duration = timeToUse ?? selectedTime;
      clearFeedbackTimer();
      finishedRef.current = false;
      const freshDeck = shuffleItems(WASTE_ITEMS);

      setSelectedTime(duration);
      setDeck(freshDeck);
      setDeckIndex(0);
      setItemNumber(1);
      setScore(0);
      scoreRef.current = 0;
      setStreak(0);
      setMaxStreak(0);
      setTimeLeft(duration);
      setHistory([]);
      setLastFeedback(null);
      setIsNewBest(false);
      setGameState('PLAYING');
      playStartSound(mutedRef.current);
    },
    [clearFeedbackTimer, selectedTime]
  );

  const goHome = useCallback(() => {
    clearFeedbackTimer();
    finishedRef.current = true;
    setLastFeedback(null);
    setGameState('TITLE_MENU');
  }, [clearFeedbackTimer]);

  const advanceItem = useCallback(() => {
    clearFeedbackTimer();
    setLastFeedback(null);
    setItemNumber((n) => n + 1);
    setDeckIndex((idx) => {
      if (idx + 1 >= deck.length) {
        const lastId = deck[idx]?.id;
        setDeck(shuffleItems(WASTE_ITEMS, lastId));
        return 0;
      }
      return idx + 1;
    });
  }, [clearFeedbackTimer, deck]);

  const currentItem = deck[deckIndex] ?? WASTE_ITEMS[0];

  const handleSelectBin = useCallback(
    (binId: BinId) => {
      if (gameState !== 'PLAYING' || lastFeedback || finishedRef.current) return;

      const isCorrect = binId === currentItem.correctBin;
      const record: AnswerRecord = {
        item: currentItem,
        chosenBin: binId,
        isCorrect,
      };

      setLastFeedback(record);
      setHistory((prev) => [...prev, record]);

      if (isCorrect) {
        setScore((s) => s + POINTS_PER_CORRECT);
        setStreak((st) => {
          const next = st + 1;
          setMaxStreak((m) => Math.max(m, next));
          return next;
        });
        playCorrectSound(mutedRef.current);
      } else {
        setStreak(0);
        playWrongSound(mutedRef.current);
      }

      // Pause briefly so player sees feedback/tip, longer on wrong answer
      const delay = isCorrect ? 700 : 1550;
      feedbackTimerRef.current = window.setTimeout(() => {
        if (!finishedRef.current) {
          advanceItem();
        }
      }, delay);
    },
    [advanceItem, currentItem, gameState, lastFeedback]
  );

  // Countdown timer loop
  useEffect(() => {
    if (gameState !== 'PLAYING') return;

    const intervalId = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(intervalId);
          window.setTimeout(() => finishGame(), 0);
          return 0;
        }
        const next = prev - 1;
        if (next <= 5) {
          playTickSound(mutedRef.current);
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [finishGame, gameState]);

  // Cleanup pending timeout on unmount
  useEffect(() => {
    return () => clearFeedbackTimer();
  }, [clearFeedbackTimer]);

  // Keyboard shortcuts: 1–4 pick bin, Enter/Space skip feedback pause
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (guideOpen && e.key === 'Escape') {
        setGuideOpen(false);
        return;
      }
      if (gameState !== 'PLAYING') return;

      if (e.key >= '1' && e.key <= '4') {
        const binId = BIN_ORDER[Number(e.key) - 1];
        if (binId) {
          e.preventDefault();
          handleSelectBin(binId);
        }
      } else if ((e.key === ' ' || e.key === 'Enter') && lastFeedback) {
        e.preventDefault();
        advanceItem();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [advanceItem, gameState, guideOpen, handleSelectBin, lastFeedback]);

  return (
    <>
      {gameState === 'TITLE_MENU' && (
        <TitleScreen
          selectedTime={selectedTime}
          onSelectTime={setSelectedTime}
          bestScore={bestScores[selectedTime]}
          muted={muted}
          onToggleMute={toggleMute}
          onStart={() => startGame(selectedTime)}
          onOpenGuide={() => setGuideOpen(true)}
        />
      )}

      {gameState === 'PLAYING' && (
        <GameScreen
          currentItem={currentItem}
          itemNumber={itemNumber}
          score={score}
          streak={streak}
          timeLeft={timeLeft}
          totalTime={selectedTime}
          muted={muted}
          lastFeedback={lastFeedback}
          onSelectBin={handleSelectBin}
          onNextImmediately={advanceItem}
          onRestart={() => startGame(selectedTime)}
          onHome={goHome}
          onToggleMute={toggleMute}
        />
      )}

      {gameState === 'GAME_OVER' && (
        <SummaryScreen
          score={score}
          bestScore={bestScores[selectedTime]}
          isNewBest={isNewBest}
          selectedTime={selectedTime}
          history={history}
          maxStreak={maxStreak}
          onPlayAgain={() => startGame(selectedTime)}
          onHome={goHome}
        />
      )}

      <GuideModal open={guideOpen} onClose={() => setGuideOpen(false)} />
    </>
  );
}
