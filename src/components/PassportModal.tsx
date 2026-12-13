import React, { useState } from 'react';
import { X, Award, Compass, Telescope, Cog, Lightbulb, RotateCcw, CheckCircle2, Sparkles } from 'lucide-react';
import { ExpeditionState, StationData } from '../types/mission';

interface PassportModalProps {
  isOpen: boolean;
  onClose: () => void;
  expedition: ExpeditionState;
  stations: StationData[];
  onResetExpedition: () => void;
  onOpenFinale?: () => void;
}

export const PassportModal: React.FC<PassportModalProps> = ({
  isOpen,
  onClose,
  expedition,
  stations,
  onResetExpedition,
  onOpenFinale,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  if (!isOpen) return null;

  const completedList = Object.values(expedition.completed);
  const completedCount = completedList.length;
  const stationPoints = completedList.reduce((acc, rec) => acc + (rec?.gameScore ?? 0), 0);
  const totalPoints = stationPoints + expedition.bonusPoints;

  const getRankTitle = () => {
    if (completedCount === 5) return 'Maestro Crononauta del Conocimiento';
    if (completedCount >= 3) return 'Estratega del Tiempo';
    if (completedCount >= 1) return 'Explorador en Ruta';
    return 'Viajero Recién Llegado';
  };

  const renderAvatar = () => {
    switch (expedition.explorerBadge) {
      case 'telescopio':
        return <Telescope className="w-6 h-6 text-amber-300" />;
      case 'engranaje':
        return <Cog className="w-6 h-6 text-amber-300" />;
      case 'bombilla':
        return <Lightbulb className="w-6 h-6 text-amber-300" />;
      default:
        return <Compass className="w-6 h-6 text-amber-300" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="passport-title"
    >
      <div className="bg-[#FDFBFF] border border-violet-200 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
        {/* Passport Cover Header */}
        <div className="bg-gradient-to-r from-violet-200 via-pink-100 to-amber-100 text-violet-950 p-6 flex items-start justify-between gap-4 border-b border-violet-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white/80 border border-violet-200 flex items-center justify-center shrink-0">
              {renderAvatar()}
            </div>
            <div>
              <p className="text-xs font-semibold text-violet-800">
                Pasaporte Oficial de Expedición · {getRankTitle()}
              </p>
              <h2 id="passport-title" className="font-display text-2xl font-bold mt-0.5 text-stone-950">
                {expedition.teamName || 'Equipo Pionero'}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-violet-800 hover:text-violet-950 hover:bg-white/60 rounded-lg cursor-pointer"
            aria-label="Cerrar pasaporte"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Summary Metrics Row */}
        <div className="grid grid-cols-3 border-b border-violet-200/80 bg-white/90 divide-x divide-violet-200/80">
          <div className="p-4 text-center">
            <span className="block text-xs text-stone-500">Sellos obtenidos</span>
            <span className="font-mono text-xl font-bold tabular-nums text-stone-950">
              {completedCount} / {stations.length}
            </span>
          </div>
          <div className="p-4 text-center">
            <span className="block text-xs text-stone-500">Puntos totales</span>
            <span className="font-mono text-xl font-bold tabular-nums text-amber-800">
              {totalPoints}
            </span>
          </div>
          <div className="p-4 text-center">
            <span className="block text-xs text-stone-500">Bonos sorpresa</span>
            <span className="font-mono text-xl font-bold tabular-nums text-teal-800">
              +{expedition.bonusPoints}
            </span>
          </div>
        </div>

        {/* 5 Passport Stamps Grid */}
        <div className="p-6 space-y-5">
          <div>
            <h3 className="font-display text-lg font-bold text-stone-950 mb-3">
              Sellos e Insignias por Estación
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {stations.map((station) => {
                const record = expedition.completed[station.id];
                return (
                  <div
                    key={station.id}
                    className={`p-4 rounded-xl border flex flex-col justify-between min-h-[140px] ${
                      record
                        ? `${station.theme.cardBg} ${station.theme.accentBorder}`
                        : 'bg-violet-50/40 border-dashed border-violet-200 opacity-80'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-semibold text-stone-500">
                        {station.theme.portalLabel}
                      </span>
                      {record ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                      ) : (
                        <Award className="w-4 h-4 text-stone-400 shrink-0" />
                      )}
                    </div>

                    <div className="my-2">
                      <p
                        className="font-display text-base font-bold leading-snug"
                        style={{ color: record ? station.theme.accentHex : '#78716C' }}
                      >
                        {station.stampTitle}
                      </p>
                      <p className="text-xs text-stone-600 mt-0.5">{station.shortTitle}</p>
                    </div>

                    <div className="text-xs pt-2 border-t border-stone-200 flex items-center justify-between">
                      {record ? (
                        <>
                          <span className="text-stone-600">«{station.stampMotto}»</span>
                          <span className="font-mono font-bold tabular-nums text-stone-900">
                            {record.gameScore} pts
                          </span>
                        </>
                      ) : (
                        <span className="text-stone-500">Pendiente de sellar</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recorded Team Notes */}
          {completedCount > 0 && (
            <div>
              <h3 className="font-display text-lg font-bold text-stone-950 mb-2.5">
                Bitácora de Retos Superados
              </h3>
              <div className="space-y-2.5">
                {stations.map((station) => {
                  const rec = expedition.completed[station.id];
                  if (!rec) return null;
                  return (
                    <div
                      key={station.id}
                      className="p-3.5 bg-white border border-stone-200 rounded-xl text-sm"
                    >
                      <p className="text-xs font-semibold" style={{ color: station.theme.accentHex }}>
                        {station.name}
                      </p>
                      <p className="text-stone-800 mt-1">{rec.challengeNote}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {completedCount === 5 && (
            <div className="p-5 bg-gradient-to-r from-emerald-100 via-teal-100 to-sky-100 border border-emerald-300 text-emerald-950 rounded-xl text-center space-y-3">
              <div>
                <p className="font-display text-xl font-bold">
                  ¡Misión del Conocimiento Completada!
                </p>
                <p className="text-sm text-emerald-900 mt-1">
                  Han recorrido toda la línea del tiempo: desde el pensamiento científico hasta la gestión empresarial estratégica.
                </p>
              </div>
              {onOpenFinale && (
                <button
                  type="button"
                  onClick={onOpenFinale}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-10 bg-violet-200 hover:bg-violet-300 border border-violet-300 text-violet-950 text-xs sm:text-sm font-bold rounded-xl cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Abrir Reflexión Final y Curiosidades</span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-white border-t border-violet-200/80 flex flex-wrap items-center justify-between gap-3">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-rose-700 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reiniciar progreso del viaje</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 text-xs">
              <span className="text-rose-800 font-semibold">¿Borrar sellos y empezar de cero?</span>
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

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 min-h-10 bg-violet-200 hover:bg-violet-300 border border-violet-300 text-violet-950 text-sm font-semibold rounded-xl cursor-pointer"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
