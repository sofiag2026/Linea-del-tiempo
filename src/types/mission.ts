export type StationId = 1 | 2 | 3 | 4 | 5;

export interface StationTheme {
  accentHex: string;
  accentSoftBg: string;
  cardBg: string;
  headerBg: string;
  accentText: string;
  accentBorder: string;
  buttonBg: string;
  buttonHover: string;
  stampColor: string;
  portalLabel: string;
}

export interface DiscoveryNode {
  id: string;
  era: string;
  title: string;
  summary: string;
  keyTakeaway: string;
  promptQuestion: string;
}

export interface TrueFalseQuestion {
  id: string;
  statement: string;
  isTrue: boolean;
  hint: string;
  explanation: string;
}

export interface DetectiveClue {
  id: string;
  label: string;
  source: string;
  detail: string;
  isKeyEvidence: boolean;
}

export interface DetectiveQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TechEvolutionPair {
  id: string;
  pastName: string;
  pastEra: string;
  pastDescription: string;
  futureName: string;
  futureEra: string;
  futureImpact: string;
}

export interface IdeaBookSpark {
  id: string;
  principleNumber: string;
  title: string;
  teaching: string;
  tryItNow: string;
}

export interface IdeaFactoryPrompt {
  id: string;
  problem: string;
  constraint: string;
  sparkHint: string;
}

export interface NewsPillar {
  id: string;
  label: string;
  headline: string;
  content: string;
  dataPoint: string;
}

export interface NewsQuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface StationData {
  id: StationId;
  name: string;
  shortTitle: string;
  portalName: string;
  eraLabel: string;
  estimatedMinutes: number;
  teamRole: string;
  imageSrc: string;
  imageAlt: string;
  theme: StationTheme;
  stampTitle: string;
  stampMotto: string;
  materials: string[];
  rules: string[];
  missionBrief: string;
  connectionToNext: string;
  discoveryTitle: string;
  discoveryNodes: DiscoveryNode[];
  gameTitle: string;
  gameType: 'true_false' | 'detective' | 'tech_match' | 'idea_factory' | 'newsroom';
  gameInstructions: string;
  gameTimerSeconds: number;
  challengeTitle: string;
  challengeScenario: string;
  challengeHint: string;
  challengeTimerSeconds: number;
  challengeChecklist: string[];
}

export interface SurpriseQuestion {
  id: string;
  afterStation: StationId;
  title: string;
  question: string;
  options: string[];
  correctIndex: number;
  rewardPoints: number;
  explanation: string;
}

export interface CompletedStationRecord {
  stationId: StationId;
  completedAt: string;
  gameScore: number;
  challengeNote: string;
  stampEarned: string;
}

export interface ExpeditionState {
  teamName: string;
  explorerBadge: 'brújula' | 'telescopio' | 'engranaje' | 'bombilla';
  acceptedGame: boolean;
  hasStarted: boolean;
  freeExploreMode: boolean;
  soundEnabled: boolean;
  completed: Partial<Record<StationId, CompletedStationRecord>>;
  answeredSurprises: Record<string, boolean>;
  bonusPoints: number;
}
