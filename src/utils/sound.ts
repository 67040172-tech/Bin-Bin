let audioCtx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType,
  gainValue: number,
  delay = 0,
  endFrequency?: number
) {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, now);
  if (endFrequency !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(endFrequency, now + duration);
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(gainValue, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playCorrectSound(muted: boolean) {
  if (muted) return;
  playTone(523.25, 0.14, 'triangle', 0.16, 0);
  playTone(659.25, 0.16, 'triangle', 0.16, 0.07);
  playTone(783.99, 0.24, 'triangle', 0.18, 0.14);
}

export function playWrongSound(muted: boolean) {
  if (muted) return;
  playTone(240, 0.16, 'sawtooth', 0.09, 0, 175);
  playTone(185, 0.22, 'sawtooth', 0.08, 0.12, 130);
}

export function playTickSound(muted: boolean) {
  if (muted) return;
  playTone(880, 0.05, 'sine', 0.05, 0);
}

export function playStartSound(muted: boolean) {
  if (muted) return;
  playTone(440, 0.11, 'triangle', 0.12, 0);
  playTone(554.37, 0.14, 'triangle', 0.12, 0.08);
  playTone(659.25, 0.2, 'triangle', 0.14, 0.16);
}

export function playFinishSound(muted: boolean) {
  if (muted) return;
  playTone(523.25, 0.15, 'triangle', 0.14, 0);
  playTone(659.25, 0.15, 'triangle', 0.14, 0.1);
  playTone(783.99, 0.18, 'triangle', 0.15, 0.2);
  playTone(1046.5, 0.36, 'triangle', 0.16, 0.32);
}
