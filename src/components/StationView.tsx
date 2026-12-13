import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Compass,
  Gamepad2,
  HelpCircle,
  Sparkles,
  Target,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { StationData, StationId, CompletedStationRecord } from '../types/mission';
import { TimerWidget } from './TimerWidget';
import { ScienceTrueFalseGame } from './games/ScienceTrueFalseGame';
import { DetectiveMysteryGame } from './games/DetectiveMysteryGame';
import { TechPastFutureGame } from './games/TechPastFutureGame';
import { IdeaFactoryGame } from './games/IdeaFactoryGame';
import { NewsroomGame } from './games/NewsroomGame';
import { soundFx } from '../utils/sound';

interface StationViewProps {
  station: StationData;
  existingRecord?: CompletedStationRecord;
  soundEnabled: boolean;
  hasSurpriseAfter: boolean;
  surpriseAnswered: boolean;
  allCompleted?: boolean;
  onBackToMap: () => void;
  onCompleteStation: (stationId: StationId, gameScore: number, challengeNote: string) => void;
  onGoToNextStation: (nextId: StationId) => void;
  onOpenSurprise: (afterStation: StationId) => void;
  onOpenPassport: () => void;
  onOpenFinale?: () => void;
}

type StationTab = 'explore' | 'game' | 'challenge';

