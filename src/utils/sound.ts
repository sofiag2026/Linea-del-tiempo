// Utilidad ligera de audio sintetizado con Web Audio API (sin dependencias externas)

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function playTone(
  frequency: number,
  durationSeconds: number,
  type: OscillatorType = 'sine',
  gainValue = 0.08,
  delaySeconds = 0
): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime + delaySeconds;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(frequency, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainValue, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationSeconds);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + durationSeconds + 0.02);
  } catch {
    // Silenciar errores si el navegador bloquea audio antes de interacción
  }
}

export const soundFx = {
  click(enabled: boolean) {
    if (!enabled) return;
    playTone(520, 0.06, 'triangle', 0.05);
  },
  correct(enabled: boolean) {
    if (!enabled) return;
    playTone(523.25, 0.12, 'triangle', 0.08, 0);
    playTone(659.25, 0.16, 'triangle', 0.08, 0.08);
  },
  wrong(enabled: boolean) {
    if (!enabled) return;
    playTone(240, 0.14, 'sawtooth', 0.05, 0);
    playTone(195, 0.18, 'sawtooth', 0.05, 0.1);
  },
  tick(enabled: boolean) {
    if (!enabled) return;
    playTone(880, 0.03, 'sine', 0.025);
  },
  stamp(enabled: boolean) {
    if (!enabled) return;
    playTone(392, 0.1, 'triangle', 0.09, 0);
    playTone(523.25, 0.12, 'triangle', 0.09, 0.09);
    playTone(783.99, 0.28, 'triangle', 0.1, 0.18);
  },
  portal(enabled: boolean) {
    if (!enabled) return;
    playTone(440, 0.14, 'sine', 0.07, 0);
    playTone(554.37, 0.14, 'sine', 0.07, 0.08);
    playTone(659.25, 0.22, 'sine', 0.07, 0.16);
  },
};
