import React from 'react';
import { ArrowRight, ArrowLeft, Clock, CheckCircle2, Unlock, Lock } from 'lucide-react';
import { EVOLUTION_CHAIN, STATIONS } from '../data/stationsData';
import { StationId } from '../types/mission';

interface ConnectionViewProps {
  onBackToMap: () => void;
  onSelectStation: (id: StationId) => void;
}

export const ConnectionView: React.FC<ConnectionViewProps> = ({
  onBackToMap,
  onSelectStation,
}) => {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-16 xl:px-8 pt-8 pb-16 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-amber-800">Hilo Conductor de la Misión</p>
          <h1 className="font-display text-3xl font-bold text-stone-950 mt-1 text-balance">
            ¿Cómo se conectan las 5 estaciones en el tiempo?
          </h1>
          <p className="text-base text-stone-700 mt-2 max-w-2xl">
            Cada tema prepara el terreno para el siguiente: no son islas separadas, sino una cadena
            evolutiva que va desde observar un fenómeno hasta dirigir una empresa real.
          </p>
        </div>

        <button
          type="button"
          onClick={onBackToMap}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-10 bg-white border border-stone-200 hover:border-stone-400 rounded-xl text-sm font-semibold text-stone-800 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al mapa</span>
        </button>
      </div>

      {/* 5-step causal chain */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {EVOLUTION_CHAIN.map((item, idx) => {
          const station = STATIONS[idx];
          return (
            <div
              key={item.step}
              className={`${station.theme.cardBg} border ${station.theme.accentBorder} rounded-2xl p-5 flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span style={{ color: station.theme.accentHex }}>Estación {item.step}</span>
                  <span className="text-stone-500">{item.verb}</span>
                </div>
                <h3 className="font-display text-xl font-bold text-stone-950 mt-2">
                  {item.title}
                </h3>
                <p className="text-sm text-stone-700 mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className={`mt-5 pt-4 border-t ${station.theme.accentBorder} flex items-center justify-between`}>
                <button
                  type="button"
                  onClick={() => onSelectStation(station.id)}
                  className="text-xs font-semibold hover:underline cursor-pointer"
                  style={{ color: station.theme.accentHex }}
                >
                  Ir al portal
                </button>
                {idx < 4 && <ArrowRight className="w-4 h-4 text-stone-400 hidden md:block" />}
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-gradient-to-r from-violet-100 via-pink-100 to-amber-100 border border-violet-200 text-violet-950 rounded-2xl p-6 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-stone-950">Síntesis del viaje completo</h2>
        <p className="mt-2 text-sm sm:text-base text-stone-800 leading-relaxed max-w-3xl">
          En el caso real de la Estación 5 (Corona Industrial, #1 en el Ranking ANDI 2026), vemos las
          cinco estaciones trabajando juntas: usaron <strong>ciencia e investigación</strong> de calidad,
          incorporaron <strong>tecnología</strong> (inteligencia artificial en manufactura), impulsaron
          la <strong>generación de ideas</strong> con programas como <em>Campeones de la Innovación</em> y
          consolidaron todo mediante <strong>gestión empresarial y liderazgo</strong>.
        </p>
      </div>
    </section>
  );
};

interface GuideViewProps {
  freeExploreMode: boolean;
  onToggleFreeMode: () => void;
  onBackToMap: () => void;
}

export const GuideView: React.FC<GuideViewProps> = ({
  freeExploreMode,
  onToggleFreeMode,
  onBackToMap,
}) => {
  const totalMinutes = STATIONS.reduce((acc, s) => acc + s.estimatedMinutes, 0);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-16 xl:px-8 pt-8 pb-16 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-amber-800">
            Guía de Juego y Facilitación · Duración total estimada: {totalMinutes} min
          </p>
          <h1 className="font-display text-3xl font-bold text-stone-950 mt-1">
            Instrucciones, Materiales y Reglas Generales
          </h1>
        </div>

        <button
          type="button"
          onClick={onBackToMap}
          className="inline-flex items-center gap-2 px-4 py-2.5 min-h-10 bg-white border border-stone-200 hover:border-stone-400 rounded-xl text-sm font-semibold text-stone-800 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al mapa</span>
        </button>
      </div>

      {/* General Rules + Mode Toggle */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white border border-stone-200 rounded-2xl p-6 space-y-4">
          <h2 className="font-display text-xl font-bold text-stone-950">
            Cómo jugar la “Misión del conocimiento”
          </h2>
          <ul className="space-y-2.5 text-sm sm:text-base text-stone-700">
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
              <span>
                <strong>Formen equipos de 3 a 5 personas:</strong> Registren el nombre de su equipo y
                su emblema en el Pasaporte de Expedición.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
              <span>
                <strong>Recorrido por estaciones:</strong> En cada estación primero descubren hitos
                interactivos, luego superan el juego principal y cierran con un reto grupal aplicado.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-1" />
              <span>
                <strong>Sellos y Portales Sorpresa:</strong> Al completar una estación obtienen su
                sello oficial en el pasaporte y desbloquean una Pregunta Sorpresa (+50 puntos extra)
                antes de pasar a la siguiente era.
              </span>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-4 bg-white border border-stone-200 rounded-2xl p-6 flex flex-col justify-between space-y-4">
          <div>
            <h3 className="font-display text-lg font-bold text-stone-950">
              Control de Acceso del Facilitador
            </h3>
            <p className="text-sm text-stone-600 mt-1.5 leading-relaxed">
              Por defecto el viaje sigue orden cronológico (de la Estación 1 a la 5). Si deseas
              previsualizar o saltar a cualquier estación en clase, activa el Modo Libre.
            </p>
          </div>
          <button
            type="button"
            onClick={onToggleFreeMode}
            className={`inline-flex items-center justify-center gap-2 px-4 py-3 min-h-11 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
              freeExploreMode
                ? 'bg-amber-200 text-amber-950 border-amber-300'
                : 'bg-violet-100 text-violet-950 border-violet-200 hover:bg-violet-200'
            }`}
          >
            {freeExploreMode ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
            <span>{freeExploreMode ? 'Modo libre activado' : 'Activar modo libre'}</span>
          </button>
        </div>
      </div>

      {/* Station-by-station breakdown */}
      <div className="space-y-4">
        <h2 className="font-display text-2xl font-bold text-violet-950">
          Ficha técnica por estación (Tiempo, Materiales y Reglas)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {STATIONS.map((s) => (
            <div key={s.id} className={`${s.theme.cardBg} border ${s.theme.accentBorder} rounded-2xl p-6 space-y-3`}>
              <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                <span className="font-semibold" style={{ color: s.theme.accentHex }}>
                  {s.theme.portalLabel} · {s.stampTitle}
                </span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <Clock className="w-3.5 h-3.5" />
                  {s.estimatedMinutes} min
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-stone-950">{s.name}</h3>
              <div>
                <p className="text-xs font-semibold text-stone-700 mb-1">Materiales:</p>
                <ul className="text-xs sm:text-sm text-stone-600 list-disc list-inside space-y-0.5">
                  {s.materials.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold text-stone-700 mb-1">Reglas:</p>
                <ul className="text-xs sm:text-sm text-stone-600 list-disc list-inside space-y-0.5">
                  {s.rules.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
