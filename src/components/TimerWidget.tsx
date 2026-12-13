import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Clock } from 'lucide-react';
import { soundFx } from '../utils/sound';

interface TimerWidgetProps {
  initialSeconds: number;
  label?: string;
  soundEnabled: boolean;
  autoStart?: boolean;
  onExpire?: () => void;
  accentClass?: string;
}

export const TimerWidget: React.FC<TimerWidgetProps> = ({
  initialSeconds,
  label = 'Tiempo restante',
  soundEnabled,
  autoStart = false,
  onExpire,
  accentClass = 'text-stone-900',
}) => {
  const [secondsLeft, setSecondsLeft] = useState<number>(initialSeconds);
  const [isRunning, setIsRunning] = useState<boolean>(autoStart);

  useEffect(() => {
    setSecondsLeft(initialSeconds);
    setIsRunning(autoStart);
  }, [initialSeconds, autoStart]);

  useEffect(() => {
    if (!isRunning) return;
    if (secondsLeft <= 0) {
      setIsRunning(false);
      onExpire?.();
      return;
    }

    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        const next = prev - 1;
        if (next <= 5 && next > 0) {
          soundFx.tick(soundEnabled);
        }
        if (next <= 0) {
          soundFx.wrong(soundEnabled);
          setIsRunning(false);
          onExpire?.();
          return 0;
        }
        return next;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isRunning, secondsLeft, soundEnabled, onExpire]);

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  const isUrgent = secondsLeft > 0 && secondsLeft <= 10;

  return (
    <div className="flex items-center justify-between gap-4 px-4 py-2.5 bg-[#FDFBFF] border border-violet-200 rounded-xl">
      <div className="flex items-center gap-2.5 min-w-0">
        <Clock className={`w-4 h-4 shrink-0 ${isUrgent ? 'text-rose-700' : 'text-violet-600'}`} aria-hidden="true" />
        <span className="text-xs font-medium text-stone-600 truncate">{label}</span>
        <span
          className={`font-mono text-base font-semibold tabular-nums ${
            secondsLeft === 0 ? 'text-rose-700' : isUrgent ? 'text-rose-700' : accentClass
          }`}
        >
          {formatted}
        </span>
        {secondsLeft === 0 && (
          <span className="text-xs font-semibold text-rose-700 whitespace-nowrap">Tiempo cumplido</span>
        )}
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <button
          type="button"
          onClick={() => {
            soundFx.click(soundEnabled);
            setIsRunning((prev) => !prev);
          }}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-9 text-xs font-medium text-violet-950 bg-violet-100 hover:bg-violet-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          aria-label={isRunning ? 'Pausar reloj' : 'Iniciar reloj'}
        >
          {isRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{isRunning ? 'Pausar' : 'Iniciar'}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            soundFx.click(soundEnabled);
            setIsRunning(false);
            setSecondsLeft(initialSeconds);
          }}
          className="inline-flex items-center justify-center p-2 min-h-9 min-w-9 text-violet-800 hover:text-violet-950 bg-violet-100 hover:bg-violet-200 rounded-lg transition-colors cursor-pointer"
          aria-label="Reiniciar reloj"
          title="Reiniciar reloj"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
