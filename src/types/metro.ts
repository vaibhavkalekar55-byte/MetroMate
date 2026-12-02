export type Language = 'en' | 'hi' | 'mr';

export type MetroLine = 'Purple' | 'Aqua';

export type DayType = 'weekday' | 'weekend';

export type CrowdLevel = 'Low' | 'Medium' | 'High';

export type LastMileMode = 'walk' | 'bike' | 'auto' | 'bus' | 'pool';

export interface MetroStation {
  id: string;
  name: string;
  nameHi: string;
  nameMr: string;
  lat: number;
  lng: number;
  lines: MetroLine[];
  isInterchange?: boolean;
  areaLabel: string;
  busynessFactor: number; // 0.75 to 1.25 station-specific peak factor
}

export interface DestinationPoint {
  name: string;
  lat: number;
  lng: number;
  nearestStationId: string;
  isMetroStation?: boolean;
}

export interface RouteSegment {
  line: MetroLine;
  stations: MetroStation[];
  durationMin: number;
  distanceKm: number;
}

export interface MetroRoutePlan {
  origin: MetroStation;
  exitStation: MetroStation;
  destination: DestinationPoint;
  segments: RouteSegment[];
  allStations: MetroStation[];
  interchangeStation: MetroStation | null;
  metroTimeMin: number;
  metroFareInr: number;
  metroDistanceKm: number;
  stopsCount: number;
}

export interface LastMileOption {
  mode: Exclude<LastMileMode, 'pool'>;
  distanceKm: number;
  durationMin: number;
  costInr: number;
  routeHint: string;
  recommended?: boolean;
  longWalkWarning?: boolean;
}

export interface StationCrowdEstimate {
  station: MetroStation;
  level: CrowdLevel;
  score: number; // 0-100 estimated load
  arrivalWindow: string;
}

export interface CrowdForecast {
  stationEstimates: StationCrowdEstimate[];
  overallLevel: CrowdLevel;
  peakStation: MetroStation;
  tipKey: 'leaveLater' | 'leaveEarlier' | 'calmNow' | 'weekendCalm';
  shiftMinutes: number; // e.g. +15 or -15
  hourlyProfile: { hour: number; label: string; score: number; level: CrowdLevel }[];
  activeContexts: PunePulseContext[];
  pulseBoostPercent: number;
  pulseTip: string | null;
  pulseShiftMinutes: number;
}

export interface SimulatedRider {
  id: string;
  name: string;
  initials: string;
  dropPoint: string;
  lat: number;
  lng: number;
  distanceFromUserKm: number;
  exitTime: string;
  clusterId: string;
}

export interface PoolCluster {
  id: string;
  label: string;
  riders: SimulatedRider[];
  totalPeopleWithUser: number;
  soloAutoFareInr: number;
  splitFareInr: number;
  savingsPerPersonInr: number;
  autosRemoved: number;
  waitMinutes: number;
  isRecommended: boolean;
}

export interface CommuteImpact {
  costSavedPerPersonInr: number;
  monthlyCostSavedInr: number;
  autosRemoved: number;
  co2SavedKg: number;
  monthlyCo2SavedKg: number;
  soloComparisonCostInr: number;
  activeTripCostInr: number;
}

export interface ParsedTripResponse {
  destinationName: string;
  destinationLat: number;
  destinationLng: number;
  nearestExitStationId: string;
  originStationId: string | null;
  arrivalTime: string | null;
  dayTypeHint: DayType | null;
  detectedLanguage: Language;
  friendlySummary: string;
}

export type SafetyTier = 'Very High' | 'High' | 'Moderate' | 'Caution';

export interface LastMileSafetyScore {
  mode: LastMileMode;
  score: number; // out of 10, e.g. 9.4
  tier: SafetyTier;
  isNightMode: boolean;
  noteKey: 'verifiedPool' | 'litBus' | 'soloAutoDay' | 'soloAutoNight' | 'walkDay' | 'walkNight';
}

export interface OffPeakEvaluation {
  departMinutes: number;
  departFormatted: string;
  isOffPeak: boolean;
  offPeakPoints: number;
  poolBonusPoints: number;
  totalTripPoints: number;
}

export interface RewardItem {
  id: 'coffee' | 'fare10' | 'freePool';
  costPoints: number;
  code: string;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  initials: string;
  points: number;
  isUser?: boolean;
}

export interface AuthUser {
  name: string;
  phone: string; // 10-digit Indian mobile number
  initials: string;
  verifiedAt: string;
}

export interface SavedTripRecord {
  id: string;
  originStationId: string;
  destination: DestinationPoint;
  arrivalTime: string;
  lastMileMode: LastMileMode;
  totalFareInr: number;
  co2SavedKg: number;
  pointsEarned: number;
  savedAtLabel: string;
}

export type PunePulseContext = 'rain' | 'festival' | 'match' | 'exam';

export interface RickshawSpeakData {
  landmarkTitle: string;
  landmarkDirections: string;
  fareMinInr: number;
  fareMaxInr: number;
  isShared: boolean;
  marathiRomanized: string;
  marathiDevanagari: string;
}

export interface LastTrainRescuePlan {
  isActive: boolean;
  status: 'imminent' | 'missed';
  minutesToLastTrain: number; // 0..20 when imminent
  lastMetroTimeLabel: string; // e.g. "10:00 PM"
  lastBusRoute: string;
  lastBusTimeLabel: string;
  lastBusFareInr: number;
  poolSplitFareInr: number;
  poolRidersCount: number;
}

export type StationExitGate = 'Exit 1' | 'Exit 2' | 'Exit 3';

export interface LandmarkStep {
  landmark: string;
  instruction: string;
  distanceNote: string;
}

export interface LandmarkGuidePayload {
  stationId: string;
  exitGate: StationExitGate;
  destinationName: string;
  language: Language;
  summaryParagraph: string;
  steps: LandmarkStep[];
  walkMinutes: number;
  source: 'gemini' | 'offline-demo';
}

export type GullyProblemType =
  | 'broken_footpath'
  | 'no_autos'
  | 'flooded_road'
  | 'poor_lighting'
  | 'no_crossing';

export interface GullyFixReport {
  id: string;
  stationId: string;
  problemType: GullyProblemType;
  note: string;
  reportedAt: string;
  lat: number;
  lng: number;
  upvotes: number;
  status: 'open' | 'verified';
  isUserSubmitted?: boolean;
}

export type HealthBadgeTier = 'green' | 'yellow' | 'red';

export interface StationHealthSummary {
  station: MetroStation;
  score: number;
  tier: HealthBadgeTier;
  openCount: number;
  topProblem: GullyProblemType | null;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  subtitle?: string;
}





