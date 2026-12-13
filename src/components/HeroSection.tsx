import React, { useState } from 'react';
import {
  Compass,
  Telescope,
  Cog,
  Lightbulb,
  ArrowRight,
  Volume2,
  VolumeX,
  FlaskConical,
  Search,
  Cpu,
  Newspaper,
  Lock,
  CheckCircle2,
  Rocket,
} from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_IMAGE, STATIONS } from '../data/stationsData';
import { ExpeditionState, StationId } from '../types/mission';

interface HeroSectionProps {
  expedition: ExpeditionState;
  onStartMission: (teamName: string, badge: ExpeditionState['explorerBadge']) => void;
  onSelectStation: (id: StationId) => void;
  onToggleSound: () => void;
  onOpenGuide: () => void;
}

const BADGE_OPTIONS: Array<{
  id: ExpeditionState['explorerBadge'];
  label: string;
  colorClass: string;
  Icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'brújula', label: 'Brújula', colorClass: 'bg-emerald-200 border-emerald-400 text-emerald-950', Icon: Compass },
  { id: 'telescopio', label: 'Observador', colorClass: 'bg-amber-200 border-amber-400 text-amber-950', Icon: Telescope },
  { id: 'engranaje', label: 'Inventor', colorClass: 'bg-sky-200 border-sky-400 text-sky-950', Icon: Cog },
  { id: 'bombilla', label: 'Creativo', colorClass: 'bg-pink-200 border-pink-400 text-rose-950', Icon: Lightbulb },
];

