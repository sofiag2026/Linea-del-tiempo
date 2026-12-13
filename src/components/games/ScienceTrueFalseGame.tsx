import React, { useState } from 'react';
import { Check, X, HelpCircle, ArrowRight, RotateCcw } from 'lucide-react';
import { SCIENCE_TRUE_FALSE } from '../../data/stationsData';
import { TimerWidget } from '../TimerWidget';
import { soundFx } from '../../utils/sound';

interface ScienceTrueFalseGameProps {
  soundEnabled: boolean;
  onCompleteGame: (score: number) => void;
}

export const ScienceTrueFalseGame: React.FC<ScienceTrueFalseGameProps> = ({
  soundEnabled,
  onCompleteGame,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<boolean | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQ = SCIENCE_TRUE_FALSE[currentIndex];

  const handleAnswer = (choice: boolean) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(choice);

    const isCorrect = choice === currentQ.isTrue;
    if (isCorrect) {
      soundFx.correct(soundEnabled);
      const streakBonus = streak * 10;
      const hintPenalty = showHint ? 5 : 0;
      setScore((prev) => prev + Math.max(15, 25 + streakBonus - hintPenalty));
      setStreak((prev) => prev + 1);
      setCorrectCount((prev) => prev + 1);
    } else {
      soundFx.wrong(soundEnabled);
      setStreak(0);
    }
  };

  const handleNext = () => {
    soundFx.click(soundEnabled);
    if (currentIndex + 1 < SCIENCE_TRUE_FALSE.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedAnswer(null);
      setShowHint(false);
    } else {
      setFinished(true);
      onCompleteGame(score);
    }
  };

  const handleRestart = () => {
    soundFx.click(soundEnabled);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setShowHint(false);
    setScore(0);
    setStreak(0);
    setCorrectCount(0);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 text-center">
        <p className="text-xs font-semibold text-teal-800">Prueba Científica Completada</p>
        <h3 className="font-display text-2xl font-bold text-stone-950 mt-1">
          Resultado: {correctCount} de {SCIENCE_TRUE_FALSE.length} aciertos
        </h3>
        <p className="text-base text-stone-700 mt-2">
          Puntaje acumulado en el juego:{' '}
          <strong className="font-mono tabular-nums text-teal-800">{score} puntos</strong>
        </p>
        <p className="text-sm text-stone-600 mt-3 max-w-lg mx-auto">
          Ahora pasen a la pestaña <strong>Reto en Equipo</strong> para aplicar el pensamiento
          científico en el caso del Bio-Invernadero y ganar su sello.
        </p>
        <button
          type="button"
          onClick={handleRestart}
          className="mt-5 inline-flex items-center gap-2 px-4 py-2 min-h-10 text-xs font-semibold text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-lg transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Jugar otra vez</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="text-xs font-medium text-stone-600 tabular-nums">
          Afirmación {currentIndex + 1} de {SCIENCE_TRUE_FALSE.length} · Racha actual: {streak} · Puntaje: {score} pts
        </div>
        <div className="sm:w-72">
          <TimerWidget
            key={currentQ.id}
            initialSeconds={20}
            label="Ronda"
            soundEnabled={soundEnabled}
            autoStart={false}
          />
        </div>
      </div>

      <div className="bg-white border border-stone-200 rounded-2xl p-6 sm:p-8">
        <p className="text-xs font-semibold text-teal-800 mb-2">
          ¿Verdadero o falso científico?
        </p>
        <h4 className="font-display text-xl sm:text-2xl font-semibold text-stone-950 leading-snug">
          “{currentQ.statement}”
        </h4>

        {!showHint && selectedAnswer === null && (
          <button
            type="button"
            onClick={() => {
              soundFx.click(soundEnabled);
              setShowHint(true);
            }}
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-teal-800 hover:text-teal-950 underline underline-offset-4 cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Solicitar pista del observatorio</span>
          </button>
        )}

        {showHint && (
          <div className="mt-4 p-3.5 bg-teal-50 border border-teal-200 rounded-xl text-sm text-teal-950">
            <strong>Pista:</strong> {currentQ.hint}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
          <button
            type="button"
            disabled={selectedAnswer !== null}
            onClick={() => handleAnswer(true)}
            className={`flex items-center justify-center gap-2 px-5 py-4 min-h-12 rounded-xl text-sm font-bold border transition-colors cursor-pointer disabled:cursor-default ${
              selectedAnswer === null
                ? 'bg-[#F8F7F4] border-stone-300 text-stone-900 hover:bg-teal-50 hover:border-teal-500'
                : currentQ.isTrue
                ? 'bg-emerald-50 border-emerald-600 text-emerald-900'
                : selectedAnswer === true
                ? 'bg-red-50 border-red-500 text-red-900'
                : 'bg-stone-50 border-stone-200 text-stone-400'
            }`}
          >
            <Check className="w-4 h-4" />
            <span>Verdadero</span>
          </button>

          <button
            type="button"
            disabled={selectedAnswer !== null}
            onClick={() => handleAnswer(false)}
            className={`flex items-center justify-center gap-2 px-5 py-4 min-h-12 rounded-xl text-sm font-bold border transition-colors cursor-pointer disabled:cursor-default ${
              selectedAnswer === null
                ? 'bg-[#F8F7F4] border-stone-300 text-stone-900 hover:bg-teal-50 hover:border-teal-500'
                : !currentQ.isTrue
                ? 'bg-emerald-50 border-emerald-600 text-emerald-900'
                : selectedAnswer === false
                ? 'bg-red-50 border-red-500 text-red-900'
                : 'bg-stone-50 border-stone-200 text-stone-400'
            }`}
          >
            <X className="w-4 h-4" />
            <span>Falso</span>
          </button>
        </div>

        {selectedAnswer !== null && (
          <div className="mt-6 pt-5 border-t border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="text-sm text-stone-800 leading-relaxed">
              <span
                className={`font-bold mr-2 ${
                  selectedAnswer === currentQ.isTrue ? 'text-emerald-800' : 'text-red-800'
                }`}
              >
                {selectedAnswer === currentQ.isTrue ? '¡Correcto!' : 'Buen intento.'}
              </span>
              {currentQ.explanation}
            </div>
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-10 bg-emerald-200 hover:bg-emerald-300 border border-emerald-300 text-emerald-950 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>
                {currentIndex + 1 < SCIENCE_TRUE_FALSE.length ? 'Siguiente afirmación' : 'Finalizar juego'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
