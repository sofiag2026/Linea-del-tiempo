import React, { useState } from 'react';
import {
  CheckCircle2,
  Lock,
  ArrowRight,
  Compass,
  Clock,
  Users,
  Sparkles,
  Unlock,
  Dices,
  Award,
} from 'lucide-react';
import { motion } from 'motion/react';
import { StationData, StationId, ExpeditionState } from '../types/mission';

interface TimelineMapProps {
  stations: StationData[];
  expedition: ExpeditionState;
  allCompleted?: boolean;
  totalPoints?: number;
  onSelectStation: (id: StationId) => void;
  onToggleFreeMode: () => void;
  onOpenSurprise: (afterStation: StationId) => void;
  onClaimCuriosityBonus: (factId: string, points: number) => void;
  onOpenFinale?: () => void;
  onPrimaryAction?: () => void;
}

const CURIOSITY_WHEEL = [
  {
    id: 'cur-1',
    stationTag: 'Ciencia',
    colorClass: 'from-emerald-100 to-teal-100 border-emerald-300',
    fact: '¿Sabías que? El microondas se inventó por accidente cuando un ingeniero notó que un radar derritió una barra de chocolate en su bolsillo.',
  },
  {
    id: 'cur-2',
    stationTag: 'Investigación',
    colorClass: 'from-amber-100 to-yellow-100 border-amber-300',
    fact: 'Dato detective: En UX e investigación empresarial, hablar con apenas 5 usuarios reales permite detectar hasta el 85% de los problemas de un producto.',
  },
  {
    id: 'cur-3',
    stationTag: 'Tecnología',
    colorClass: 'from-sky-100 to-indigo-100 border-sky-300',
    fact: 'Salto del tiempo: Tu teléfono tiene millones de veces más memoria que la computadora que guió la misión Apolo 11 a la Luna.',
  },
  {
    id: 'cur-4',
    stationTag: 'Generar Ideas',
    colorClass: 'from-orange-100 to-rose-100 border-orange-300',
    fact: 'Chispa creativa: Las notas Post-it nacieron buscando un pegamento superfuerte... ¡que resultó ser débil y removible!',
  },
  {
    id: 'cur-5',
    stationTag: 'Gestión Empresarial',
    colorClass: 'from-pink-100 to-violet-100 border-pink-300',
    fact: 'Visión empresarial: Las compañías con equipos diversos e innovación transversal superan en rentabilidad a las que innovan en un solo departamento.',
  },
];

