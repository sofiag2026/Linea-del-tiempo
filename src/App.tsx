/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { STATIONS, SURPRISE_QUESTIONS } from './data/stationsData';
import { ExpeditionState, StationId } from './types/mission';
import { TopNav, AppView } from './components/TopNav';
import { HeroSection } from './components/HeroSection';
import { TimelineMap } from './components/TimelineMap';
import { StationView } from './components/StationView';
import { PassportModal } from './components/PassportModal';
import { SurprisePortalModal } from './components/SurprisePortalModal';
import { ConnectionView, GuideView } from './components/ConnectionAndGuideViews';
import { FloatingStickers } from './components/FloatingStickers';
import { WelcomeAcceptGate } from './components/WelcomeAcceptGate';
import { MissionFinaleModal } from './components/MissionFinaleModal';
import { soundFx } from './utils/sound';

const STORAGE_KEY = 'mision_conocimiento_expedition_v1';

const DEFAULT_EXPEDITION: ExpeditionState = {
  teamName: 'Equipo Pionero',
  explorerBadge: 'brújula',
  acceptedGame: false,
  hasStarted: false,
  freeExploreMode: false,
  soundEnabled: true,
  completed: {},
  answeredSurprises: {},
  bonusPoints: 0,
};

function loadSavedExpedition(): ExpeditionState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_EXPEDITION;
    const parsed = JSON.parse(raw) as Partial<ExpeditionState>;
    return {
      ...DEFAULT_EXPEDITION,
      ...parsed,
      acceptedGame: Boolean(parsed.acceptedGame),
      completed: parsed.completed ?? {},
      answeredSurprises: parsed.answeredSurprises ?? {},
    };
  } catch {
    return DEFAULT_EXPEDITION;
  }
}

