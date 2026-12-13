import React, { useState } from 'react';
import { Award, Bookmark, Check, Compass, RotateCcw, Sparkles, X } from 'lucide-react';
import { motion } from 'motion/react';
import { ExpeditionState } from '../types/mission';

interface CuriosityTopic {
  id: string;
  category: string;
  title: string;
  hook: string;
  questionToExplore: string;
  cardClass: string;
  accentColor: string;
}

const CURIOSITY_TOPICS: CuriosityTopic[] = [
  {
    id: 'cur-biomimesis',
    category: 'Ciencia y Naturaleza',
    title: 'Biomímesis: inventos inspirados en seres vivos',
    hook: 'El tren bala japonés redujo su ruido copiando el pico aerodinámico del martín pescador.',
    questionToExplore: '¿Qué problema técnico actual podría resolverse observando plantas o animales?',
    cardClass: 'bg-gradient-to-br from-emerald-50 to-teal-100/70 border-emerald-300',
    accentColor: '#0F766E',
  },
  {
    id: 'cur-serendipia',
    category: 'Investigación',
    title: 'Serendipia: accidentes que cambiaron el mundo',
    hook: 'La penicilina, los rayos X y el velcro nacieron cuando alguien investigó un resultado inesperado.',
    questionToExplore: '¿Qué error aparente en tu vida diaria podría esconder una gran oportunidad?',
    cardClass: 'bg-gradient-to-br from-amber-50 to-yellow-100/70 border-amber-300',
    accentColor: '#B45309',
  },
  {
    id: 'cur-ia-oficios',
    category: 'Tecnología',
    title: 'Inteligencia artificial en oficios cotidianos',
    hook: 'Desde panaderías que predicen la demanda diaria hasta médicos que detectan enfermedades antes.',
    questionToExplore: '¿Cómo podría una herramienta digital liberar tiempo creativo en una profesión tradicional?',
    cardClass: 'bg-gradient-to-br from-sky-50 to-indigo-100/70 border-sky-300',
    accentColor: '#1D4ED8',
  },
  {
    id: 'cur-efecto-ducha',
    category: 'Generar Ideas',
    title: 'El “efecto ducha” y la incubación creativa',
    hook: 'El cerebro conecta ideas lejanas justo cuando descansas de pensar en el problema.',
    questionToExplore: '¿Qué actividades cotidianas despiertan tus mejores ocurrencias?',
    cardClass: 'bg-gradient-to-br from-orange-50 to-rose-100/70 border-orange-300',
    accentColor: '#C2410C',
  },
  {
    id: 'cur-economia-circular',
    category: 'Gestión Empresarial',
    title: 'Economía circular: cero desperdicio rentable',
    hook: 'Empresas industriales ya transforman residuos de una fábrica en materia prima para otra.',
    questionToExplore: '¿Qué residuo de tu barrio o empresa podría convertirse en un nuevo producto?',
    cardClass: 'bg-gradient-to-br from-pink-50 to-fuchsia-100/70 border-pink-300',
    accentColor: '#9F1239',
  },
  {
    id: 'cur-pioneras',
    category: 'Historia de la Ciencia',
    title: 'Pioneras ocultas de la ciencia y tecnología',
    hook: 'Hedy Lamarr ayudó a idear el salto de frecuencias que hoy hace posible el Wi-Fi y Bluetooth.',
    questionToExplore: '¿Qué otras mentes curiosas de la historia merecen ser más conocidas?',
    cardClass: 'bg-gradient-to-br from-violet-50 to-purple-100/70 border-violet-300',
    accentColor: '#6D28D9',
  },
];

interface MissionFinaleModalProps {
  isOpen: boolean;
  onClose: () => void;
  expedition: ExpeditionState;
  totalPoints: number;
  onOpenPassport: () => void;
  onResetExpedition: () => void;
}