export const TimelineMap: React.FC<TimelineMapProps> = ({
  stations,
  expedition,
  allCompleted = false,
  totalPoints = 0,
  onSelectStation,
  onToggleFreeMode,
  onOpenSurprise,
  onClaimCuriosityBonus,
  onOpenFinale,
  onPrimaryAction,
}) => {
  const [failedImages, setFailedImages] = useState<Record<number, boolean>>({});
  const [wheelIdx, setWheelIdx] = useState<number>(0);
  const [wheelSpun, setWheelSpun] = useState(false);

  const completedCount = Object.keys(expedition.completed).length;
  const progressPct = Math.round((completedCount / stations.length) * 100);

  const isStationUnlocked = (id: StationId): boolean => {
    if (expedition.freeExploreMode) return true;
    if (id === 1) return true;
    const prevId = (id - 1) as StationId;
    return Boolean(expedition.completed[prevId]);
  };

  const getNextStationId = (): StationId => {
    for (const s of stations) {
      if (!expedition.completed[s.id]) return s.id;
    }
    return 5;
  };

  const activeTargetId = getNextStationId();

  const portalPastels: Record<number, string> = {
    1: 'bg-gradient-to-br from-emerald-200 to-teal-300 border-emerald-400 text-emerald-950',
    2: 'bg-gradient-to-br from-amber-200 to-yellow-300 border-amber-400 text-amber-950',
    3: 'bg-gradient-to-br from-sky-200 to-indigo-200 border-sky-400 text-sky-950',
    4: 'bg-gradient-to-br from-orange-200 to-rose-200 border-orange-400 text-orange-950',
    5: 'bg-gradient-to-br from-pink-200 to-fuchsia-200 border-pink-400 text-rose-950',
  };

  const progressSegmentColors: Record<number, string> = {
    1: 'bg-emerald-300',
    2: 'bg-amber-300',
    3: 'bg-sky-300',
    4: 'bg-orange-300',
    5: 'bg-pink-300',
  };

  const handleSpinWheel = () => {
    const nextIdx = (wheelIdx + 1) % CURIOSITY_WHEEL.length;
    setWheelIdx(nextIdx);
    setWheelSpun(true);
    onClaimCuriosityBonus(CURIOSITY_WHEEL[nextIdx].id, 15);
  };

  const currentFact = CURIOSITY_WHEEL[wheelIdx];

  return (
    <section id="timeline-map" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-16 xl:px-8 pb-16">
      {allCompleted && onOpenFinale && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 rounded-2xl border-2 border-violet-300 bg-gradient-to-r from-emerald-100 via-amber-100 via-sky-100 to-pink-100 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm"
        >
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-white/90 border border-amber-300 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-amber-700" />
            </div>
            <div>
              <p className="text-xs font-bold text-violet-900">
                ¡Misión Cumplida! · 5 de 5 sellos · {totalPoints} pts
              </p>
              <h3 className="font-display text-xl font-bold text-stone-950 mt-0.5">
                ¡Felicidades, {expedition.teamName || 'Equipo Pionero'}! Completaron todo el recorrido
              </h3>
              <p className="text-sm text-stone-700 mt-0.5">
                Abre tu recordatorio final con una reflexión del viaje y temas fascinantes para seguir investigando por curiosidad.
              </p>
            </div>
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenFinale}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-11 bg-violet-200 hover:bg-violet-300 border border-violet-300 text-violet-950 text-sm font-bold rounded-xl whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Ver Mensaje Final y Curiosidades</span>
          </motion.button>
        </motion.div>
      )}

      {/* Map Header Bar + Multicolor Progress Meter */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-violet-200/80">
        <div>
          <p className="text-xs font-semibold text-violet-800">
            Línea del Tiempo Interactiva · Progreso {completedCount} de {stations.length} sellos ({progressPct}%)
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-violet-950 mt-1 text-balance">
            Recorrido por las Cinco Estaciones
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onToggleFreeMode}
            className={`inline-flex items-center gap-2 px-3.5 py-2 min-h-10 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              expedition.freeExploreMode
                ? 'bg-amber-200 border-amber-300 text-amber-950'
                : 'bg-white/90 border-violet-200 text-violet-950 hover:bg-violet-50'
            }`}
          >
            {expedition.freeExploreMode ? (
              <>
                <Unlock className="w-3.5 h-3.5" />
                <span>Modo libre: todos los portales abiertos</span>
              </>
            ) : (
              <>
                <Lock className="w-3.5 h-3.5" />
                <span>Orden cronológico activo</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Colorful Segmented Energy Bar */}
      <div className="mt-5 grid grid-cols-5 gap-2">
        {stations.map((s) => {
          const done = Boolean(expedition.completed[s.id]);
          const isCurrent = s.id === activeTargetId && !done;
          return (
            <div key={s.id} className="space-y-1">
              <div className="h-2.5 w-full rounded-full bg-violet-100 overflow-hidden border border-violet-200/70">
                <div
                  className={`h-full transition-all duration-500 ${
                    done
                      ? progressSegmentColors[s.id]
                      : isCurrent
                      ? `${progressSegmentColors[s.id]} opacity-50 w-1/2`
                      : 'w-0'
                  }`}
                  style={{ width: done ? '100%' : isCurrent ? '50%' : '0%' }}
                />
              </div>
              <p className="text-[11px] font-medium text-stone-600 truncate">
                {s.id}. {s.shortTitle}
              </p>
            </div>
          );
        })}
      </div>

      {/* Interactive Fun Fact / Curiosity Spinner */}
      <div className={`mt-6 rounded-2xl border p-4 sm:p-5 bg-gradient-to-r ${currentFact.colorClass} flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs`}>
        <div className="space-y-1">
          <p className="text-xs font-bold text-stone-800">
            Ruleta de Energía Curiosa · Tema: {currentFact.stationTag}
          </p>
          <p className="text-sm text-stone-900 font-medium leading-relaxed">
            {wheelSpun
              ? currentFact.fact
              : '¡Giren la ruleta antes de iniciar su próxima misión para descubrir un dato curioso y ganar +15 pts extra en el pasaporte!'}
          </p>
        </div>

        <motion.button
          type="button"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          onClick={handleSpinWheel}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 min-h-10 bg-white hover:bg-violet-50 border border-stone-300 text-stone-900 text-xs sm:text-sm font-bold rounded-xl shadow-xs whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Dices className="w-4 h-4 text-violet-700" />
          <span>{wheelSpun ? 'Otro dato curioso' : 'Girar ruleta (+15 pts)'}</span>
        </motion.button>
      </div>

      {/* Visual Rainbow Winding Portal Track (Desktop) */}
      <div className="hidden lg:block relative my-8 bg-gradient-to-r from-[#ECFDF5] via-[#FEF9C3] via-[#E0F2FE] to-[#FDF2F8] border border-violet-200/90 rounded-2xl p-6 overflow-hidden shadow-sm">
        <div className="flex items-center justify-between text-xs font-semibold text-violet-950/75 mb-4">
          <span>Ruta Multicolor del Conocimiento</span>
          <span>Haz clic en un portal disponible para viajar en el tiempo</span>
        </div>

        <div className="relative">
          {/* Rainbow-pastel animated dashed path behind nodes */}
          <svg
            viewBox="0 0 1000 110"
            className="w-full h-24 pointer-events-none"
            aria-hidden="true"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="rainbowPastelPath" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#34D399" />
                <stop offset="25%" stopColor="#FBBF24" />
                <stop offset="50%" stopColor="#38BDF8" />
                <stop offset="75%" stopColor="#FB923C" />
                <stop offset="100%" stopColor="#F472B6" />
              </linearGradient>
            </defs>
            <path
              d="M 60 55 C 160 15, 220 95, 300 55 C 380 15, 440 95, 500 55 C 580 15, 640 95, 700 55 C 780 15, 860 95, 940 55"
              fill="none"
              stroke="url(#rainbowPastelPath)"
              strokeOpacity="0.35"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <path
              d="M 60 55 C 160 15, 220 95, 300 55 C 380 15, 440 95, 500 55 C 580 15, 640 95, 700 55 C 780 15, 860 95, 940 55"
              fill="none"
              stroke="url(#rainbowPastelPath)"
              strokeWidth="3"
              strokeDasharray="9 8"
              strokeLinecap="round"
              className="animate-path-flow"
            />
          </svg>

          {/* 5 Portal Nodes aligned along the route */}
          <div className="grid grid-cols-5 gap-3 -mt-20 relative z-10">
            {stations.map((station) => {
              const unlocked = isStationUnlocked(station.id);
              const done = Boolean(expedition.completed[station.id]);
              const isCurrent = station.id === activeTargetId && !done;

              return (
                <div key={station.id} className="flex flex-col items-center text-center">
                  <motion.button
                    type="button"
                    disabled={!unlocked}
                    whileHover={unlocked ? { scale: 1.1 } : undefined}
                    whileTap={unlocked ? { scale: 0.95 } : undefined}
                    onClick={() => onSelectStation(station.id)}
                    className={`w-14 h-14 rounded-full flex items-center justify-center font-display font-bold text-lg border-2 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                      done
                        ? 'bg-gradient-to-br from-emerald-200 to-teal-200 border-emerald-400 text-emerald-950 shadow-sm'
                        : isCurrent
                        ? `${portalPastels[station.id]} shadow-md`
                        : unlocked
                        ? 'bg-white border-violet-300 text-violet-950'
                        : 'bg-stone-100 border-stone-200 text-stone-400'
                    }`}
                    aria-label={`Ir a ${station.name}`}
                  >
                    {done ? <CheckCircle2 className="w-6 h-6" /> : station.id}
                  </motion.button>
                  <span className="mt-2.5 text-xs font-bold text-violet-950 leading-tight">
                    {station.shortTitle}
                  </span>
                  <span className="text-[11px] text-violet-800/80 mt-0.5">{station.theme.portalLabel}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Station Cards & Portal Connectors */}
      <div className="mt-8 space-y-6">
        {stations.map((station, index) => {
          const unlocked = isStationUnlocked(station.id);
          const record = expedition.completed[station.id];
          const isCurrent = station.id === activeTargetId && !record;
          const surprise = index < 4 ? `surp-${station.id}` : null;
          const surpriseAnswered = surprise ? Boolean(expedition.answeredSurprises[surprise]) : false;

          return (
            <React.Fragment key={station.id}>
              <motion.article
                whileHover={unlocked ? { y: -3 } : undefined}
                transition={{ duration: 0.18 }}
                className={`rounded-2xl border transition-shadow overflow-hidden ${station.theme.cardBg} ${
                  isCurrent
                    ? `${station.theme.accentBorder} ring-2 ring-violet-300 shadow-md`
                    : unlocked
                    ? `${station.theme.accentBorder} shadow-xs`
                    : 'border-stone-200 opacity-85'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Station Illustrated Scene */}
                  <div className="lg:col-span-4 relative bg-violet-100/50 min-h-[210px]">
                    {!failedImages[station.id] ? (
                      <img
                        src={station.imageSrc}
                        alt={station.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [station.id]: true }))
                        }
                        className={`w-full h-full object-cover lg:h-full ${
                          !unlocked ? 'grayscale-[45%]' : ''
                        }`}
                      />
                    ) : (
                      <div
                        className={`w-full h-full min-h-[210px] flex flex-col items-center justify-center p-6 ${station.theme.headerBg} ${station.theme.accentText}`}
                      >
                        <Compass className="w-10 h-10 mb-2 opacity-90" />
                        <span className="font-display text-lg font-semibold">
                          {station.portalName}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Station Content */}
                  <div className="lg:col-span-8 p-6 sm:p-7 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-700">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className="font-bold"
                            style={{ color: station.theme.accentHex }}
                          >
                            {station.theme.portalLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{station.eraLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                            {station.estimatedMinutes} min
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            <Users className="w-3.5 h-3.5" aria-hidden="true" />
                            {station.teamRole}
                          </span>
                        </div>

                        <span className="font-bold text-stone-900">
                          {record
                            ? `Sello obtenido · ${record.gameScore} pts`
                            : unlocked
                            ? isCurrent
                              ? '¡Estación lista para jugar!'
                              : 'Disponible'
                            : 'Bloqueada'}
                        </span>
                      </div>

                      <h3 className="font-display text-2xl font-bold text-stone-950 mt-2">
                        {station.name}
                      </h3>
                      <p className="text-sm font-semibold text-stone-700 mt-0.5">
                        {station.portalName} — Juego: {station.gameTitle}
                      </p>

                      <p className="mt-3 text-sm sm:text-base text-stone-700 leading-relaxed">
                        {station.missionBrief}
                      </p>
                    </div>

                    <div className={`mt-6 pt-4 border-t ${station.theme.accentBorder} flex flex-wrap items-center justify-between gap-4`}>
                      <div className="text-xs text-stone-700">
                        <span className="font-semibold text-stone-900">Recompensa: </span>
                        {station.stampTitle} («{station.stampMotto}»)
                      </div>

                      <motion.button
                        type="button"
                        disabled={!unlocked}
                        whileHover={unlocked ? { scale: 1.03 } : undefined}
                        whileTap={unlocked ? { scale: 0.97 } : undefined}
                        onClick={() => onSelectStation(station.id)}
                        className={`inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-10 rounded-xl text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed ${
                          !unlocked
                            ? 'bg-stone-200 text-stone-500'
                            : record
                            ? 'bg-gradient-to-r from-violet-200 to-pink-200 hover:from-violet-300 hover:to-pink-300 border border-violet-300 text-violet-950'
                            : `${station.theme.buttonBg} ${station.theme.buttonHover}`
                        }`}
                      >
                        {!unlocked ? (
                          <>
                            <Lock className="w-4 h-4" />
                            <span>Completa la estación {station.id - 1}</span>
                          </>
                        ) : record ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Volver a explorar</span>
                          </>
                        ) : (
                          <>
                            <span>¡Entrar a la estación!</span>
                            <ArrowRight className="w-4 h-4" />
                          </>
                        )}
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.article>

              {/* Evolutionary Bridge & Surprise Portal between stations */}
              {index < stations.length - 1 && (
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-5 py-3.5 bg-gradient-to-r from-violet-100/80 via-rose-100/70 to-amber-100/80 border border-violet-200 rounded-xl">
                  <div className="flex items-start sm:items-center gap-3 text-xs sm:text-sm text-stone-800">
                    <ArrowRight className="w-4 h-4 text-violet-700 shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
                    <span>
                      <strong className="text-violet-950">Conexión evolutiva:</strong>{' '}
                      {station.connectionToNext}
                    </span>
                  </div>

                  {record && surprise && (
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => onOpenSurprise(station.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 min-h-9 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        surpriseAnswered
                          ? 'bg-white border border-violet-200 text-violet-900 hover:bg-violet-50'
                          : 'bg-gradient-to-r from-amber-200 to-rose-200 hover:from-amber-300 hover:to-rose-300 border border-amber-300 text-amber-950'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {surpriseAnswered ? 'Pregunta sorpresa superada' : 'Abrir Pregunta Sorpresa (+50 pts)'}
                      </span>
                    </motion.button>
                  )}
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Bottom Route Action Bar */}
      <div className="mt-8 p-5 sm:p-6 rounded-2xl border border-violet-200/90 bg-white/95 flex flex-wrap items-center justify-between gap-4 shadow-xs">
        <div>
          <p className="text-xs font-bold text-violet-900">
            {allCompleted
              ? '¡Recorrido completado al 100%!'
              : expedition.hasStarted
              ? `Siguiente parada disponible: Estación ${activeTargetId}`
              : '¿Listos para comenzar el recorrido?'}
          </p>
          <p className="text-sm text-stone-700 mt-0.5">
            {allCompleted
              ? 'Revisa tu mensaje final de felicitación, la reflexión del viaje y los temas curiosos.'
              : 'Avanza directamente hacia tu próxima estación en la línea del tiempo.'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (allCompleted && onOpenFinale) {
              onOpenFinale();
            } else if (onPrimaryAction) {
              onPrimaryAction();
            } else {
              onSelectStation(activeTargetId);
            }
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 min-h-10 text-xs sm:text-sm font-semibold text-violet-950 bg-violet-200 hover:bg-violet-300 border border-violet-300 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2"
        >
          <span>
            {allCompleted
              ? 'Ver Felicidades y Curiosidades'
              : expedition.hasStarted
              ? 'Continuar Ruta'
              : 'Iniciar Misión'}
          </span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};