export default function App() {
  const [expedition, setExpedition] = useState<ExpeditionState>(() => loadSavedExpedition());
  const [activeView, setActiveView] = useState<AppView>('map');
  const [activeStationId, setActiveStationId] = useState<StationId>(1);
  const [passportOpen, setPassportOpen] = useState(false);
  const [activeSurpriseId, setActiveSurpriseId] = useState<string | null>(null);
  const [portalTransitionId, setPortalTransitionId] = useState<StationId | null>(null);
  const [finaleOpen, setFinaleOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(expedition));
    } catch {
      // Ignorar si almacenamiento local no está disponible
    }
  }, [expedition]);

  const completedCount = Object.keys(expedition.completed).length;
  const allCompleted = completedCount === STATIONS.length;
  const totalPoints =
    Object.values(expedition.completed).reduce((acc, rec) => acc + (rec?.gameScore ?? 0), 0) +
    expedition.bonusPoints;

  const getNextAvailableStationId = (): StationId => {
    for (const s of STATIONS) {
      if (!expedition.completed[s.id]) return s.id;
    }
    return 5;
  };

  const launchStationWithPortal = (targetId: StationId) => {
    soundFx.portal(expedition.soundEnabled);
    setPortalTransitionId(targetId);
    setActiveStationId(targetId);
    setActiveView('station');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => {
      setPortalTransitionId(null);
    }, 850);
  };

  const handleAcceptGame = () => {
    soundFx.portal(expedition.soundEnabled);
    setExpedition((prev) => ({
      ...prev,
      acceptedGame: true,
    }));
    setActiveView('map');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartMission = (teamName: string, badge: ExpeditionState['explorerBadge']) => {
    setExpedition((prev) => ({
      ...prev,
      acceptedGame: true,
      teamName,
      explorerBadge: badge,
      hasStarted: true,
    }));
    const targetId = getNextAvailableStationId();
    launchStationWithPortal(targetId);
  };

  const handlePrimaryHeaderAction = () => {
    if (!expedition.acceptedGame) {
      handleAcceptGame();
      return;
    }
    const targetId = getNextAvailableStationId();
    setExpedition((prev) => ({ ...prev, hasStarted: true }));
    launchStationWithPortal(targetId);
  };

  const handleSelectStation = (id: StationId) => {
    setExpedition((prev) => ({ ...prev, hasStarted: true }));
    launchStationWithPortal(id);
  };

  const handleCompleteStation = (
    stationId: StationId,
    gameScore: number,
    challengeNote: string
  ) => {
    const station = STATIONS.find((s) => s.id === stationId);
    if (!station) return;

    const wasAlreadyAllDone = Object.keys(expedition.completed).length === STATIONS.length;
    const newRecord = {
      stationId,
      completedAt: new Date().toISOString(),
      gameScore,
      challengeNote,
      stampEarned: station.stampTitle,
    };
    const nextCompletedCount = Object.keys({
      ...expedition.completed,
      [stationId]: newRecord,
    }).length;

    setExpedition((prev) => ({
      ...prev,
      hasStarted: true,
      completed: {
        ...prev.completed,
        [stationId]: newRecord,
      },
    }));

    if (!wasAlreadyAllDone && nextCompletedCount === STATIONS.length) {
      window.setTimeout(() => {
        soundFx.stamp(expedition.soundEnabled);
        setFinaleOpen(true);
      }, 650);
    }
  };

  const handleOpenSurpriseAfter = (afterStation: StationId) => {
    const found = SURPRISE_QUESTIONS.find((sq) => sq.afterStation === afterStation);
    if (found) {
      soundFx.portal(expedition.soundEnabled);
      setActiveSurpriseId(found.id);
    }
  };

  const handleAnswerSurpriseSuccess = (surpriseId: string, points: number) => {
    setExpedition((prev) => {
      if (prev.answeredSurprises[surpriseId]) return prev;
      return {
        ...prev,
        answeredSurprises: { ...prev.answeredSurprises, [surpriseId]: true },
        bonusPoints: prev.bonusPoints + points,
      };
    });
  };

  const handleClaimCuriosityBonus = (factId: string, points: number) => {
    soundFx.correct(expedition.soundEnabled);
    setExpedition((prev) => {
      if (prev.answeredSurprises[factId]) return prev;
      return {
        ...prev,
        answeredSurprises: { ...prev.answeredSurprises, [factId]: true },
        bonusPoints: prev.bonusPoints + points,
      };
    });
  };

  const handleResetExpedition = () => {
    soundFx.click(expedition.soundEnabled);
    setExpedition(DEFAULT_EXPEDITION);
    setActiveStationId(1);
    setActiveView('map');
    setPassportOpen(false);
    setFinaleOpen(false);
  };

  const activeStation = STATIONS.find((s) => s.id === activeStationId) ?? STATIONS[0];
  const portalStation = STATIONS.find((s) => s.id === portalTransitionId) ?? null;
  const activeSurprise = SURPRISE_QUESTIONS.find((sq) => sq.id === activeSurpriseId) ?? null;

  return (
    <div className="relative min-h-screen flex flex-col bg-gradient-to-br from-[#F3E8FF] via-[#FFF1F2] via-[#FEF9C3]/40 to-[#ECFDF5] text-stone-900 overflow-x-hidden">
      {/* Colorful Pastel Atmospheric Glows */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-emerald-200/35 blur-3xl" />
        <div className="absolute top-1/4 -right-24 w-[28rem] h-[28rem] rounded-full bg-pink-200/35 blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-[30rem] h-[26rem] rounded-full bg-sky-200/35 blur-3xl" />
        <div className="absolute top-2/3 right-1/4 w-80 h-80 rounded-full bg-amber-200/35 blur-3xl" />
      </div>

      <FloatingStickers />

      <TopNav
        activeView={activeView}
        onNavigate={(view) => {
          soundFx.click(expedition.soundEnabled);
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenPassport={() => {
          soundFx.click(expedition.soundEnabled);
          setPassportOpen(true);
        }}
        completedCount={completedCount}
        totalStations={STATIONS.length}
      />

      <main className="relative z-10 flex-1">
        {activeView === 'map' && !expedition.acceptedGame && (
          <WelcomeAcceptGate
            onAcceptGame={handleAcceptGame}
            onOpenGuide={() => {
              soundFx.click(expedition.soundEnabled);
              setActiveView('guide');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeView === 'map' && expedition.acceptedGame && (
          <>
            <HeroSection
              expedition={expedition}
              onStartMission={handleStartMission}
              onSelectStation={handleSelectStation}
              onToggleSound={() =>
                setExpedition((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
              }
              onOpenGuide={() => {
                soundFx.click(expedition.soundEnabled);
                setActiveView('guide');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
            <TimelineMap
              stations={STATIONS}
              expedition={expedition}
              allCompleted={allCompleted}
              totalPoints={totalPoints}
              onSelectStation={handleSelectStation}
              onToggleFreeMode={() => {
                soundFx.click(expedition.soundEnabled);
                setExpedition((prev) => ({ ...prev, freeExploreMode: !prev.freeExploreMode }));
              }}
              onOpenSurprise={handleOpenSurpriseAfter}
              onClaimCuriosityBonus={handleClaimCuriosityBonus}
              onOpenFinale={() => {
                soundFx.click(expedition.soundEnabled);
                setFinaleOpen(true);
              }}
              onPrimaryAction={handlePrimaryHeaderAction}
            />
          </>
        )}

        {activeView === 'station' && (
          <StationView
            station={activeStation}
            existingRecord={expedition.completed[activeStation.id]}
            soundEnabled={expedition.soundEnabled}
            hasSurpriseAfter={activeStation.id < 5}
            surpriseAnswered={Boolean(
              expedition.answeredSurprises[`surp-${activeStation.id}`]
            )}
            allCompleted={allCompleted}
            onBackToMap={() => setActiveView('map')}
            onCompleteStation={handleCompleteStation}
            onGoToNextStation={handleSelectStation}
            onOpenSurprise={handleOpenSurpriseAfter}
            onOpenPassport={() => setPassportOpen(true)}
            onOpenFinale={() => {
              soundFx.click(expedition.soundEnabled);
              setFinaleOpen(true);
            }}
          />
        )}

        {activeView === 'connection' && (
          <ConnectionView
            onBackToMap={() => setActiveView('map')}
            onSelectStation={handleSelectStation}
          />
        )}

        {activeView === 'guide' && (
          <GuideView
            freeExploreMode={expedition.freeExploreMode}
            onToggleFreeMode={() => {
              soundFx.click(expedition.soundEnabled);
              setExpedition((prev) => ({ ...prev, freeExploreMode: !prev.freeExploreMode }));
            }}
            onBackToMap={() => setActiveView('map')}
          />
        )}
      </main>

      <footer className="relative z-10 border-t border-violet-200/80 bg-[#FDFBFF]/90 backdrop-blur-sm py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-16 xl:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-600">
          <p>
            Misión del conocimiento: un viaje a través del tiempo · Recorrido interactivo por 5 estaciones
          </p>
          <div className="flex items-center gap-4">
            {expedition.acceptedGame && (
              <button
                type="button"
                onClick={() => {
                  setExpedition((prev) => ({ ...prev, acceptedGame: false }));
                  setActiveView('map');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-violet-950 cursor-pointer"
              >
                Ver bienvenida
              </button>
            )}
            <button
              type="button"
              onClick={() => setActiveView('connection')}
              className="hover:text-violet-950 cursor-pointer"
            >
              Conexión entre temas
            </button>
            <button
              type="button"
              onClick={() => setActiveView('guide')}
              className="hover:text-violet-950 cursor-pointer"
            >
              Reglas y materiales
            </button>
            <button
              type="button"
              onClick={() => setPassportOpen(true)}
              className="hover:text-violet-950 cursor-pointer"
            >
              Pasaporte ({completedCount}/5)
            </button>
          </div>
        </div>
      </footer>

      {/* Dynamic Portal Warp Overlay when starting/entering a mission */}
      <AnimatePresence>
        {portalStation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setPortalTransitionId(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-violet-950/35 backdrop-blur-sm p-4 cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 1.06, opacity: 0 }}
              transition={{ duration: 0.28 }}
              className={`${portalStation.theme.cardBg} border-2 ${portalStation.theme.accentBorder} rounded-3xl px-8 py-7 max-w-md w-full text-center shadow-2xl`}
            >
              <div className={`w-12 h-12 mx-auto rounded-2xl ${portalStation.theme.headerBg} border ${portalStation.theme.accentBorder} flex items-center justify-center mb-3`}>
                <Sparkles className="w-6 h-6" style={{ color: portalStation.theme.accentHex }} />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider" style={{ color: portalStation.theme.accentHex }}>
                Abriendo {portalStation.theme.portalLabel}
              </p>
              <h2 className="font-display text-2xl font-bold text-stone-950 mt-1">
                {portalStation.name}
              </h2>
              <p className="text-sm text-stone-700 mt-1">
                {portalStation.portalName} · ¡Prepárense, {expedition.teamName}!
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <PassportModal
        isOpen={passportOpen}
        onClose={() => setPassportOpen(false)}
        expedition={expedition}
        stations={STATIONS}
        onResetExpedition={handleResetExpedition}
        onOpenFinale={() => {
          soundFx.click(expedition.soundEnabled);
          setPassportOpen(false);
          setFinaleOpen(true);
        }}
      />

      <MissionFinaleModal
        isOpen={finaleOpen}
        onClose={() => setFinaleOpen(false)}
        expedition={expedition}
        totalPoints={totalPoints}
        onOpenPassport={() => setPassportOpen(true)}
        onResetExpedition={handleResetExpedition}
      />

      <SurprisePortalModal
        key={activeSurprise?.id ?? 'none'}
        surprise={activeSurprise}
        alreadyAnswered={
          activeSurprise ? Boolean(expedition.answeredSurprises[activeSurprise.id]) : false
        }
        soundEnabled={expedition.soundEnabled}
        onClose={() => setActiveSurpriseId(null)}
        onAnswerSuccess={handleAnswerSurpriseSuccess}
      />
    </div>
  );
}