export const StationView: React.FC<StationViewProps> = ({
  station,
  existingRecord,
  soundEnabled,
  hasSurpriseAfter,
  surpriseAnswered,
  allCompleted = false,
  onBackToMap,
  onCompleteStation,
  onGoToNextStation,
  onOpenSurprise,
  onOpenPassport,
  onOpenFinale,
}) => {
  const [activeTab, setActiveTab] = useState<StationTab>('explore');
  const [selectedNodeIdx, setSelectedNodeIdx] = useState(0);
  const [visitedNodes, setVisitedNodes] = useState<Record<string, boolean>>({});
  const [showBrief, setShowBrief] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  // Game & Challenge state
  const [gameScore, setGameScore] = useState<number>(existingRecord?.gameScore ?? 0);
  const [gameDone, setGameDone] = useState<boolean>(Boolean(existingRecord));
  const [showChallengeHint, setShowChallengeHint] = useState(false);
  const [checkedSteps, setCheckedSteps] = useState<Record<number, boolean>>({});
  const [challengeNote, setChallengeNote] = useState<string>(existingRecord?.challengeNote ?? '');
  const [justCompleted, setJustCompleted] = useState(false);

  useEffect(() => {
    setActiveTab('explore');
    setSelectedNodeIdx(0);
    setVisitedNodes({ [station.discoveryNodes[0]?.id ?? '']: true });
    setShowBrief(false);
    setImgFailed(false);
    setGameScore(existingRecord?.gameScore ?? 0);
    setGameDone(Boolean(existingRecord));
    setShowChallengeHint(false);
    setCheckedSteps(
      existingRecord ? { 0: true, 1: true, 2: true } : {}
    );
    setChallengeNote(existingRecord?.challengeNote ?? '');
    setJustCompleted(false);
  }, [station.id, existingRecord]);

  const currentNode = station.discoveryNodes[selectedNodeIdx] ?? station.discoveryNodes[0];

  const handleSelectDiscoveryNode = (idx: number) => {
    soundFx.click(soundEnabled);
    setSelectedNodeIdx(idx);
    const nodeId = station.discoveryNodes[idx]?.id;
    if (nodeId) {
      setVisitedNodes((prev) => ({ ...prev, [nodeId]: true }));
    }
  };

  const handleGameComplete = (score: number, bestIdea?: string) => {
    setGameScore(score);
    setGameDone(true);
    if (bestIdea && !challengeNote.trim()) {
      setChallengeNote(`Idea elegida: ${bestIdea} — `);
    }
  };

  const allChecklistChecked =
    station.challengeChecklist.every((_, idx) => Boolean(checkedSteps[idx]));

  const handleClaimStamp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!allChecklistChecked || !challengeNote.trim()) return;
    soundFx.stamp(soundEnabled);
    const effectiveScore = gameDone ? Math.max(gameScore, 80) : 80;
    onCompleteStation(station.id, effectiveScore, challengeNote.trim());
    setJustCompleted(true);
  };

  const isCompleted = Boolean(existingRecord) || justCompleted;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-16 xl:px-8 pt-6 pb-16">
      {/* Top Station Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <button
          type="button"
          onClick={() => {
            soundFx.click(soundEnabled);
            onBackToMap();
          }}
          className="inline-flex items-center gap-2 px-3.5 py-2 min-h-10 bg-white/90 border border-violet-200 hover:bg-violet-50 rounded-xl text-sm font-medium text-violet-950 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al mapa</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              soundFx.click(soundEnabled);
              setShowBrief((prev) => !prev);
            }}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-10 rounded-xl text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
              showBrief
                ? 'bg-violet-200 text-violet-950 border-violet-300'
                : 'bg-white/90 border-violet-200 text-violet-950 hover:bg-violet-50'
            }`}
          >
            <ClipboardList className="w-4 h-4" />
            <span>{showBrief ? 'Ocultar materiales y reglas' : 'Materiales y reglas'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenPassport}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-10 bg-amber-100 hover:bg-amber-200 border border-amber-200 rounded-xl text-xs sm:text-sm font-semibold text-amber-950 transition-colors cursor-pointer"
          >
            <Award className="w-4 h-4 text-amber-700" />
            <span>Ver pasaporte</span>
          </button>
        </div>
      </div>

      {/* Station Atmospheric Header */}
      <div className={`${station.theme.cardBg} border ${station.theme.accentBorder} rounded-2xl overflow-hidden mb-6 shadow-sm`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 relative bg-violet-100/50 min-h-[220px]">
            {!imgFailed ? (
              <img
                src={station.imageSrc}
                alt={station.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover lg:h-full"
              />
            ) : (
              <div
                className={`w-full h-full min-h-[220px] flex flex-col items-center justify-center p-6 ${station.theme.headerBg} ${station.theme.accentText}`}
              >
                <Compass className="w-12 h-12 mb-2" />
                <p className="font-display text-xl font-bold">{station.portalName}</p>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-stone-600">
                <span className="font-bold" style={{ color: station.theme.accentHex }}>
                  {station.theme.portalLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span>{station.eraLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{station.estimatedMinutes} min estimados</span>
                <span aria-hidden="true">·</span>
                <span>Rol: {station.teamRole}</span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-bold text-stone-950 mt-2 text-balance">
                {station.name}
              </h1>
              <p className="text-sm font-semibold text-stone-700 mt-0.5">
                {station.portalName}
              </p>
              <p className="mt-3 text-sm sm:text-base text-stone-700 leading-relaxed">
                {station.missionBrief}
              </p>
            </div>

            {/* Phase Switcher Tabs */}
            <div className={`mt-6 pt-5 border-t ${station.theme.accentBorder} flex flex-wrap items-center justify-between gap-3`}>
              <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white/80 border border-stone-200/80 rounded-xl">
                <button
                  type="button"
                  onClick={() => {
                    soundFx.click(soundEnabled);
                    setActiveTab('explore');
                  }}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-9 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'explore'
                      ? `${station.theme.headerBg} ${station.theme.accentText} shadow-xs`
                      : 'text-stone-600 hover:text-stone-950'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>1. Explorar</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundFx.click(soundEnabled);
                    setActiveTab('game');
                  }}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-9 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'game'
                      ? `${station.theme.headerBg} ${station.theme.accentText} shadow-xs`
                      : 'text-stone-600 hover:text-stone-950'
                  }`}
                >
                  <Gamepad2 className="w-3.5 h-3.5" />
                  <span>2. Juego{gameDone ? ' ✓' : ''}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    soundFx.click(soundEnabled);
                    setActiveTab('challenge');
                  }}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-9 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'challenge'
                      ? `${station.theme.headerBg} ${station.theme.accentText} shadow-xs`
                      : 'text-stone-600 hover:text-stone-950'
                  }`}
                >
                  <Target className="w-3.5 h-3.5" />
                  <span>3. Reto{isCompleted ? ' ✓' : ''}</span>
                </button>
              </div>

              {isCompleted && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{station.stampTitle} desbloqueado</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Collapsible Rules & Materials Brief */}
      {showBrief && (
        <div className="bg-white border border-stone-200 rounded-2xl p-6 mb-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-display text-lg font-bold text-stone-950 mb-2">
              Materiales necesarios
            </h3>
            <ul className="space-y-1.5 text-sm text-stone-700 list-disc list-inside">
              {station.materials.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-display text-lg font-bold text-stone-950 mb-2">
              Reglas de la estación
            </h3>
            <ul className="space-y-1.5 text-sm text-stone-700 list-disc list-inside">
              {station.rules.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* PHASE 1: INTERACTIVE DISCOVERY */}
      <AnimatePresence mode="wait">
      {activeTab === 'explore' && (
        <motion.div
          key="tab-explore"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="bg-white/95 border border-violet-200/80 rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold" style={{ color: station.theme.accentHex }}>
                Exploración Interactiva · Haz clic en cada hito
              </p>
              <h2 className="font-display text-2xl font-bold text-stone-950 mt-0.5">
                {station.discoveryTitle}
              </h2>
            </div>
            <span className="text-xs font-medium text-stone-500 tabular-nums">
              Hitos revisados: {Object.keys(visitedNodes).length} de {station.discoveryNodes.length}
            </span>
          </div>

          {/* Interactive Timeline Stepper */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-2.5">
            {station.discoveryNodes.map((node, idx) => {
              const active = idx === selectedNodeIdx;
              const visited = Boolean(visitedNodes[node.id]);
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => handleSelectDiscoveryNode(idx)}
                  className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                    active
                      ? `${station.theme.headerBg} ${station.theme.accentBorder} ${station.theme.accentText} ring-2 ring-violet-200`
                      : visited
                      ? `${station.theme.accentSoftBg} ${station.theme.accentBorder} text-stone-900`
                      : 'bg-[#FAF8FF] border-violet-200/60 text-stone-800 hover:bg-violet-50'
                  }`}
                >
                  <span
                    className="block text-[11px] font-semibold"
                    style={{ color: active ? station.theme.accentHex : '#78716C' }}
                  >
                    {node.era}
                  </span>
                  <span className="block text-sm font-bold mt-0.5 leading-snug">
                    {node.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Node Detail Stage */}
          {currentNode && (
            <div className={`p-6 ${station.theme.accentSoftBg} border ${station.theme.accentBorder} rounded-2xl space-y-4`}>
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold" style={{ color: station.theme.accentHex }}>
                  {currentNode.era}
                </span>
                <span className="text-xs text-stone-500 tabular-nums">
                  {selectedNodeIdx + 1} / {station.discoveryNodes.length}
                </span>
              </div>

              <h3 className="font-display text-xl sm:text-2xl font-bold text-stone-950">
                {currentNode.title}
              </h3>

              <p className="text-base text-stone-800 leading-relaxed max-w-3xl">
                {currentNode.summary}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 bg-white/90 border border-stone-200/80 rounded-xl">
                  <p className="text-xs font-semibold text-stone-500">Aprendizaje clave</p>
                  <p className="text-sm font-semibold text-stone-900 mt-1">
                    {currentNode.keyTakeaway}
                  </p>
                </div>

                <div className="p-4 bg-white/90 border border-stone-200/80 rounded-xl">
                  <p className="text-xs font-semibold" style={{ color: station.theme.accentHex }}>
                    Pregunta rápida para debatir en grupo
                  </p>
                  <p className="text-sm text-stone-800 mt-1">{currentNode.promptQuestion}</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={selectedNodeIdx === 0}
                    onClick={() => handleSelectDiscoveryNode(selectedNodeIdx - 1)}
                    className="px-3.5 py-2 min-h-10 bg-white border border-stone-200 disabled:opacity-40 rounded-lg text-xs font-semibold text-stone-800 cursor-pointer disabled:cursor-not-allowed"
                  >
                    Anterior
                  </button>
                  <button
                    type="button"
                    disabled={selectedNodeIdx === station.discoveryNodes.length - 1}
                    onClick={() => handleSelectDiscoveryNode(selectedNodeIdx + 1)}
                    className="px-3.5 py-2 min-h-10 bg-white border border-stone-200 disabled:opacity-40 rounded-lg text-xs font-semibold text-stone-800 cursor-pointer disabled:cursor-not-allowed"
                  >
                    Siguiente hito
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    soundFx.click(soundEnabled);
                    setActiveTab('game');
                  }}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 min-h-10 text-sm font-semibold rounded-xl transition-colors cursor-pointer ${station.theme.buttonBg} ${station.theme.buttonHover}`}
                >
                  <span>Ir al juego: {station.gameTitle}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* PHASE 2: INTERACTIVE MINI-GAME */}
      {activeTab === 'game' && (
        <motion.div
          key="tab-game"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="space-y-6"
        >
          <div className={`${station.theme.cardBg} border ${station.theme.accentBorder} rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
            <div>
              <p className="text-xs font-semibold" style={{ color: station.theme.accentHex }}>
                Dinámica de Juego · Participación Activa
              </p>
              <h2 className="font-display text-2xl font-bold text-stone-950 mt-0.5">
                {station.gameTitle}
              </h2>
              <p className="text-sm text-stone-700 mt-1 max-w-2xl">
                {station.gameInstructions}
              </p>
            </div>

            {gameDone && (
              <button
                type="button"
                onClick={() => {
                  soundFx.click(soundEnabled);
                  setActiveTab('challenge');
                }}
                className={`inline-flex items-center gap-2 px-5 py-2.5 min-h-10 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${station.theme.buttonBg} ${station.theme.buttonHover}`}
              >
                <span>Ir al Reto en Equipo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

          {station.gameType === 'true_false' && (
            <ScienceTrueFalseGame
              soundEnabled={soundEnabled}
              onCompleteGame={(s) => handleGameComplete(s)}
            />
          )}
          {station.gameType === 'detective' && (
            <DetectiveMysteryGame
              soundEnabled={soundEnabled}
              onCompleteGame={(s) => handleGameComplete(s)}
            />
          )}
          {station.gameType === 'tech_match' && (
            <TechPastFutureGame
              soundEnabled={soundEnabled}
              onCompleteGame={(s) => handleGameComplete(s)}
            />
          )}
          {station.gameType === 'idea_factory' && (
            <IdeaFactoryGame
              soundEnabled={soundEnabled}
              onCompleteGame={(s, best) => handleGameComplete(s, best)}
            />
          )}
          {station.gameType === 'newsroom' && (
            <NewsroomGame
              soundEnabled={soundEnabled}
              onCompleteGame={(s) => handleGameComplete(s)}
            />
          )}

          {gameDone && (
            <div className="bg-white/95 border border-violet-200 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4 shadow-xs">
              <div className="text-sm text-stone-700">
                <strong className="text-stone-950">¡Juego completado!</strong> Continúa hacia la fase final de esta estación para sellar tu pasaporte.
              </div>
              <button
                type="button"
                onClick={() => {
                  soundFx.click(soundEnabled);
                  setActiveTab('challenge');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-10 text-xs sm:text-sm font-semibold text-violet-950 bg-violet-200 hover:bg-violet-300 border border-violet-300 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Continuar Ruta: Ir al Reto en Equipo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </motion.div>
      )}

      {/* PHASE 3: APPLIED TEAM CHALLENGE & STAMP */}
      {activeTab === 'challenge' && (
        <motion.div
          key="tab-challenge"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="space-y-6"
        >
          <div className="bg-white/95 border border-violet-200/80 rounded-2xl p-6 sm:p-8 space-y-5 shadow-xs">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold" style={{ color: station.theme.accentHex }}>
                  Actividad Grupal Aplicada · Sello: {station.stampTitle}
                </p>
                <h2 className="font-display text-2xl font-bold text-stone-950 mt-0.5">
                  {station.challengeTitle}
                </h2>
              </div>
              <div className="md:w-72">
                <TimerWidget
                  initialSeconds={station.challengeTimerSeconds}
                  label="Desafío grupal"
                  soundEnabled={soundEnabled}
                />
              </div>
            </div>

            <div className="p-5 bg-[#F8F7F4] border border-stone-200 rounded-xl">
              <p className="text-base text-stone-800 leading-relaxed">
                {station.challengeScenario}
              </p>

              <button
                type="button"
                onClick={() => {
                  soundFx.click(soundEnabled);
                  setShowChallengeHint((prev) => !prev);
                }}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold underline underline-offset-4 cursor-pointer"
                style={{ color: station.theme.accentHex }}
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>{showChallengeHint ? 'Ocultar pista del guía' : 'Ver pista para el equipo'}</span>
              </button>

              {showChallengeHint && (
                <p className="mt-2.5 text-sm text-stone-700 bg-white border border-stone-200 rounded-lg p-3">
                  <strong>Pista:</strong> {station.challengeHint}
                </p>
              )}
            </div>

            <form onSubmit={handleClaimStamp} className="space-y-5">
              <div>
                <p className="text-sm font-semibold text-stone-900 mb-2.5">
                  Lista de verificación del reto (marquen cada paso al completarlo en equipo):
                </p>
                <div className="space-y-2">
                  {station.challengeChecklist.map((step, idx) => {
                    const checked = Boolean(checkedSteps[idx]);
                    return (
                      <label
                        key={step}
                        className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                          checked
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                            : 'bg-white border-stone-200 text-stone-800 hover:border-stone-400'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => {
                            soundFx.click(soundEnabled);
                            setCheckedSteps((prev) => ({ ...prev, [idx]: !prev[idx] }));
                          }}
                          className="mt-0.5 w-4 h-4 accent-emerald-700"
                        />
                        <span className="text-sm">{step}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="challenge-response"
                  className="block text-sm font-semibold text-stone-900 mb-1.5"
                >
                  Bitácora de solución del equipo (se guardará en su Pasaporte):
                </label>
                <textarea
                  id="challenge-response"
                  rows={3}
                  value={challengeNote}
                  onChange={(e) => setChallengeNote(e.target.value)}
                  placeholder="Escriban aquí su hipótesis, invento, propuesta de negocio o estrategia administrativa..."
                  className="w-full px-4 py-3 bg-[#F8F7F4] border border-stone-300 rounded-xl text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-700"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <span className="text-xs text-stone-600">
                  {!gameDone
                    ? 'Tip: si aún no jugaron la dinámica de esta estación, pueden completarla en la pestaña 2 para sumar más puntos.'
                    : `Puntaje registrado en el juego: ${gameScore} pts`}
                </span>

                <button
                  type="submit"
                  disabled={!allChecklistChecked || !challengeNote.trim()}
                  className={`inline-flex items-center gap-2 px-6 py-3 min-h-11 text-sm font-semibold rounded-xl transition-colors cursor-pointer disabled:bg-stone-200 disabled:border-stone-200 disabled:text-stone-500 disabled:cursor-not-allowed ${station.theme.buttonBg} ${station.theme.buttonHover}`}
                >
                  <Award className="w-4 h-4" />
                  <span>
                    {isCompleted ? 'Actualizar solución y sello' : `Reclamar ${station.stampTitle}`}
                  </span>
                </button>
              </div>
            </form>
          </div>

          {/* Stamp Earned & Bridge to Next Station */}
          {isCompleted && (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              className="relative overflow-hidden bg-gradient-to-r from-emerald-100 via-amber-100 via-sky-100 to-pink-100 border border-emerald-300 text-emerald-950 rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-sm"
            >
              {/* Decorative animated pastel confetti burst */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                {[
                  { left: '8%', color: '#34D399', delay: 0 },
                  { left: '18%', color: '#FBBF24', delay: 0.1 },
                  { left: '32%', color: '#38BDF8', delay: 0.2 },
                  { left: '54%', color: '#FB923C', delay: 0.15 },
                  { left: '72%', color: '#F472B6', delay: 0.05 },
                  { left: '88%', color: '#A78BFA', delay: 0.25 },
                ].map((piece, i) => (
                  <motion.span
                    key={i}
                    initial={{ y: -12, opacity: 0, rotate: 0 }}
                    animate={{ y: [0, 18, 8], opacity: [0.9, 0.9, 0.5], rotate: [0, 45, 90] }}
                    transition={{ duration: 2.4, repeat: Infinity, repeatType: 'reverse', delay: piece.delay }}
                    className="absolute top-3 w-3 h-3 rounded-sm"
                    style={{ left: piece.left, backgroundColor: piece.color }}
                  />
                ))}
              </div>

              <div className="relative z-10 space-y-2 max-w-2xl">
                <p className="text-xs font-bold text-emerald-800">
                  ¡Estación {station.id} Superada! · {station.stampTitle} estampado en tu pasaporte
                </p>
                <h3 className="font-display text-2xl font-bold text-stone-950">
                  «{station.stampMotto}»
                </h3>
                <p className="text-sm text-emerald-950/90 leading-relaxed">
                  <strong>Conexión con el recorrido:</strong> {station.connectionToNext}
                </p>
              </div>

              <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
                {hasSurpriseAfter && !surpriseAnswered && (
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => onOpenSurprise(station.id)}
                    className="inline-flex items-center gap-2 px-4 py-3 min-h-11 bg-gradient-to-r from-amber-200 to-rose-200 hover:from-amber-300 hover:to-rose-300 border border-amber-300 text-amber-950 text-sm font-bold rounded-xl transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Abrir Pregunta Sorpresa (+50 pts)</span>
                  </motion.button>
                )}

                {station.id < 5 ? (
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => onGoToNextStation((station.id + 1) as StationId)}
                    className="inline-flex items-center gap-2 px-5 py-3 min-h-11 bg-white hover:bg-emerald-50 border border-emerald-300 text-emerald-950 text-sm font-bold rounded-xl transition-colors cursor-pointer"
                  >
                    <span>Cruzar al Portal {station.id + 1}</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                ) : (
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={onOpenPassport}
                    className="inline-flex items-center gap-2 px-5 py-3 min-h-11 bg-white hover:bg-amber-50 border border-amber-300 text-amber-950 text-sm font-bold rounded-xl transition-colors cursor-pointer"
                  >
                    <Award className="w-4 h-4" />
                    <span>Ver Pasaporte Completo</span>
                  </motion.button>
                )}

                {allCompleted && onOpenFinale && (
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={onOpenFinale}
                    className="inline-flex items-center gap-2 px-5 py-3 min-h-11 bg-violet-200 hover:bg-violet-300 border border-violet-300 text-violet-950 text-sm font-bold rounded-xl transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Felicidades, reflexión y curiosidades</span>
                  </motion.button>
                )}
              </div>
            </motion.div>
          )}
        </motion.div>
      )}
      </AnimatePresence>
    </section>
  );
};
