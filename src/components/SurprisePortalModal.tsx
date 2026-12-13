import React, { useState } from 'react';
import { Sparkles, X, CheckCircle2 } from 'lucide-react';
import { SurpriseQuestion } from '../types/mission';
import { TimerWidget } from './TimerWidget';
import { soundFx } from '../utils/sound';

interface SurprisePortalModalProps {
  surprise: SurpriseQuestion | null;
  alreadyAnswered: boolean;
  soundEnabled: boolean;
  onClose: () => void;
  onAnswerSuccess: (surpriseId: string, points: number) => void;
}

export const SurprisePortalModal: React.FC<SurprisePortalModalProps> = ({
  surprise,
  alreadyAnswered,
  soundEnabled,
  onClose,
  onAnswerSuccess,
}) => {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);

  if (!surprise) return null;

  const handleChoose = (idx: number) => {
    if (submitted || alreadyAnswered) return;
    setSelected(idx);
    setSubmitted(true);
    if (idx === surprise.correctIndex) {
      soundFx.stamp(soundEnabled);
      onAnswerSuccess(surprise.id, surprise.rewardPoints);
    } else {
      soundFx.wrong(soundEnabled);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="surprise-title"
    >
      <div className="bg-[#FFFDFB] border border-amber-200 rounded-2xl max-w-xl w-full overflow-hidden shadow-xl">
        <div className="bg-gradient-to-r from-amber-200 via-orange-100 to-rose-200 text-amber-950 px-6 py-4 flex items-center justify-between gap-4 border-b border-amber-200">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-800" />
            <span className="text-xs font-bold">Evento Especial entre Estaciones</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-amber-900 hover:text-stone-950 hover:bg-white/50 rounded-lg cursor-pointer"
            aria-label="Cerrar pregunta sorpresa"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 id="surprise-title" className="font-display text-xl font-bold text-stone-950">
              {surprise.title}
            </h3>
            {!alreadyAnswered && (
              <div className="sm:w-52">
                <TimerWidget
                  initialSeconds={25}
                  label="Relámpago"
                  soundEnabled={soundEnabled}
                  autoStart={true}
                />
              </div>
            )}
          </div>

          <p className="text-base text-stone-800 leading-relaxed">{surprise.question}</p>

          <div className="space-y-2">
            {surprise.options.map((opt, idx) => {
              const showResult = submitted || alreadyAnswered;
              const isCorrect = idx === surprise.correctIndex;
              const isPicked = selected === idx;

              let cls = 'bg-amber-50/50 border-amber-200/80 text-stone-900 hover:bg-amber-100/70';
              if (showResult) {
                if (isCorrect) cls = 'bg-emerald-100 border-emerald-400 text-emerald-950 font-semibold';
                else if (isPicked) cls = 'bg-rose-100 border-rose-400 text-rose-950';
                else cls = 'bg-stone-50 border-stone-200 text-stone-400';
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={showResult}
                  onClick={() => handleChoose(idx)}
                  className={`w-full text-left px-4 py-3 min-h-11 rounded-xl border text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {(submitted || alreadyAnswered) && (
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-stone-800 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-amber-900">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>
                  {alreadyAnswered || selected === surprise.correctIndex
                    ? `+${surprise.rewardPoints} puntos añadidos al Pasaporte`
                    : '¡Casi! Aquí tienes la respuesta para tu bitácora:'}
                </span>
              </div>
              <p>{surprise.explanation}</p>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 min-h-10 bg-violet-200 hover:bg-violet-300 border border-violet-300 text-violet-950 text-sm font-semibold rounded-xl cursor-pointer"
            >
              Continuar viaje
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
