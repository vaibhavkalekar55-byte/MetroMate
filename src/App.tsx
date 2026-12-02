import { useCallback, useEffect, useMemo, useState } from 'react';
import { Compass, Map as MapIcon, Users, Wrench } from 'lucide-react';
import type {
  AuthUser,
  DayType,
  DestinationPoint,
  GullyFixReport,
  GullyProblemType,
  Language,
  LastMileMode,
  LeaderboardEntry,
  MetroStation,
  ParsedTripResponse,
  PunePulseContext,
  RewardItem,
  SavedTripRecord,
  ToastMessage,
} from './types/metro';
import {
  BASE_LEADERBOARD,
  INITIAL_SAVED_TRIPS,
  KNOWN_DESTINATIONS,
  MOCK_REWARDS,
  STATION_BY_ID,
  buildCrowdForecast,
  buildRickshawSpeak,
  computeCommuteImpact,
  computeLastMileOptions,
  computeLastMileSafetyScores,
  computeMetroRoute,
  evaluateLastTrainRescue,
  evaluateOffPeakRewards,
  formatMinutesToTime,
  formatTimeDisplay,
  parseTimeToMinutes,
  resolveLocalDestination,
  simulateLastMilePools,
} from './data/puneMetro';
import { INITIAL_GULLY_REPORTS } from './data/landmarkAndGullyData';
import { TRANSLATIONS, getStationDisplayName } from './i18n/translations';
import { EXTENDED_COPY } from './i18n/extendedCopy';
import { TripPlannerCard } from './components/TripPlannerCard';
import { RouteAndLastMileCard } from './components/RouteAndLastMileCard';
import { CrowdPredictionCard } from './components/CrowdPredictionCard';
import { PuneMetroMap } from './components/PuneMetroMap';
import { LastMilePoolCard } from './components/LastMilePoolCard';
import { ImpactCard } from './components/ImpactCard';
import { SafeTripCard } from './components/SafeTripCard';
import { OffPeakRewardsCard } from './components/OffPeakRewardsCard';
import { LoginPage } from './components/LoginPage';
import { MetroMateLogo } from './components/MetroMateLogo';
import { MyAccountModal } from './components/MyAccountModal';
import { RickshawSpeakCard } from './components/RickshawSpeakCard';
import { LastTrainRescueCard } from './components/LastTrainRescueCard';
import { GullyFixCard } from './components/GullyFixCard';
import { ToastContainer } from './components/FeedbackUI';
import { PriyaStoryStepBar, PriyaSummaryModal } from './components/PriyaStoryOverlay';
import { RippleButton } from './components/RippleButton';

type MobileTab = 'plan' | 'map' | 'pool' | 'gully';
type ThemeMode = 'light' | 'dark';

const DEFAULT_DESTINATION: DestinationPoint = KNOWN_DESTINATIONS[0]; // Hinjewadi Phase 1
const AUTH_STORAGE_KEY = 'metromate_auth_user';
const TRIPS_STORAGE_KEY = 'metromate_saved_trips';
const THEME_STORAGE_KEY = 'metromate_theme';
const GULLY_STORAGE_KEY = 'metromate_gully_reports';
const PRIYA_TOTAL_STEPS = 5;

function loadSavedTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage restrictions
  }
  return 'light';
}

function loadSavedTrips(): SavedTripRecord[] {
  try {
    const raw = window.localStorage.getItem(TRIPS_STORAGE_KEY);
    if (!raw) return INITIAL_SAVED_TRIPS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed as SavedTripRecord[];
    return INITIAL_SAVED_TRIPS;
  } catch {
    return INITIAL_SAVED_TRIPS;
  }
}

function loadSavedGullyReports(): GullyFixReport[] {
  try {
    const raw = window.localStorage.getItem(GULLY_STORAGE_KEY);
    if (!raw) return INITIAL_GULLY_REPORTS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed as GullyFixReport[];
    return INITIAL_GULLY_REPORTS;
  } catch {
    return INITIAL_GULLY_REPORTS;
  }
}