const STATION_ICONS: Record<StationId, React.ComponentType<{ className?: string }>> = {
  1: FlaskConical,
  2: Search,
  3: Cpu,
  4: Lightbulb,
  5: Newspaper,
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  expedition,
  onStartMission,
  onSelectStation,
  onToggleSound,
  onOpenGuide,
}) => {
  const [nameInput, setNameInput] = useState(expedition.teamName);
  const [selectedBadge, setSelectedBadge] = useState<ExpeditionState['explorerBadge']>(
    expedition.explorerBadge
  );
  const [imgError, setImgError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStartMission(nameInput.trim() || 'Equipo Pionero', selectedBadge);
  };

  const isUnlocked = (id: StationId) => {
    if (expedition.freeExploreMode || id === 1) return true;
    return Boolean(expedition.completed[(id - 1) as StationId]);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-16 xl:px-8 pt-8 pb-10 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Left: Colorful Mission Launch Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="lg:col-span-6 relative flex flex-col justify-between bg-gradient-to-br from-white via-[#FDF4FF] to-[#FFF4ED] border border-violet-300/80 rounded-2xl overflow-hidden shadow-sm"
        >
          {/* Rainbow-Pastel Top Strip */}
          <div className="h-2 w-full bg-gradient-to-r from-emerald-300 via-amber-300 via-sky-300 via-orange-300 to-pink-300" />

          <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 text-xs font-semibold text-violet-900/80 mb-4">
                <span>Expedición Cronológica · 5 Estaciones · 70 min</span>
                <button
                  type="button"
                  onClick={onToggleSound}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-violet-100 hover:bg-violet-200 rounded-lg text-violet-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  aria-label={expedition.soundEnabled ? 'Silenciar efectos' : 'Activar efectos de sonido'}
                >
                  {expedition.soundEnabled ? (
                    <>
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Sonido activo</span>
                    </>
                  ) : (
                    <>
                      <VolumeX className="w-3.5 h-3.5" />
                      <span>En silencio</span>
                    </>
                  )}
                </button>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-violet-950 leading-[1.12] tracking-tight text-balance">
                Misión del conocimiento: un viaje a través del tiempo
              </h1>

              <p className="mt-4 text-base text-stone-700 leading-relaxed max-w-xl">
                ¡Activen su pasaporte de exploradores! Superen juegos contrarreloj, resuelvan
                enigmas en equipo y conquisten los cinco portales de color para descubrir cómo la
                ciencia impulsa la innovación empresarial.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 pt-6 border-t border-violet-200/80 space-y-4">
              <div>
                <label htmlFor="team-name" className="block text-sm font-semibold text-violet-950 mb-1.5">
                  Nombre del jugador o equipo explorador
                </label>
                <input
                  id="team-name"
                  type="text"
                  maxLength={40}
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Ej. Los Crononautas del Saber"
                  className="w-full px-3.5 py-2.5 min-h-11 bg-white border border-violet-200 rounded-xl text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-400"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-violet-900/85 mb-2">
                  Elige el emblema de tu Pasaporte
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {BADGE_OPTIONS.map(({ id, label, colorClass, Icon }) => {
                    const active = selectedBadge === id;
                    return (
                      <motion.button
                        key={id}
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setSelectedBadge(id)}
                        className={`flex items-center justify-center gap-1.5 px-3 py-2 min-h-10 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? `${colorClass} shadow-xs`
                            : 'bg-white/90 text-stone-700 border-violet-200 hover:bg-violet-50'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span>{label}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-11 bg-gradient-to-r from-rose-300 via-pink-200 to-amber-200 hover:from-rose-400 hover:to-amber-300 border border-rose-300 text-rose-950 text-sm font-bold rounded-xl shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 focus-visible:ring-offset-2"
                >
                  <Rocket className="w-4 h-4" />
                  <span>{expedition.hasStarted ? '¡Continuar aventura!' : '¡Despegar a la misión!'}</span>
                  <ArrowRight className="w-4 h-4" />
                </motion.button>

                <button
                  type="button"
                  onClick={onOpenGuide}
                  className="inline-flex items-center justify-center px-4 py-3 min-h-11 bg-sky-100 hover:bg-sky-200 border border-sky-300 text-sky-950 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Ver reglas y materiales
                </button>
              </div>
            </form>
          </div>
        </motion.div>

        {/* Right: Panoramic illustrated expedition portal */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-violet-300/80 bg-indigo-950 min-h-[300px] shadow-sm"
        >
          {!imgError ? (
            <img
              src={HERO_IMAGE}
              alt="Mapa ilustrado de la línea del tiempo con brújula dorada, astrolabio y portales iluminados"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover lg:h-full"
            />
          ) : (
            <div className="w-full h-full min-h-[320px] bg-gradient-to-br from-violet-200 via-rose-100 to-emerald-100 flex flex-col items-center justify-center p-8 text-center text-violet-950">
              <Compass className="w-14 h-14 mb-4 text-violet-700" />
              <p className="font-display text-2xl font-semibold">Mapa del Tiempo</p>
              <p className="text-sm text-violet-900/80 mt-1">Cinco portales cronológicos de aprendizaje</p>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-indigo-950/90 via-indigo-950/50 to-transparent p-5 sm:p-6">
            <p className="text-xs font-semibold text-amber-200">
              Aventura interactiva · Desafíos por equipos · Pasaporte de sellos
            </p>
            <p className="text-sm sm:text-base font-bold text-white mt-0.5">
              De la observación científica al liderazgo empresarial en 5 portales
            </p>
          </div>
        </motion.div>
      </div>

      {/* Colorful Quick-Launch Dock for the 5 Missions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {STATIONS.map((station, idx) => {
          const unlocked = isUnlocked(station.id);
          const done = Boolean(expedition.completed[station.id]);
          const Icon = STATION_ICONS[station.id];

          return (
            <motion.button
              key={station.id}
              type="button"
              disabled={!unlocked}
              whileHover={unlocked ? { y: -4, scale: 1.015 } : undefined}
              whileTap={unlocked ? { scale: 0.98 } : undefined}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: idx * 0.05 }}
              onClick={() => onSelectStation(station.id)}
              className={`text-left p-4 rounded-2xl border transition-shadow cursor-pointer disabled:cursor-not-allowed ${station.theme.cardBg} ${station.theme.accentBorder} ${
                unlocked ? 'hover:shadow-md' : 'opacity-65'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`w-9 h-9 rounded-xl flex items-center justify-center border ${station.theme.headerBg} ${station.theme.accentBorder} ${station.theme.accentText}`}
                >
                  <Icon className="w-4 h-4" />
                </span>
                {done ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                ) : !unlocked ? (
                  <Lock className="w-4 h-4 text-stone-400" />
                ) : (
                  <span className="text-[11px] font-bold" style={{ color: station.theme.accentHex }}>
                    ¡Listo!
                  </span>
                )}
              </div>

              <p className="text-[11px] font-semibold text-stone-600 mt-3">
                {station.theme.portalLabel} · {station.estimatedMinutes} min
              </p>
              <p className="font-display text-base font-bold text-stone-950 leading-snug">
                {station.shortTitle}
              </p>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
};