export const MissionFinaleModal: React.FC<MissionFinaleModalProps> = ({
  isOpen,
  onClose,
  expedition,
  totalPoints,
  onOpenPassport,
  onResetExpedition,
}) => {
  const [savedTopics, setSavedTopics] = useState<Record<string, boolean>>({});
  const [confirmReset, setConfirmReset] = useState(false);

  if (!isOpen) return null;

  const toggleTopic = (id: string) => {
    setSavedTopics((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const chosenCount = Object.values(savedTopics).filter(Boolean).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-violet-950/50 backdrop-blur-xs p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="finale-title"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.28 }}
        className="bg-[#FDFBFF] border border-violet-300 rounded-3xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl"
      >
        {/* Rainbow-Pastel Celebration Header */}
        <div className="h-2.5 w-full bg-gradient-to-r from-emerald-300 via-amber-300 via-sky-300 via-orange-300 to-pink-300" />
        <div className="bg-gradient-to-r from-emerald-100 via-amber-100 via-sky-100 to-pink-100 border-b border-violet-200 px-6 sm:px-8 py-6 flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/90 border border-amber-300 flex items-center justify-center shrink-0 shadow-xs">
              <Award className="w-6 h-6 text-amber-700" />
            </div>
            <div>
              <p className="text-xs font-bold text-violet-900 uppercase tracking-wider">
                Recordatorio de Logro · 5 de 5 Estaciones Completadas
              </p>
              <h2 id="finale-title" className="font-display text-2xl sm:text-3xl font-bold text-stone-950 mt-0.5">
                ¡Felicidades, {expedition.teamName || 'Equipo Pionero'}!
              </h2>
              <p className="text-sm font-semibold text-stone-700 mt-1">
                Han conquistado los 5 sellos del recorrido con{' '}
                <span className="font-mono tabular-nums text-violet-950">{totalPoints} puntos</span> acumulados.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-stone-700 hover:text-stone-950 hover:bg-white/60 rounded-xl cursor-pointer"
            aria-label="Cerrar mensaje final"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-7">
          {/* Reflection Block */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-violet-50 via-pink-50/70 to-amber-50/70 border border-violet-200 space-y-3">
            <div className="flex items-center gap-2 text-violet-900 font-bold text-sm">
              <Compass className="w-4 h-4 text-violet-700" />
              <span>Reflexión del viaje a través del tiempo</span>
            </div>
            <p className="text-sm sm:text-base text-stone-800 leading-relaxed">
              Recuerden este aprendizaje cada vez que enfrenten un nuevo reto: todo gran cambio
              empieza con una pregunta honesta. La <strong>ciencia</strong> nos enseña a observar
              sin prejuicios; la <strong>investigación</strong> nos da método para hallar evidencias;
              la <strong>tecnología</strong> multiplica nuestras capacidades; la{' '}
              <strong>creatividad</strong> conecta lo que parecía imposible; y la{' '}
              <strong>gestión empresarial</strong> convierte esas ideas en soluciones reales que
              mejoran la vida de las personas.
            </p>
            <p className="text-sm font-semibold text-violet-950">
              El verdadero viaje no termina aquí: comienza con lo que decidan seguir explorando hoy.
            </p>
          </div>

          {/* Curiosity Invitation + Suggested Topics */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-rose-800">
                  <Sparkles className="w-4 h-4" />
                  <span>Invitación a seguir descubriendo</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-stone-950 mt-0.5">
                  ¿Qué curiosidad o tema te gustaría investigar ahora?
                </h3>
                <p className="text-sm text-stone-600 mt-0.5">
                  Elige uno o varios de estos temas fascinantes para explorarlos por tu cuenta o comentarlos en grupo:
                </p>
              </div>
              {chosenCount > 0 && (
                <span className="text-xs font-bold text-emerald-800 tabular-nums">
                  {chosenCount} tema(s) marcado(s) para investigar
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CURIOSITY_TOPICS.map((topic) => {
                const picked = Boolean(savedTopics[topic.id]);
                return (
                  <div
                    key={topic.id}
                    className={`p-4 rounded-2xl border flex flex-col justify-between transition-shadow ${topic.cardClass} ${
                      picked ? 'ring-2 ring-violet-400 shadow-sm' : ''
                    }`}
                  >
                    <div>
                      <span
                        className="text-[11px] font-bold"
                        style={{ color: topic.accentColor }}
                      >
                        {topic.category}
                      </span>
                      <h4 className="font-display text-base font-bold text-stone-950 mt-1 leading-snug">
                        {topic.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-stone-700 mt-2 leading-relaxed">
                        {topic.hook}
                      </p>
                      <p className="text-xs font-medium text-stone-800 mt-2.5 italic">
                        “{topic.questionToExplore}”
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleTopic(topic.id)}
                      className={`mt-4 w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 min-h-9 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        picked
                          ? 'bg-emerald-200 border-emerald-400 text-emerald-950'
                          : 'bg-white/90 hover:bg-white border-stone-300 text-stone-800'
                      }`}
                    >
                      {picked ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>¡Lo voy a investigar!</span>
                        </>
                      ) : (
                        <>
                          <Bookmark className="w-3.5 h-3.5" />
                          <span>Me da curiosidad</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="pt-4 border-t border-violet-200 flex flex-wrap items-center justify-between gap-4">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-rose-700 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Volver a jugar desde cero</span>
              </button>
            ) : (
              <div className="flex items-center gap-2 text-xs">
                <span className="text-rose-800 font-semibold">¿Reiniciar toda la expedición?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetExpedition();
                    setConfirmReset(false);
                  }}
                  className="px-2.5 py-1 bg-rose-200 text-rose-950 border border-rose-300 font-semibold rounded-md cursor-pointer"
                >
                  Sí, reiniciar
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-2.5 py-1 bg-stone-100 text-stone-800 font-semibold rounded-md cursor-pointer"
                >
                  Cancelar
                </button>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenPassport();
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-10 bg-amber-200 hover:bg-amber-300 border border-amber-300 text-amber-950 text-sm font-semibold rounded-xl cursor-pointer"
              >
                <Award className="w-4 h-4" />
                <span>Ver Pasaporte</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 min-h-10 bg-violet-200 hover:bg-violet-300 border border-violet-300 text-violet-950 text-sm font-bold rounded-xl cursor-pointer"
              >
                Seguir explorando
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
