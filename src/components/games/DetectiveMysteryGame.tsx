import React, { useState } from 'react';
import { Search, CheckCircle2, FileText, ArrowRight, RotateCcw } from 'lucide-react';
import { DETECTIVE_CLUES, DETECTIVE_QUESTIONS } from '../../data/stationsData';
import { TimerWidget } from '../TimerWidget';
import { soundFx } from '../../utils/sound';

interface DetectiveMysteryGameProps {
  soundEnabled: boolean;
  onCompleteGame: (score: number) => void;
}

export const DetectiveMysteryGame: React.FC<DetectiveMysteryGameProps> = ({
  soundEnabled,
  onCompleteGame,
}) => {
  const [inspectedClues, setInspectedClues] = useState<Record<string, boolean>>({});
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const inspectedCount = Object.keys(inspectedClues).length;
  const allCluesRead = inspectedCount >= DETECTIVE_CLUES.length;
  const allQuestionsAnswered = Object.keys(answers).length === DETECTIVE_QUESTIONS.length;

  const toggleClue = (id: string) => {
    soundFx.click(soundEnabled);
    setInspectedClues((prev) => ({ ...prev, [id]: true }));
  };

  const selectOption = (qId: string, idx: number) => {
    if (submitted) return;
    soundFx.click(soundEnabled);
    setAnswers((prev) => ({ ...prev, [qId]: idx }));
  };

  const handleVerifyCase = () => {
    setSubmitted(true);
    let correct = 0;
    for (const q of DETECTIVE_QUESTIONS) {
      if (answers[q.id] === q.correctIndex) correct += 1;
    }
    const finalScore = correct * 50 + (allCluesRead ? 25 : 0);
    if (correct === DETECTIVE_QUESTIONS.length) {
      soundFx.correct(soundEnabled);
    } else {
      soundFx.wrong(soundEnabled);
    }
    onCompleteGame(finalScore);
  };

  const handleReset = () => {
    soundFx.click(soundEnabled);
    setInspectedClues({});
    setAnswers({});
    setSubmitted(false);
  };

  const correctTotal = DETECTIVE_QUESTIONS.filter((q) => answers[q.id] === q.correctIndex).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="text-xs font-medium text-stone-700 tabular-nums">
          Pistas inspeccionadas: {inspectedCount} de {DETECTIVE_CLUES.length}
        </div>
        <div className="sm:w-72">
          <TimerWidget
            initialSeconds={120}
            label="Investigación"
            soundEnabled={soundEnabled}
          />
        </div>
      </div>

      {/* Clue Board */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6">
        <div className="flex items-center justify-between gap-4 mb-4">
          <div>
            <h4 className="font-display text-lg font-bold text-stone-950">
              Tablero de Evidencias — Caso Café Aurora
            </h4>
            <p className="text-sm text-stone-600">
              Haz clic en cada expediente para examinar las pistas recolectadas en campo.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DETECTIVE_CLUES.map((clue) => {
            const opened = Boolean(inspectedClues[clue.id]);
            return (
              <button
                key={clue.id}
                type="button"
                onClick={() => toggleClue(clue.id)}
                className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                  opened
                    ? 'bg-amber-50/70 border-amber-300'
                    : 'bg-[#F8F7F4] border-stone-200 hover:border-amber-500'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                  <span className="text-amber-900">{clue.label}</span>
                  <span className="text-stone-500 inline-flex items-center gap-1">
                    {opened ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Revisada</span>
                      </>
                    ) : (
                      <>
                        <Search className="w-3.5 h-3.5" />
                        <span>Inspeccionar</span>
                      </>
                    )}
                  </span>
                </div>
                <p className="text-xs text-stone-500 mt-0.5">Fuente: {clue.source}</p>
                {opened ? (
                  <p className="mt-2.5 text-sm text-stone-800 leading-relaxed">{clue.detail}</p>
                ) : (
                  <p className="mt-2.5 text-sm text-stone-500 italic">
                    Archivo cerrado. Haz clic para revelar evidencia.
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Deduction Questions */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6 space-y-6">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-amber-800" aria-hidden="true" />
          <h4 className="font-display text-lg font-bold text-stone-950">
            Veredicto de Detectives
          </h4>
        </div>

        {DETECTIVE_QUESTIONS.map((q, qIdx) => {
          const picked = answers[q.id];
          return (
            <div key={q.id} className="space-y-2.5">
              <p className="text-sm sm:text-base font-semibold text-stone-900">
                {qIdx + 1}. {q.question}
              </p>
              <div className="space-y-2">
                {q.options.map((opt, idx) => {
                  const isPicked = picked === idx;
                  const isCorrect = idx === q.correctIndex;
                  let style = 'bg-[#F8F7F4] border-stone-200 text-stone-800 hover:border-amber-500';
                  if (submitted) {
                    if (isCorrect) style = 'bg-emerald-50 border-emerald-600 text-emerald-950';
                    else if (isPicked) style = 'bg-red-50 border-red-500 text-red-950';
                    else style = 'bg-stone-50 border-stone-200 text-stone-400';
                  } else if (isPicked) {
                    style = 'bg-amber-50 border-amber-700 text-amber-950 font-semibold';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={submitted}
                      onClick={() => selectOption(q.id, idx)}
                      className={`w-full text-left px-4 py-3 min-h-11 rounded-xl border text-sm transition-colors cursor-pointer disabled:cursor-default ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <p className="text-xs sm:text-sm text-stone-700 bg-stone-50 border border-stone-200 rounded-lg p-3">
                  <strong>Análisis:</strong> {q.explanation}
                </p>
              )}
            </div>
          );
        })}

        <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4">
          {!submitted ? (
            <>
              <span className="text-xs text-stone-600">
                {allCluesRead
                  ? 'Todas las pistas revisadas (+25 pts de rigor investigador).'
                  : 'Consejo: revisa las 4 pistas para sumar puntos extra de rigor.'}
              </span>
              <button
                type="button"
                disabled={!allQuestionsAnswered}
                onClick={handleVerifyCase}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-10 bg-amber-200 hover:bg-amber-300 border border-amber-300 disabled:bg-stone-200 disabled:border-stone-200 disabled:text-stone-500 text-amber-950 text-sm font-semibold rounded-xl transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <span>Emitir veredicto</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          ) : (
            <div className="w-full flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm font-semibold text-stone-900">
                Caso resuelto: {correctTotal} de {DETECTIVE_QUESTIONS.length} deducciones correctas ·{' '}
                <span className="font-mono tabular-nums text-amber-800">
                  {correctTotal * 50 + (allCluesRead ? 25 : 0)} pts
                </span>
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-4 py-2 min-h-10 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold rounded-lg cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reintentar caso</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
