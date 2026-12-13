import React from 'react';

export type AppView = 'map' | 'station' | 'connection' | 'guide';

interface TopNavProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onOpenPassport: () => void;
  completedCount: number;
  totalStations: number;
}

export const TopNav: React.FC<TopNavProps> = ({
  activeView,
  onNavigate,
  onOpenPassport,
  completedCount,
  totalStations,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF5FF]/90 backdrop-blur-md border-b border-violet-200/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-16 xl:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('map')}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-violet-950 whitespace-nowrap shrink-0 hover:text-rose-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-sm cursor-pointer"
        >
          Misión del Conocimiento
        </button>

        {/* Zone 2: 4 single-line text nav links */}
        <nav aria-label="Navegación principal" className="hidden md:flex items-center gap-6 text-sm font-medium text-violet-900/75">
          <button
            type="button"
            onClick={() => onNavigate('map')}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-sm ${
              activeView === 'map' || activeView === 'station'
                ? 'text-violet-950 font-semibold underline decoration-rose-400 decoration-2 underline-offset-4'
                : 'hover:text-violet-950'
            }`}
          >
            Mapa
          </button>
          <button
            type="button"
            onClick={onOpenPassport}
            className="py-1 hover:text-violet-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-sm"
          >
            Pasaporte ({completedCount}/{totalStations})
          </button>
          <button
            type="button"
            onClick={() => onNavigate('connection')}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-sm ${
              activeView === 'connection'
                ? 'text-violet-950 font-semibold underline decoration-rose-400 decoration-2 underline-offset-4'
                : 'hover:text-violet-950'
            }`}
          >
            Conexión
          </button>
          <button
            type="button"
            onClick={() => onNavigate('guide')}
            className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-sm ${
              activeView === 'guide'
                ? 'text-violet-950 font-semibold underline decoration-rose-400 decoration-2 underline-offset-4'
                : 'hover:text-violet-950'
            }`}
          >
            Reglas
          </button>
        </nav>
      </div>

      {/* Compact mobile nav row kept under 15% viewport height */}
      <nav
        aria-label="Navegación móvil"
        className="md:hidden flex items-center justify-around border-t border-violet-200/70 px-3 py-1.5 text-xs font-medium text-violet-900 bg-[#FAF5FF]"
      >
        <button
          type="button"
          onClick={() => onNavigate('map')}
          className="px-2 py-1.5 whitespace-nowrap shrink-0 cursor-pointer"
        >
          Mapa
        </button>
        <button
          type="button"
          onClick={onOpenPassport}
          className="px-2 py-1.5 whitespace-nowrap shrink-0 cursor-pointer"
        >
          Pasaporte ({completedCount}/{totalStations})
        </button>
        <button
          type="button"
          onClick={() => onNavigate('connection')}
          className="px-2 py-1.5 whitespace-nowrap shrink-0 cursor-pointer"
        >
          Conexión
        </button>
        <button
          type="button"
          onClick={() => onNavigate('guide')}
          className="px-2 py-1.5 whitespace-nowrap shrink-0 cursor-pointer"
        >
          Reglas
        </button>
      </nav>
    </header>
  );
};
