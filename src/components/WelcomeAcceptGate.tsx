import React from 'react';
import {
  Compass,
  Target,
  Sparkles,
  CheckCircle2,
  FlaskConical,
  Search,
  Cpu,
  Lightbulb,
  Newspaper,
  ArrowRight,
} from 'lucide-react';
import { motion } from 'motion/react';
import { STATIONS } from '../data/stationsData';
import { StationId } from '../types/mission';

interface WelcomeAcceptGateProps {
  onAcceptGame: () => void;
  onOpenGuide: () => void;
}

const STATION_ICONS: Record<StationId, React.ComponentType<{ className?: string }>> = {
  1: FlaskConical,
  2: Search,
  3: Cpu,
  4: Lightbulb,
  5: Newspaper,
};

export const WelcomeAcceptGate: React.FC<WelcomeAcceptGateProps> = ({
  onAcceptGame,
  onOpenGuide,
}) => {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-16 xl:px-8 pt-8 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="bg-gradient-to-br from-white via-[#FDF4FF] to-[#ECFDF5] border border-violet-300/90 rounded-3xl overflow-hidden shadow-md"
      >
        {/* Rainbow-Pastel Header Strip */}
        <div className="h-2.5 w-full bg-gradient-to-r from-emerald-300 via-amber-300 via-sky-300 via-orange-300 to-pink-300" />

        {/* Top Encabezado: Aceptar Juego */}
        <div className="bg-gradient-to-r from-violet-100/90 via-pink-100/80 to-amber-100/85 border-b border-violet-200/80 px-6 sm:px-10 py-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-white/90 border border-violet-200 flex items-center justify-center shrink-0">
              <Compass className="w-5 h-5 text-violet-800" />
            </span>
            <div>
              <p className="text-xs font-bold text-violet-800 uppercase tracking-wider">
                Aceptar juego
              </p>
              <p className="text-sm font-semibold text-stone-800">
                Misión del conocimiento: un viaje a través del tiempo
              </p>
            </div>
          </div>

          <span className="text-xs font-semibold text-violet-900/80">
            5 Estaciones · Aventura en equipo · Sellos y retos
          </span>
        </div>

        {/* Main Welcome Content */}
        <div className="p-6 sm:p-10 space-y-8">
          <div className="max-w-3xl">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-violet-950 leading-[1.12] tracking-tight text-balance">
              ¿Estás listo para empezar esta aventura?
            </h1>
            <p className="mt-3 text-base sm:text-lg text-stone-700 leading-relaxed">
              Antes de cruzar el primer portal y comenzar con las misiones, conoce en qué consiste
              este recorrido interactivo y qué lograrás junto a tu equipo.
            </p>
          </div>

          {/* What it's about + Purpose of the dynamic */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-6 rounded-2xl bg-gradient-to-br from-sky-50/90 to-indigo-50/80 border border-sky-200 space-y-2.5">
              <div className="flex items-center gap-2 text-sky-900 font-bold text-sm">
                <Sparkles className="w-4 h-4 text-sky-700" />
                <span>¿De qué se trata?</span>
              </div>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                Es una <strong>línea del tiempo gamificada por 5 estaciones</strong> donde tú y tu
                equipo dejan de ser espectadores para convertirse en exploradores. En cada estación
                jugarán dinámicas rápidas —verdadero o falso, detectives con pistas, emparejamiento
                tecnológico, fábrica de ideas contrarreloj y periodismo empresarial— para conquistar
                los <strong>5 sellos de su Pasaporte</strong>.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-50/90 to-teal-50/80 border border-emerald-200 space-y-2.5">
              <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
                <Target className="w-4 h-4 text-emerald-700" />
                <span>¿Qué propósito tiene la dinámica?</span>
              </div>
              <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                Aprender de forma entretenida y participativa cómo evoluciona el conocimiento en la
                vida real: desde observar fenómenos con la <strong>ciencia</strong> y comprobarlos
                mediante la <strong>investigación</strong>, hasta transformarlos en{' '}
                <strong>tecnología</strong>, <strong>ideas creativas</strong> y estrategias de{' '}
                <strong>gestión empresarial</strong> aplicables a proyectos reales.
              </p>
            </div>
          </div>

          {/* 5-Station Pastel Route Preview */}
          <div>
            <p className="text-xs font-bold text-violet-900/80 mb-3">
              Las cinco paradas que te esperan al aceptar el juego:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {STATIONS.map((station) => {
                const Icon = STATION_ICONS[station.id];
                return (
                  <div
                    key={station.id}
                    className={`p-4 rounded-2xl border ${station.theme.cardBg} ${station.theme.accentBorder}`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-8 h-8 rounded-lg flex items-center justify-center border ${station.theme.headerBg} ${station.theme.accentBorder} ${station.theme.accentText}`}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <span className="text-xs font-bold" style={{ color: station.theme.accentHex }}>
                        {station.theme.portalLabel}
                      </span>
                    </div>
                    <p className="font-display text-sm font-bold text-stone-950 mt-2.5">
                      {station.shortTitle}
                    </p>
                    <p className="text-xs text-stone-600 mt-0.5">{station.gameTitle}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Accept Game Action Footer */}
          <div className="pt-4 border-t border-violet-200/80 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-stone-600">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
              <span>Incluye cronómetros, pistas, preguntas sorpresa y pasaporte de progreso.</span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenGuide}
                className="px-4 py-3 min-h-11 bg-white hover:bg-violet-50 border border-violet-200 text-violet-950 text-sm font-semibold rounded-xl transition-colors cursor-pointer"
              >
                Ver reglas antes de entrar
              </button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onAcceptGame}
                className="inline-flex items-center gap-2 px-7 py-3.5 min-h-12 bg-gradient-to-r from-rose-300 via-pink-200 to-amber-200 hover:from-rose-400 hover:to-amber-300 border border-rose-300 text-rose-950 text-base font-bold rounded-2xl shadow-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2"
              >
                <span>Aceptar juego</span>
                <ArrowRight className="w-5 h-5" />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
