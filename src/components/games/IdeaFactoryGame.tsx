import React, { useState } from 'react';
import { Plus, Lightbulb, Trash2, CheckCircle2, RefreshCw } from 'lucide-react';
import { IDEA_FACTORY_PROMPTS } from '../../data/stationsData';
import { TimerWidget } from '../TimerWidget';
import { soundFx } from '../../utils/sound';

interface IdeaFactoryGameProps {
  soundEnabled: boolean;
  onCompleteGame: (score: number, bestIdea: string) => void;
}

export const IdeaFactoryGame: React.FC<IdeaFactoryGameProps> = ({
  soundEnabled,
  onCompleteGame,
}) => {
  const [promptIdx, setPromptIdx] = useState(0);
  const [ideaInput, setIdeaInput] = useState('');
  const [ideas, setIdeas] = useState<string[]>([]);
  const [showSpark, setShowSpark] = useState(false);
  const [timerStarted, setTimerStarted] = useState(false);
  const [completed, setCompleted] = useState(false);

  const currentPrompt = IDEA_FACTORY_PROMPTS[promptIdx];

  const handleAddIdea = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = ideaInput.trim();
    if (!cleaned) return;
    soundFx.correct(soundEnabled);
    setIdeas((prev) => [cleaned, ...prev]);
    setIdeaInput('');
    if (!timerStarted) setTimerStarted(true);
  };

  const handleRemoveIdea = (index: number) => {
    soundFx.click(soundEnabled);
    setIdeas((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSwitchPrompt = () => {
    soundFx.click(soundEnabled);
    setPromptIdx((prev) => (prev + 1) % IDEA_FACTORY_PROMPTS.length);
    setShowSpark(false);
  };

  const handleFinishFactory = () => {
    if (ideas.length < 3) return;
    soundFx.stamp(soundEnabled);
    setCompleted(true);
    const score = Math.min(160, ideas.length * 30 + 20);
    onCompleteGame(score, ideas[0]);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="text-xs font-medium text-stone-700 tabular-nums">
          Ideas producidas: {ideas.length} (meta mínima: 3 ideas en 60 segundos)
        </div>
        <div className="sm:w-72">
          <TimerWidget
            key={currentPrompt.id}
            initialSeconds={60}
            label="Fábrica contrarreloj"
            soundEnabled={soundEnabled}
            autoStart={timerStarted}
          />
        </div>
      </div>

      {/* Problem & Constraint Card */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-semibold text-orange-800">
            Orden de Producción #{promptIdx + 1}
          </span>
          <button
            type="button"
            onClick={handleSwitchPrompt}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-700 hover:text-stone-950 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Cambiar reto creativo</span>
          </button>
        </div>

        <h4 className="font-display text-xl font-bold text-stone-950">
          {currentPrompt.problem}
        </h4>

        <p className="text-sm font-medium text-orange-900 bg-orange-50 border border-orange-200 rounded-xl p-3.5">
          {currentPrompt.constraint}
        </p>

        <div>
          <button
            type="button"
            onClick={() => {
              soundFx.click(soundEnabled);
              setShowSpark((prev) => !prev);
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-800 underline underline-offset-4 cursor-pointer"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            <span>{showSpark ? 'Ocultar chispa de inspiración' : 'Necesito una chispa de inspiración'}</span>
          </button>
          {showSpark && (
            <p className="mt-2 text-sm text-stone-700 bg-stone-50 border border-stone-200 rounded-xl p-3">
              {currentPrompt.sparkHint}
            </p>
          )}
        </div>

        {/* Rapid Idea Input */}
        <form onSubmit={handleAddIdea} className="flex flex-col sm:flex-row gap-2.5 pt-2">
          <input
            type="text"
            value={ideaInput}
            onChange={(e) => setIdeaInput(e.target.value)}
            placeholder="Escribe una idea rápida sin juzgarla y presiona Enter..."
            className="flex-1 px-4 py-3 min-h-11 bg-[#F8F7F4] border border-stone-300 rounded-xl text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-orange-600"
          />
          <button
            type="submit"
            disabled={!ideaInput.trim()}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-11 bg-orange-200 hover:bg-orange-300 border border-orange-300 disabled:bg-stone-200 disabled:border-stone-200 disabled:text-stone-500 text-orange-950 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
          >
            <Plus className="w-4 h-4" />
            <span>Agregar idea</span>
          </button>
        </form>

        {/* Idea List */}
        {ideas.length > 0 ? (
          <div className="space-y-2 pt-2">
            {ideas.map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex items-center justify-between gap-3 px-4 py-2.5 bg-orange-50/60 border border-orange-200/80 rounded-xl text-sm text-stone-900"
              >
                <span>
                  <strong className="font-mono text-xs text-orange-800 mr-2">
                    #{ideas.length - idx}
                  </strong>
                  {item}
                </span>
                <button
                  type="button"
                  onClick={() => handleRemoveIdea(idx)}
                  className="p-1.5 text-stone-400 hover:text-rose-700 cursor-pointer"
                  aria-label="Eliminar idea"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-stone-500 italic pt-2">
            Aún no hay ideas en la banda de producción. ¡Escriban la primera para activar el reloj!
          </p>
        )}

        <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-4">
          <span className="text-xs text-stone-600">
            {ideas.length >= 3
              ? '¡Meta alcanzada! Pueden seguir sumando ideas o cerrar la producción.'
              : `Faltan ${3 - ideas.length} idea(s) para completar la cuota mínima.`}
          </span>
          <button
            type="button"
            disabled={ideas.length < 3}
            onClick={handleFinishFactory}
            className="inline-flex items-center gap-2 px-5 py-2.5 min-h-10 bg-violet-200 hover:bg-violet-300 border border-violet-300 disabled:bg-stone-200 disabled:border-stone-200 disabled:text-stone-500 text-violet-950 text-sm font-semibold rounded-xl transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{completed ? 'Producción validada' : 'Validar lote de ideas'}</span>
          </button>
        </div>

        {completed && (
          <div className="p-4 bg-orange-50 border border-orange-200 rounded-xl text-sm text-orange-950">
            ¡Excelente ritmo creativo! Generaron {ideas.length} ideas originales (
            <strong className="font-mono tabular-nums">
              {Math.min(160, ideas.length * 30 + 20)} pts
            </strong>
            ). Ahora pasen al <strong>Reto en Equipo</strong> para convertir su mejor idea en negocio.
          </div>
        )}
      </div>
    </div>
  );
};
