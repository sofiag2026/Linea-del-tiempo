import React, { useState } from 'react';
import { Newspaper, CheckCircle2, ArrowRight, RotateCcw } from 'lucide-react';
import { NEWS_PILLARS, NEWS_QUIZ_QUESTIONS } from '../../data/stationsData';
import { TimerWidget } from '../TimerWidget';
import { soundFx } from '../../utils/sound';

interface NewsroomGameProps {
  soundEnabled: boolean;
  onCompleteGame: (score: number) => void;
}

export const NewsroomGame: React.FC<NewsroomGameProps> = ({
  soundEnabled,
  onCompleteGame,
}) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const allAnswered = Object.keys(answers).length === NEWS_QUIZ_QUESTIONS.length;

  const handlePick = (qId: string, idx: number) => {
    if (submitted) return;
    soundFx.click(soundEnabled);
    setAnswers((prev) => ({ ...prev, [qId]: idx }));
  };

  const handleSubmitPressReport = () => {
    setSubmitted(true);
    const correct = NEWS_QUIZ_QUESTIONS.filter((q) => answers[q.id] === q.correctIndex).length;
    const score = correct * 35;
    if (correct >= 3) {
      soundFx.correct(soundEnabled);
    } else {
      soundFx.wrong(soundEnabled);
    }
    onCompleteGame(score);
  };

  const handleReset = () => {
    soundFx.click(soundEnabled);
    setAnswers({});
    setSubmitted(false);
  };

  const correctCount = NEWS_QUIZ_QUESTIONS.filter((q) => answers[q.id] === q.correctIndex).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="text-xs font-medium text-stone-700 tabular-nums">
          Cuestionario editorial: {Object.keys(answers).length} de {NEWS_QUIZ_QUESTIONS.length} respondidas
        </div>
        <div className="sm:w-72">
          <TimerWidget initialSeconds={120} label="Cierre de edición" soundEnabled={soundEnabled} />
        </div>
      </div>

      {/* Compact News Summary Strip */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6">
        <div className="flex items-center gap-2 text-xs font-semibold text-rose-900 mb-3">
          <Newspaper className="w-4 h-4" aria-hidden="true" />
          <span>Síntesis de la noticia real · Ranking de Innovación Empresarial ANDI 2026</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {NEWS_PILLARS.map((pillar) => (
            <div key={pillar.id} className="p-4 bg-pink-50/70 border border-pink-200 rounded-xl">
              <div className="flex items-center justify-between gap-2 text-xs font-semibold text-rose-900">
                <span>{pillar.label}</span>
                <span className="text-stone-500 font-normal">{pillar.dataPoint}</span>
              </div>
              <h5 className="font-display text-base font-bold text-stone-950 mt-1">
                {pillar.headline}
              </h5>
              <p className="text-xs sm:text-sm text-stone-700 mt-1.5 leading-relaxed">
                {pillar.content}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Newsroom Analysis Questions */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6 space-y-6">
        <h4 className="font-display text-lg font-bold text-stone-950">
          Análisis de Redacción: Toma de decisiones empresariales
        </h4>

        {NEWS_QUIZ_QUESTIONS.map((q, qIdx) => {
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
                  let cls = 'bg-pink-50/40 border-pink-200/80 text-stone-800 hover:border-pink-400';
                  if (submitted) {
                    if (isCorrect) cls = 'bg-emerald-100 border-emerald-400 text-emerald-950';
                    else if (isPicked) cls = 'bg-rose-100 border-rose-400 text-rose-950';
                    else cls = 'bg-stone-50 border-stone-200 text-stone-400';
                  } else if (isPicked) {
                    cls = 'bg-pink-100 border-pink-400 text-rose-950 font-semibold';
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={submitted}
                      onClick={() => handlePick(q.id, idx)}
                      className={`w-full text-left px-4 py-3 min-h-11 rounded-xl border text-sm transition-colors cursor-pointer disabled:cursor-default ${cls}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <p className="text-xs sm:text-sm text-stone-700 bg-stone-50 border border-stone-200 rounded-lg p-3">
                  <strong>Nota editorial:</strong> {q.explanation}
                </p>
              )}
            </div>
          );
        })}

        <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4">
          {!submitted ? (
            <>
              <span className="text-xs text-stone-600">
                Responde las 4 preguntas editoriales para publicar tu informe.
              </span>
              <button
                type="button"
                disabled={!allAnswered}
                onClick={handleSubmitPressReport}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-10 bg-pink-200 hover:bg-pink-300 border border-pink-300 disabled:bg-stone-200 disabled:border-stone-200 disabled:text-stone-500 text-rose-950 text-sm font-semibold rounded-xl transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <span>Publicar crónica empresarial</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          ) : (
            <div className="w-full flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-stone-900">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>
                  Crónica publicada: {correctCount} de {NEWS_QUIZ_QUESTIONS.length} aciertos ·{' '}
                  <span className="font-mono tabular-nums text-rose-900">
                    {correctCount * 35} pts
                  </span>
                </span>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-4 py-2 min-h-10 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold rounded-lg cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Responder de nuevo</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
