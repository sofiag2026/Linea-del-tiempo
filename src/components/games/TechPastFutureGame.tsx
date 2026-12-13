import React, { useMemo, useState } from 'react';
import { Link2, CheckCircle2, Sparkles, RotateCcw } from 'lucide-react';
import { TECH_EVOLUTION_PAIRS, TECH_INVENTION_PARTS } from '../../data/stationsData';
import { TimerWidget } from '../TimerWidget';
import { soundFx } from '../../utils/sound';

interface TechPastFutureGameProps {
  soundEnabled: boolean;
  onCompleteGame: (score: number) => void;
}

export const TechPastFutureGame: React.FC<TechPastFutureGameProps> = ({
  soundEnabled,
  onCompleteGame,
}) => {
  const [selectedPastId, setSelectedPastId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<Record<string, boolean>>({});
  const [wrongFeedback, setWrongFeedback] = useState<string | null>(null);

  // Part B: Invention Combiner
  const [chosenTool, setChosenTool] = useState(TECH_INVENTION_PARTS.baseTools[0]);
  const [chosenTarget, setChosenTarget] = useState(TECH_INVENTION_PARTS.businessTargets[0]);
  const [inventionName, setInventionName] = useState('');
  const [inventionRegistered, setInventionRegistered] = useState(false);

  const shuffledFutures = useMemo(() => {
    const order = [2, 0, 4, 1, 3];
    return order.map((idx) => TECH_EVOLUTION_PAIRS[idx]);
  }, []);

  const matchedCount = Object.keys(matchedIds).length;
  const allMatched = matchedCount === TECH_EVOLUTION_PAIRS.length;

  const handleSelectFuture = (futureId: string) => {
    if (!selectedPastId || matchedIds[futureId]) return;

    if (selectedPastId === futureId) {
      soundFx.correct(soundEnabled);
      const nextMatched = { ...matchedIds, [futureId]: true };
      setMatchedIds(nextMatched);
      setSelectedPastId(null);
      setWrongFeedback(null);
    } else {
      soundFx.wrong(soundEnabled);
      setWrongFeedback('Esa pareja no coincide cronológicamente. Observa qué necesidad resolvía el objeto del pasado.');
    }
  };

  const handleRegisterInvention = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inventionName.trim()) return;
    soundFx.stamp(soundEnabled);
    setInventionRegistered(true);
    onCompleteGame(matchedCount * 20 + 40);
  };

  const handleReset = () => {
    soundFx.click(soundEnabled);
    setSelectedPastId(null);
    setMatchedIds({});
    setWrongFeedback(null);
    setInventionName('');
    setInventionRegistered(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="text-xs font-medium text-stone-700 tabular-nums">
          Parejas conectadas: {matchedCount} de {TECH_EVOLUTION_PAIRS.length}
        </div>
        <div className="sm:w-72">
          <TimerWidget initialSeconds={120} label="Taller" soundEnabled={soundEnabled} />
        </div>
      </div>

      {/* Matching Board */}
      <div className="bg-white border border-stone-200 rounded-2xl p-6">
        <h4 className="font-display text-lg font-bold text-stone-950">
          Fase 1 · Conecta el pasado con su evolución tecnológica
        </h4>
        <p className="text-sm text-stone-600 mt-1">
          Selecciona un invento histórico a la izquierda y haz clic en su sucesor moderno o futuro a la derecha.
        </p>

        {wrongFeedback && (
          <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-xl text-xs sm:text-sm text-red-900">
            {wrongFeedback}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
          {/* Left column: Past */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-stone-500">Tecnología del Pasado</p>
            {TECH_EVOLUTION_PAIRS.map((item) => {
              const matched = Boolean(matchedIds[item.id]);
              const active = selectedPastId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={matched}
                  onClick={() => {
                    soundFx.click(soundEnabled);
                    setSelectedPastId(item.id);
                    setWrongFeedback(null);
                  }}
                  className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer disabled:cursor-default ${
                    matched
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                      : active
                      ? 'bg-blue-50 border-blue-700 text-blue-950'
                      : 'bg-[#F8F7F4] border-stone-200 text-stone-900 hover:border-blue-500'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold">{item.pastName}</span>
                    {matched && <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />}
                  </div>
                  <span className="block text-xs text-stone-500 mt-0.5">{item.pastEra} · {item.pastDescription}</span>
                </button>
              );
            })}
          </div>

          {/* Right column: Future */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-stone-500">Evolución Presente y Futura</p>
            {shuffledFutures.map((item) => {
              const matched = Boolean(matchedIds[item.id]);
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={matched || !selectedPastId}
                  onClick={() => handleSelectFuture(item.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer disabled:cursor-default ${
                    matched
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                      : selectedPastId
                      ? 'bg-white border-blue-300 text-stone-900 hover:bg-blue-50 hover:border-blue-700'
                      : 'bg-stone-50 border-stone-200 text-stone-600'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold">{item.futureName}</span>
                    {matched ? (
                      <Link2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    ) : null}
                  </div>
                  <span className="block text-xs text-stone-500 mt-0.5">
                    {item.futureEra} · {matched ? item.futureImpact : 'Selecciona primero un objeto del pasado'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Phase 2: Invention Combiner */}
      <form onSubmit={handleRegisterInvention} className="bg-white border border-stone-200 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h4 className="font-display text-lg font-bold text-stone-950">
              Fase 2 · Propón un invento del futuro
            </h4>
            <p className="text-sm text-stone-600">
              Combina una herramienta tecnológica con un entorno real y bautiza tu invento.
            </p>
          </div>
          {allMatched && (
            <span className="text-xs font-semibold text-emerald-800 whitespace-nowrap">
              Emparejamiento completo (+100 pts)
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="tool-select" className="block text-xs font-semibold text-stone-700 mb-1.5">
              Tecnología base
            </label>
            <select
              id="tool-select"
              value={chosenTool}
              onChange={(e) => setChosenTool(e.target.value)}
              className="w-full px-3.5 py-2.5 min-h-11 bg-[#F8F7F4] border border-stone-300 rounded-xl text-sm text-stone-900"
            >
              {TECH_INVENTION_PARTS.baseTools.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="target-select" className="block text-xs font-semibold text-stone-700 mb-1.5">
              Escenario de aplicación
            </label>
            <select
              id="target-select"
              value={chosenTarget}
              onChange={(e) => setChosenTarget(e.target.value)}
              className="w-full px-3.5 py-2.5 min-h-11 bg-[#F8F7F4] border border-stone-300 rounded-xl text-sm text-stone-900"
            >
              {TECH_INVENTION_PARTS.businessTargets.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="invention-name" className="block text-xs font-semibold text-stone-700 mb-1.5">
            Nombre y propósito de tu invento (ej. "AlertaFresca: avisa si sube la temperatura de la bodega")
          </label>
          <input
            id="invention-name"
            type="text"
            value={inventionName}
            onChange={(e) => setInventionName(e.target.value)}
            placeholder={`Fusión de ${chosenTool} para ${chosenTarget}...`}
            className="w-full px-3.5 py-2.5 min-h-11 bg-[#F8F7F4] border border-stone-300 rounded-xl text-sm text-stone-900 placeholder:text-stone-400"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-10 bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold rounded-lg cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reiniciar taller</span>
          </button>

          <button
            type="submit"
            disabled={!allMatched || !inventionName.trim()}
            className="inline-flex items-center gap-2 px-5 py-2.5 min-h-10 bg-sky-200 hover:bg-sky-300 border border-sky-300 disabled:bg-stone-200 disabled:border-stone-200 disabled:text-stone-500 text-sky-950 text-sm font-semibold rounded-xl transition-colors cursor-pointer disabled:cursor-not-allowed"
          >
            <Sparkles className="w-4 h-4" />
            <span>
              {inventionRegistered ? 'Invento registrado' : 'Registrar invento y sumar puntos'}
            </span>
          </button>
        </div>

        {inventionRegistered && (
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl text-sm text-blue-950">
            <strong>¡Invento validado!</strong> «{inventionName}» ha quedado en la bitácora del taller.
            Puntaje del juego: <strong className="font-mono tabular-nums">{matchedCount * 20 + 40} pts</strong>.
            Ya pueden avanzar a la pestaña <strong>Reto en Equipo</strong>.
          </div>
        )}
      </form>
    </div>
  );
};