function loadSavedAuthUser(): AuthUser | null {
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AuthUser>;
    if (
      typeof parsed?.name === 'string' &&
      typeof parsed?.phone === 'string' &&
      typeof parsed?.initials === 'string'
    ) {
      return {
        name: parsed.name,
        phone: parsed.phone,
        initials: parsed.initials,
        verifiedAt: typeof parsed.verifiedAt === 'string' ? parsed.verifiedAt : '',
      };
    }
    return null;
  } catch {
    return null;
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => loadSavedTheme());
  const [authUser, setAuthUser] = useState<AuthUser | null>(() => loadSavedAuthUser());
  const [language, setLanguage] = useState<Language>('en');
  const [query, setQuery] = useState<string>('Hinjewadi Phase 1');
  const [originStationId, setOriginStationId] = useState<string>('swargate');
  const [destination, setDestination] = useState<DestinationPoint>(DEFAULT_DESTINATION);
  const [arrivalTime, setArrivalTime] = useState<string>('09:30');
  const [dayType, setDayType] = useState<DayType>('weekday');
  const [activeLastMile, setActiveLastMile] = useState<LastMileMode>('auto');

  // Gemini trip parser state
  const [isParsing, setIsParsing] = useState<boolean>(false);
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [parseError, setParseError] = useState<string | null>(null);

  // Last-mile pooling state
  const [poolActive, setPoolActive] = useState<boolean>(false);
  const [poolSeed, setPoolSeed] = useState<number>(1);
  const [selectedClusterId, setSelectedClusterId] = useState<string | null>('cluster-best');
  const [joinedClusterId, setJoinedClusterId] = useState<string | null>(null);

  // Safety mode state
  const [safeTripEnabled, setSafeTripEnabled] = useState<boolean>(false);

  // Pune Pulse context toggles
  const [pulseContexts, setPulseContexts] = useState<PunePulseContext[]>([]);

  // Off-peak rewards state
  const [pointsBalance, setPointsBalance] = useState<number>(180);
  const [lifetimePointsEarned, setLifetimePointsEarned] = useState<number>(380);
  const [claimedTripKeys, setClaimedTripKeys] = useState<string[]>([]);
  const [redeemedRewardIds, setRedeemedRewardIds] = useState<string[]>([]);

  // My Account modal & saved trip history
  const [accountModalOpen, setAccountModalOpen] = useState<boolean>(false);
  const [savedTrips, setSavedTrips] = useState<SavedTripRecord[]>(() => loadSavedTrips());
  const [tripJustSaved, setTripJustSaved] = useState<boolean>(false);

  // Gully Fix reports state (15 pre-filled simulated Pune Metro reports)
  const [gullyReports, setGullyReports] = useState<GullyFixReport[]>(() =>
    loadSavedGullyReports()
  );

  // Toast feedback queue
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Priya's Story Demo Mode (works 100% offline)
  const [priyaStep, setPriyaStep] = useState<number | null>(null);
  const [priyaSummaryOpen, setPriyaSummaryOpen] = useState<boolean>(false);

  // Active mobile bottom tab indicator
  const [mobileTab, setMobileTab] = useState<MobileTab>('plan');

  const t = TRANSLATIONS[language];
  const ext = EXTENDED_COPY[language];

  // Sync theme to document root for Tailwind v4 `@custom-variant dark`
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage restrictions
    }
  }, [theme]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const addToast = useCallback(
    (type: ToastMessage['type'], title: string, subtitle?: string) => {
      const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      setToasts((prev) => [...prev.slice(-2), { id, type, title, subtitle }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 3600);
    },
    []
  );

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const route = useMemo(
    () => computeMetroRoute(originStationId, destination),
    [originStationId, destination]
  );

  const lastMileOptions = useMemo(
    () => computeLastMileOptions(route.exitStation, destination),
    [route.exitStation, destination]
  );

  const autoOption = useMemo(
    () => lastMileOptions.find((o) => o.mode === 'auto')!,
    [lastMileOptions]
  );

  const walkOption = useMemo(
    () => lastMileOptions.find((o) => o.mode === 'walk')!,
    [lastMileOptions]
  );

  const metroExitTimeMin = useMemo(() => {
    const arrMin = parseTimeToMinutes(arrivalTime);
    return arrMin - autoOption.durationMin;
  }, [arrivalTime, autoOption.durationMin]);

  const { riders: poolRiders, clusters: poolClusters } = useMemo(
    () =>
      simulateLastMilePools(
        route.exitStation,
        destination,
        autoOption.costInr,
        metroExitTimeMin,
        poolSeed
      ),
    [route.exitStation, destination, autoOption.costInr, metroExitTimeMin, poolSeed]
  );

  const selectedCluster = useMemo(
    () =>
      poolClusters.find((c) => c.id === selectedClusterId) ?? poolClusters[0] ?? null,
    [poolClusters, selectedClusterId]
  );

  const joinedCluster = useMemo(
    () =>
      joinedClusterId
        ? poolClusters.find((c) => c.id === joinedClusterId) ?? null
        : null,
    [poolClusters, joinedClusterId]
  );

  const activeLastMileMin = useMemo(() => {
    if (activeLastMile === 'pool' && joinedCluster) {
      return autoOption.durationMin + joinedCluster.waitMinutes;
    }
    return (
      lastMileOptions.find((o) => o.mode === activeLastMile)?.durationMin ??
      autoOption.durationMin
    );
  }, [activeLastMile, joinedCluster, autoOption.durationMin, lastMileOptions]);

  const departMinutes = useMemo(() => {
    const arrivalMin = parseTimeToMinutes(arrivalTime);
    return arrivalMin - (route.metroTimeMin + activeLastMileMin);
  }, [arrivalTime, route.metroTimeMin, activeLastMileMin]);

  const hasJoinedPool = activeLastMile === 'pool' && Boolean(joinedCluster);

  const safetyScores = useMemo(
    () => computeLastMileSafetyScores(departMinutes, walkOption.distanceKm),
    [departMinutes, walkOption.distanceKm]
  );

  const offPeakEvaluation = useMemo(
    () => evaluateOffPeakRewards(departMinutes, hasJoinedPool),
    [departMinutes, hasJoinedPool]
  );

  const currentTripRewardKey = `${originStationId}|${destination.name}|${arrivalTime}|${hasJoinedPool ? 'pool' : 'solo'}`;
  const isCurrentTripClaimed = claimedTripKeys.includes(currentTripRewardKey);

  const leaderboard = useMemo<LeaderboardEntry[]>(() => {
    const combined: LeaderboardEntry[] = [
      ...BASE_LEADERBOARD,
      {
        id: 'lb-user',
        name: authUser?.name || 'You',
        initials: authUser?.initials || 'YO',
        points: pointsBalance,
        isUser: true,
      },
    ];
    return combined.sort((a, b) => b.points - a.points);
  }, [pointsBalance, authUser]);

  const crowdForecast = useMemo(
    () => buildCrowdForecast(route, arrivalTime, activeLastMileMin, dayType, pulseContexts),
    [route, arrivalTime, activeLastMileMin, dayType, pulseContexts]
  );

  const recommendedPoolSplitFare = useMemo(
    () => (joinedCluster ?? poolClusters[0])?.splitFareInr ?? Math.ceil(autoOption.costInr / 3),
    [joinedCluster, poolClusters, autoOption.costInr]
  );

  const rickshawSpeakData = useMemo(
    () =>
      buildRickshawSpeak(
        destination,
        activeLastMile,
        autoOption.costInr,
        recommendedPoolSplitFare
      ),
    [destination, activeLastMile, autoOption.costInr, recommendedPoolSplitFare]
  );

  const lastTrainRescuePlan = useMemo(
    () =>
      evaluateLastTrainRescue(
        departMinutes,
        route.exitStation,
        autoOption.costInr,
        recommendedPoolSplitFare
      ),
    [departMinutes, route.exitStation, autoOption.costInr, recommendedPoolSplitFare]
  );

  const impact = useMemo(
    () => computeCommuteImpact(route, lastMileOptions, activeLastMile, joinedCluster),
    [route, lastMileOptions, activeLastMile, joinedCluster]
  );

  const scrollToSection = useCallback((id: string, tab?: MobileTab) => {
    if (tab) setMobileTab(tab);
    window.requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }, []);

  const handleTogglePulseContext = (ctx: PunePulseContext) => {
    setPulseContexts((prev) =>
      prev.includes(ctx) ? prev.filter((item) => item !== ctx) : [...prev, ctx]
    );
  };

  const handlePreviewLastTrain = () => {
    // Sets arrival time so boarding departure is exactly 9:48 PM ("Last train in 12 min")
    const targetDepartMin = 21 * 60 + 48;
    const nextArrival = formatMinutesToTime(
      targetDepartMin + route.metroTimeMin + activeLastMileMin
    );
    setArrivalTime(nextArrival);
    addToast('info', 'Last Train Rescue active', 'Showing 9:48 PM boarding countdown.');
  };

  const handleSubmitQuery = async (overrideQuery?: string) => {
    const raw = (overrideQuery ?? query).trim();
    if (!raw) return;

    setParseError(null);
    setAiSummary(null);

    const looksLikeExactSimplePlace =
      /^[a-zA-Z0-9\s/]+$/.test(raw) &&
      raw.split(/\s+/).length <= 2 &&
      resolveLocalDestination(raw) !== null;

    if (looksLikeExactSimplePlace) {
      const localMatch = resolveLocalDestination(raw)!;
      setDestination(localMatch);
      setJoinedClusterId(null);
      if (activeLastMile === 'pool') setActiveLastMile('auto');
      addToast('success', `Route updated to ${localMatch.name}`);
      return;
    }

    // Offline demo mode: resolve known Pune localities locally when browser is offline
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      const lower = raw.toLowerCase();
      const offlineMatch = KNOWN_DESTINATIONS.find((d) =>
        lower.includes(d.name.toLowerCase().split(' ')[0])
      );
      if (offlineMatch) {
        setDestination(offlineMatch);
        setAiSummary(`${offlineMatch.name} (Offline demo mode)`);
        setJoinedClusterId(null);
        if (activeLastMile === 'pool') setActiveLastMile('auto');
        addToast('info', `Offline demo: ${offlineMatch.name}`);
        return;
      }
    }

    setIsParsing(true);
    try {
      const response = await fetch('/api/parse-trip', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: raw,
          uiLanguage: language,
          currentOriginId: originStationId,
        }),
      });

      const payload = await response.json();
      if (!response.ok) {
        const errText = payload?.error || 'Could not understand your trip right now.';
        setParseError(errText);
        addToast('error', 'Could not parse trip', errText);
        return;
      }

      const data = payload as ParsedTripResponse;
      setDestination({
        name: data.destinationName,
        lat: data.destinationLat,
        lng: data.destinationLng,
        nearestStationId: data.nearestExitStationId,
      });

      if (data.originStationId) {
        setOriginStationId(data.originStationId);
      }
      if (data.arrivalTime) {
        setArrivalTime(data.arrivalTime);
      }
      if (data.dayTypeHint) {
        setDayType(data.dayTypeHint);
      }
      if (data.detectedLanguage && data.detectedLanguage !== language) {
        setLanguage(data.detectedLanguage);
      }
      if (data.friendlySummary) {
        setAiSummary(data.friendlySummary);
      }

      setJoinedClusterId(null);
      if (activeLastMile === 'pool') setActiveLastMile('auto');
      addToast('success', `Route ready for ${data.destinationName}`);
    } catch {
      const errText = 'Network error while connecting to MetroMate parser. Please retry.';
      setParseError(errText);
      addToast('error', 'Connection error', errText);
    } finally {
      setIsParsing(false);
    }
  };

  const handleSelectStationAsDestination = (station: MetroStation) => {
    setQuery(station.name);
    setDestination({
      name: station.name,
      lat: station.lat,
      lng: station.lng,
      nearestStationId: station.id,
      isMetroStation: true,
    });
    setAiSummary(null);
    setParseError(null);
    setJoinedClusterId(null);
    if (activeLastMile === 'pool') setActiveLastMile('walk');
    addToast('info', `Destination set to ${station.name}`);
  };

  const handleShiftArrivalTime = (deltaMinutes: number) => {
    const shifted = formatMinutesToTime(parseTimeToMinutes(arrivalTime) + deltaMinutes);
    setArrivalTime(shifted);
    addToast(
      'success',
      `Arrival adjusted to ${formatTimeDisplay(shifted)}`,
      'Updated crowd gauge and metro schedule.'
    );
  };

  const handleFindPool = () => {
    setPoolActive(true);
    setSelectedClusterId('cluster-best');
  };

  const handleToggleJoinCluster = (clusterId: string) => {
    if (joinedClusterId === clusterId) {
      setJoinedClusterId(null);
      setActiveLastMile('auto');
      addToast('info', 'Left shared auto pool');
    } else {
      setJoinedClusterId(clusterId);
      setSelectedClusterId(clusterId);
      setActiveLastMile('pool');
      const cluster = poolClusters.find((c) => c.id === clusterId);
      addToast(
        'success',
        'Auto pool formed!',
        cluster ? `Split fare ₹${cluster.splitFareInr} with verified riders.` : undefined
      );
    }
  };

  const handleClaimTripPoints = () => {
    if (isCurrentTripClaimed || offPeakEvaluation.totalTripPoints <= 0) return;
    setPointsBalance((prev) => prev + offPeakEvaluation.totalTripPoints);
    setLifetimePointsEarned((prev) => prev + offPeakEvaluation.totalTripPoints);
    setClaimedTripKeys((prev) => [...prev, currentTripRewardKey]);
    addToast(
      'success',
      `+${offPeakEvaluation.totalTripPoints} reward points added!`,
      'Off-peak & eco-commute bonus credited.'
    );
  };

  const handleShiftToOffPeak = () => {
    const targetDepartMin = 10 * 60 + 30;
    const nextArrival = formatMinutesToTime(
      targetDepartMin + route.metroTimeMin + activeLastMileMin
    );
    setArrivalTime(nextArrival);
    addToast('success', 'Shifted to off-peak window', 'Departure set to 10:30 AM.');
  };

  const handleRedeemReward = (reward: RewardItem) => {
    if (redeemedRewardIds.includes(reward.id) || pointsBalance < reward.costPoints) return;
    setPointsBalance((prev) => prev - reward.costPoints);
    setRedeemedRewardIds((prev) => [...prev, reward.id]);
    addToast('success', `Reward unlocked: ${reward.code}`, `${reward.costPoints} pts redeemed.`);
  };

  // Gully Fix report creation & upvote
  const persistGullyReports = (next: GullyFixReport[]) => {
    setGullyReports(next);
    try {
      window.localStorage.setItem(GULLY_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage restrictions
    }
  };

  const handleAddGullyReport = (
    stationId: string,
    problemType: GullyProblemType,
    note: string
  ) => {
    const station = STATION_BY_ID[stationId] ?? route.exitStation;
    const angle = (gullyReports.length * 1.37) % (Math.PI * 2);
    const latOffset = Math.sin(angle) * 0.0055;
    const lngOffset = Math.cos(angle) * 0.0055;

    const newReport: GullyFixReport = {
      id: `gf-${Date.now()}`,
      stationId: station.id,
      problemType,
      note: note || `${ext.gullyFix.problems[problemType]} reported near ${station.name}.`,
      reportedAt: 'Just now',
      lat: station.lat + latOffset,
      lng: station.lng + lngOffset,
      upvotes: 1,
      status: 'open',
      isUserSubmitted: true,
    };
    persistGullyReports([newReport, ...gullyReports]);
    addToast(
      'success',
      'Gully Fix report pinned on map',
      `${getStationDisplayName(station, language)} · ${ext.gullyFix.problems[problemType]}`
    );
  };

  const handleUpvoteGullyReport = (reportId: string) => {
    const next = gullyReports.map((r) =>
      r.id === reportId ? { ...r, upvotes: r.upvotes + 1 } : r
    );
    persistGullyReports(next);
  };

  // Priya's Story Guided Demo Mode (100% offline)
  const applyPriyaStepState = useCallback(
    (stepIdx: number) => {
      const kothrudDest = KNOWN_DESTINATIONS[3]; // Kothrud Paud Rd (exit: Vanaz)
      if (stepIdx === 0) {
        setOriginStationId('civil-court');
        setDestination(kothrudDest);
        setQuery(kothrudDest.name);
        setArrivalTime('09:15');
        setDayType('weekday');
        setPulseContexts([]);
        setPoolActive(false);
        setJoinedClusterId(null);
        setActiveLastMile('auto');
        setSafeTripEnabled(false);
        setAiSummary('Priya’s Aqua Line commute: Civil Court → Vanaz → Kothrud');
        setParseError(null);
        scrollToSection('route-section', 'plan');
      } else if (stepIdx === 1) {
        setPulseContexts(['rain']);
        setArrivalTime('09:00');
        scrollToSection('crowd-section', 'plan');
      } else if (stepIdx === 2) {
        setPoolActive(true);
        setSelectedClusterId('cluster-best');
        setJoinedClusterId('cluster-best');
        setActiveLastMile('pool');
        setSafeTripEnabled(true);
        scrollToSection('pool-section', 'pool');
        addToast('success', 'Pool formed + Safe Trip shield on', '3 verified riders sharing auto.');
      } else if (stepIdx === 3) {
        scrollToSection('landmark-navigator-panel', 'plan');
      } else if (stepIdx === 4) {
        setArrivalTime('10:50'); // Off-peak + pool bonus
        scrollToSection('gully-fix-section', 'gully');
      }
    },
    [scrollToSection, addToast]
  );

  const handleStartPriyaStory = () => {
    setPriyaSummaryOpen(false);
    setPriyaStep(0);
    applyPriyaStepState(0);
    addToast('info', "Playing Priya's story", 'Guided offline Pune Metro walkthrough.');
  };

  const handlePriyaNext = () => {
    if (priyaStep === null) return;
    if (priyaStep < PRIYA_TOTAL_STEPS - 1) {
      const nextStep = priyaStep + 1;
      setPriyaStep(nextStep);
      applyPriyaStepState(nextStep);
    } else {
      setPriyaStep(null);
      setPriyaSummaryOpen(true);
    }
  };

  const handlePriyaExit = () => {
    setPriyaStep(null);
  };

  const totalCo2SavedKg = useMemo(
    () => savedTrips.reduce((sum, trip) => sum + trip.co2SavedKg, 0),
    [savedTrips]
  );

  const persistTrips = (next: SavedTripRecord[]) => {
    setSavedTrips(next);
    try {
      window.localStorage.setItem(TRIPS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage restrictions
    }
  };

  const handleSaveCurrentTrip = () => {
    const newRecord: SavedTripRecord = {
      id: `trip-${Date.now()}`,
      originStationId,
      destination,
      arrivalTime,
      lastMileMode: activeLastMile,
      totalFareInr: impact.activeTripCostInr,
      co2SavedKg: impact.co2SavedKg,
      pointsEarned: offPeakEvaluation.totalTripPoints,
      savedAtLabel: `Today · ${formatTimeDisplay(arrivalTime)}`,
    };
    persistTrips([newRecord, ...savedTrips]);
    setTripJustSaved(true);
    addToast('success', 'Trip saved to My Account', `${route.origin.name} → ${destination.name}`);
    window.setTimeout(() => setTripJustSaved(false), 2000);
  };

  const handleReplayTrip = (trip: SavedTripRecord) => {
    setOriginStationId(trip.originStationId);
    setDestination(trip.destination);
    setQuery(trip.destination.name);
    setArrivalTime(trip.arrivalTime);
    if (trip.lastMileMode === 'pool') {
      setPoolActive(true);
      setSelectedClusterId('cluster-best');
      setJoinedClusterId('cluster-best');
      setActiveLastMile('pool');
    } else {
      setJoinedClusterId(null);
      setActiveLastMile(trip.lastMileMode);
    }
    setAiSummary(null);
    setParseError(null);
    setAccountModalOpen(false);
    scrollToSection('plan-section', 'plan');
    addToast('info', 'Replayed saved trip', trip.destination.name);
  };

  const handleDeleteSavedTrip = (tripId: string) => {
    persistTrips(savedTrips.filter((tItem) => tItem.id !== tripId));
    addToast('info', 'Saved trip removed');
  };

  const handleLoginSuccess = (user: AuthUser) => {
    setAuthUser(user);
    try {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    } catch {
      // Ignore storage restrictions
    }
    addToast('success', `Welcome, ${user.name}!`, 'Pune Metro commute planner ready.');
  };

  const handleSignOut = () => {
    setAuthUser(null);
    setPriyaStep(null);
    setPriyaSummaryOpen(false);
    try {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    } catch {
      // Ignore storage restrictions
    }
  };

  if (!authUser) {
    return (
      <LoginPage
        language={language}
        onLanguageChange={setLanguage}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        t={t}
        onLoginSuccess={handleLoginSuccess}
      />
    );
  }

  return (
    <div className="min-h-screen mm-canvas mm-screen-enter text-[#1A1228] dark:text-[#F4F1FA] flex flex-col transition-colors duration-200">
      {/* Dark Purple Gradient 3-Zone Header */}
      <header className="sticky top-0 z-40 h-14 bg-gradient-to-r from-[#240B4D] via-[#3B1278] to-[#5B21B6] text-white border-b border-white/10 shadow-[0_6px_24px_-8px_rgba(36,11,77,0.65)]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-6">
          {/* Zone 1: Single-line Inverted Brand Logo & Wordmark */}
          <a
            href="#plan-section"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('plan-section', 'plan');
            }}
            className="inline-flex items-center whitespace-nowrap shrink-0 min-h-[44px]"
          >
            <MetroMateLogo size="sm" inverted />
          </a>

          {/* Zone 2: 4 Clean Single-Line Nav Links */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#DDD6FE]"
            aria-label="Primary navigation"
          >
            <a
              href="#plan-section"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('plan-section', 'plan');
              }}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-2"
            >
              {t.nav.plan}
            </a>
            <a
              href="#map-section"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('map-section', 'map');
              }}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-2"
            >
              {t.nav.map}
            </a>
            <a
              href="#pool-section"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('pool-section', 'pool');
              }}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-2"
            >
              {t.nav.pool}
            </a>
            <a
              href="#gully-fix-section"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('gully-fix-section', 'gully');
              }}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0 py-2"
            >
              {ext.gullyNavLabel}
            </a>
          </nav>

          {/* Zone 3: 1 Primary Orange Action */}
          <div className="shrink-0">
            <RippleButton
              type="button"
              onClick={() => {
                scrollToSection('pool-section', 'pool');
                if (!poolActive) handleFindPool();
              }}
              className="min-h-[44px] px-4 py-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs sm:text-sm font-semibold shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.pool.findPoolCta}
            </RippleButton>
          </div>
        </div>
      </header>

      {/* Guided Step Indicator during "Play Priya's story" */}
      {priyaStep !== null && (
        <PriyaStoryStepBar
          stepIndex={priyaStep}
          totalSteps={PRIYA_TOTAL_STEPS}
          language={language}
          onNext={handlePriyaNext}
          onExit={handlePriyaExit}
        />
      )}

      {/* Main Responsive Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-5 pb-24 lg:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left Column: Planner + Route & Landmark Navigator + Rescue/Rickshaw + Safe Trip + Crowd */}
          <div className="lg:col-span-5 space-y-5">
            <div className="mm-stagger" style={{ animationDelay: '0ms' }}>
              <TripPlannerCard
                user={authUser}
                onOpenAccount={() => setAccountModalOpen(true)}
                onSignOut={handleSignOut}
                theme={theme}
                onToggleTheme={handleToggleTheme}
                onStartPriyaStory={handleStartPriyaStory}
                query={query}
                onQueryChange={setQuery}
                originStationId={originStationId}
                onOriginChange={(id) => {
                  setOriginStationId(id);
                  setJoinedClusterId(null);
                }}
                arrivalTime={arrivalTime}
                onArrivalTimeChange={setArrivalTime}
                onPreviewLastTrain={handlePreviewLastTrain}
                dayType={dayType}
                onDayTypeChange={setDayType}
                language={language}
                onLanguageChange={setLanguage}
                t={t}
                isParsing={isParsing}
                aiSummary={aiSummary}
                parseError={parseError}
                onSubmitQuery={handleSubmitQuery}
              />
            </div>

            <div className="mm-stagger" style={{ animationDelay: '65ms' }}>
              <RouteAndLastMileCard
                route={route}
                lastMileOptions={lastMileOptions}
                activeLastMile={activeLastMile}
                onSelectLastMile={setActiveLastMile}
                joinedCluster={joinedCluster}
                arrivalTime={arrivalTime}
                language={language}
                t={t}
                safeTripEnabled={safeTripEnabled}
                safetyScores={safetyScores}
                onSaveTrip={handleSaveCurrentTrip}
                tripJustSaved={tripJustSaved}
                routeHighlighted={priyaStep === 0}
                landmarkHighlighted={priyaStep === 3}
                onNotify={addToast}
              />
            </div>

            {lastTrainRescuePlan.isActive && (
              <div className="mm-stagger" style={{ animationDelay: '110ms' }}>
                <LastTrainRescueCard
                  plan={lastTrainRescuePlan}
                  hasJoinedPool={hasJoinedPool}
                  safeTripEnabled={safeTripEnabled}
                  t={t}
                  onSelectBus={() => {
                    setJoinedClusterId(null);
                    setActiveLastMile('bus');
                    addToast('info', 'Selected last PMPML bus option');
                  }}
                  onJoinRescuePool={() => {
                    setPoolActive(true);
                    setSelectedClusterId('cluster-best');
                    setJoinedClusterId('cluster-best');
                    setActiveLastMile('pool');
                    addToast('success', 'Joined late-night rescue pool');
                  }}
                  onEnableSafeTrip={() => {
                    setSafeTripEnabled(true);
                    addToast('success', 'Safe Trip shield activated');
                  }}
                />
              </div>
            )}

            {activeLastMile !== 'walk' && (
              <div className="mm-stagger" style={{ animationDelay: '130ms' }}>
                <RickshawSpeakCard data={rickshawSpeakData} t={t} />
              </div>
            )}

            <div className="mm-stagger" style={{ animationDelay: '180ms' }}>
              <SafeTripCard
                enabled={safeTripEnabled}
                onToggle={(next) => {
                  setSafeTripEnabled(next);
                  addToast(
                    next ? 'success' : 'info',
                    next ? 'Safe Trip mode enabled' : 'Safe Trip mode turned off'
                  );
                }}
                route={route}
                safetyScores={safetyScores}
                activeLastMile={activeLastMile}
                language={language}
                t={t}
                highlighted={priyaStep === 2}
                onSelectPoolMode={() => {
                  if (!poolActive) handleFindPool();
                  scrollToSection('pool-section', 'pool');
                }}
                onSelectLastMile={setActiveLastMile}
                onNotify={addToast}
              />
            </div>

            <div className="mm-stagger" style={{ animationDelay: '230ms' }}>
              <CrowdPredictionCard
                forecast={crowdForecast}
                activeContexts={pulseContexts}
                onToggleContext={handleTogglePulseContext}
                language={language}
                t={t}
                highlighted={priyaStep === 1}
                onShiftArrivalTime={handleShiftArrivalTime}
              />
            </div>
          </div>

          {/* Right Column: Dark-Styled Map + Gully Fix (only new home card) + Pool + Rewards + Impact */}
          <div className="lg:col-span-7 space-y-5">
            <div className="mm-stagger" style={{ animationDelay: '45ms' }}>
              <PuneMetroMap
                route={route}
                arrivalTime={arrivalTime}
                dayType={dayType}
                activeContexts={pulseContexts}
                language={language}
                t={t}
                poolActive={poolActive}
                poolRiders={poolRiders}
                selectedCluster={selectedCluster}
                gullyReports={gullyReports}
                highlighted={priyaStep === 0}
                onSelectOrigin={(id) => {
                  setOriginStationId(id);
                  setJoinedClusterId(null);
                }}
                onSelectStationAsDestination={handleSelectStationAsDestination}
              />
            </div>

            <div className="mm-stagger" style={{ animationDelay: '115ms' }}>
              <LastMilePoolCard
                exitStation={route.exitStation}
                destinationName={destination.name}
                poolActive={poolActive}
                clusters={poolClusters}
                selectedClusterId={selectedClusterId}
                joinedClusterId={joinedClusterId}
                language={language}
                t={t}
                highlighted={priyaStep === 2}
                onFindPool={handleFindPool}
                onShuffleRiders={() => {
                  setPoolSeed((s) => s + 1);
                  setJoinedClusterId(null);
                  if (activeLastMile === 'pool') setActiveLastMile('auto');
                  addToast('info', 'Refreshed nearby commuter matches');
                }}
                onSelectCluster={setSelectedClusterId}
                onToggleJoinCluster={handleToggleJoinCluster}
              />
            </div>

            {/* Single New Home Card: Gully Fix + Last-Mile Health Scores + Authorities Insights */}
            <div className="mm-stagger" style={{ animationDelay: '175ms' }}>
              <GullyFixCard
                reports={gullyReports}
                activeStationId={route.exitStation.id}
                language={language}
                highlighted={priyaStep === 4}
                onAddReport={handleAddGullyReport}
                onUpvoteReport={handleUpvoteGullyReport}
              />
            </div>

            <div className="mm-stagger" style={{ animationDelay: '225ms' }}>
              <OffPeakRewardsCard
                evaluation={offPeakEvaluation}
                pointsBalance={pointsBalance}
                tripClaimed={isCurrentTripClaimed}
                hasJoinedPool={hasJoinedPool}
                rewards={MOCK_REWARDS}
                redeemedRewardIds={redeemedRewardIds}
                leaderboard={leaderboard}
                t={t}
                highlighted={priyaStep === 4}
                onClaimTripPoints={handleClaimTripPoints}
                onShiftToOffPeak={handleShiftToOffPeak}
                onRedeemReward={handleRedeemReward}
              />
            </div>

            <div className="mm-stagger" style={{ animationDelay: '275ms' }}>
              <ImpactCard
                impact={impact}
                isPoolActive={hasJoinedPool}
                t={t}
              />
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Thumb-Zone Bottom Bar (48px tap targets, Light & Dark glass) */}
      <nav
        aria-label="Mobile sections"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/92 dark:bg-[#160D29]/95 backdrop-blur-xl border-t border-[#E6E0F2] dark:border-purple-300/15 pb-safe"
      >
        <div className="grid grid-cols-4 h-16 max-w-lg mx-auto">
          {(
            [
              { id: 'plan', target: 'plan-section', label: t.nav.plan, icon: Compass },
              { id: 'map', target: 'map-section', label: t.nav.map, icon: MapIcon },
              { id: 'pool', target: 'pool-section', label: t.nav.pool, icon: Users },
              { id: 'gully', target: 'gully-fix-section', label: ext.gullyNavLabel, icon: Wrench },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = mobileTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => scrollToSection(tab.target, tab.id)}
                className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                  active
                    ? 'text-[#EA580C]'
                    : 'text-[#645A73] dark:text-[#A99DC4] hover:text-[#3B1278] dark:hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[11px] font-semibold tracking-tight whitespace-nowrap">
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* My Account Modal */}
      <MyAccountModal
        open={accountModalOpen}
        onClose={() => setAccountModalOpen(false)}
        user={authUser}
        savedTrips={savedTrips}
        totalCo2SavedKg={totalCo2SavedKg}
        lifetimePoints={lifetimePointsEarned}
        currentPointsBalance={pointsBalance}
        currentTripSummary={`${getStationDisplayName(route.origin, language)} → ${destination.name} · ₹${impact.activeTripCostInr}`}
        currentTripJustSaved={tripJustSaved}
        language={language}
        t={t}
        onSaveCurrentTrip={handleSaveCurrentTrip}
        onReplayTrip={handleReplayTrip}
        onDeleteTrip={handleDeleteSavedTrip}
        onSignOut={handleSignOut}
      />

      {/* Priya's Story Animated Summary Modal */}
      <PriyaSummaryModal
        open={priyaSummaryOpen}
        language={language}
        onReplay={handleStartPriyaStory}
        onClose={() => setPriyaSummaryOpen(false)}
      />

      {/* Toast Notifications */}
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
