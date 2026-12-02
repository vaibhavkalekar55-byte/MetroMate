import type {
  CommuteImpact,
  CrowdForecast,
  CrowdLevel,
  DayType,
  DestinationPoint,
  LastMileMode,
  LastMileOption,
  LastMileSafetyScore,
  LastTrainRescuePlan,
  LeaderboardEntry,
  MetroLine,
  MetroRoutePlan,
  MetroStation,
  OffPeakEvaluation,
  PoolCluster,
  PunePulseContext,
  RewardItem,
  RickshawSpeakData,
  RouteSegment,
  SafetyTier,
  SavedTripRecord,
  SimulatedRider,
  StationCrowdEstimate,
} from '../types/metro';

// Hardcoded 8 Pune Metro stations with approximate real Pune coordinates and Purple/Aqua line assignments
export const PUNE_METRO_STATIONS: MetroStation[] = [
  {
    id: 'pcmc',
    name: 'PCMC',
    nameHi: 'पीसीएमसी',
    nameMr: 'पीसीएमसी',
    lat: 18.6279,
    lng: 73.8009,
    lines: ['Purple'],
    areaLabel: 'Pimpri-Chinchwad',
    busynessFactor: 1.12,
  },
  {
    id: 'civil-court',
    name: 'Civil Court',
    nameHi: 'सिविल कोर्ट',
    nameMr: 'दिवाणी न्यायालय',
    lat: 18.5314,
    lng: 73.8516,
    lines: ['Purple', 'Aqua'],
    isInterchange: true,
    areaLabel: 'Shivajinagar Interchange',
    busynessFactor: 1.24,
  },
  {
    id: 'budhwar-peth',
    name: 'Budhwar Peth',
    nameHi: 'बुधवार पेठ',
    nameMr: 'बुधवार पेठ',
    lat: 18.5177,
    lng: 73.8567,
    lines: ['Purple'],
    areaLabel: 'Old City / Laxmi Rd',
    busynessFactor: 0.96,
  },
  {
    id: 'mandai',
    name: 'Mandai',
    nameHi: 'मंडई',
    nameMr: 'मंडई',
    lat: 18.5105,
    lng: 73.8560,
    lines: ['Purple'],
    areaLabel: 'Mahatma Phule Market',
    busynessFactor: 1.02,
  },
  {
    id: 'swargate',
    name: 'Swargate',
    nameHi: 'स्वारगेट',
    nameMr: 'स्वारगेट',
    lat: 18.5018,
    lng: 73.8636,
    lines: ['Purple'],
    areaLabel: 'South Transit Hub',
    busynessFactor: 1.18,
  },
  {
    id: 'vanaz',
    name: 'Vanaz',
    nameHi: 'वनाज',
    nameMr: 'वनाझ',
    lat: 18.5112,
    lng: 73.8077,
    lines: ['Aqua'],
    areaLabel: 'Kothrud West',
    busynessFactor: 1.05,
  },
  {
    id: 'garware-college',
    name: 'Garware College',
    nameHi: 'गरवारे कॉलेज',
    nameMr: 'गरवारे कॉलेज',
    lat: 18.5150,
    lng: 73.8371,
    lines: ['Aqua'],
    areaLabel: 'Deccan / Karve Rd',
    busynessFactor: 0.92,
  },
  {
    id: 'ramwadi',
    name: 'Ramwadi',
    nameHi: 'रामवाड़ी',
    nameMr: 'रामवाडी',
    lat: 18.5567,
    lng: 73.9045,
    lines: ['Aqua'],
    areaLabel: 'Viman Nagar / Kalyani',
    busynessFactor: 1.14,
  },
];

export const STATION_BY_ID: Record<string, MetroStation> = Object.fromEntries(
  PUNE_METRO_STATIONS.map((s) => [s.id, s])
);

// Ordered corridors matching real Pune Metro topology
export const PURPLE_LINE_ORDER = ['pcmc', 'civil-court', 'budhwar-peth', 'mandai', 'swargate'];
export const AQUA_LINE_ORDER = ['vanaz', 'garware-college', 'civil-court', 'ramwadi'];

// Popular Pune destinations for instant autocomplete & realistic last-mile routing
export const KNOWN_DESTINATIONS: DestinationPoint[] = [
  { name: 'Hinjewadi Phase 1', lat: 18.5913, lng: 73.7389, nearestStationId: 'pcmc' },
  { name: 'Baner High Street', lat: 18.5590, lng: 73.7868, nearestStationId: 'vanaz' },
  { name: 'Viman Nagar', lat: 18.5679, lng: 73.9143, nearestStationId: 'ramwadi' },
  { name: 'Kothrud Paud Rd', lat: 18.5074, lng: 73.8077, nearestStationId: 'vanaz' },
  { name: 'FC Road / Deccan', lat: 18.5204, lng: 73.8415, nearestStationId: 'garware-college' },
  { name: 'Kharadi IT Park', lat: 18.5515, lng: 73.9428, nearestStationId: 'ramwadi' },
  { name: 'Wakad Bridge', lat: 18.5987, lng: 73.7615, nearestStationId: 'pcmc' },
  { name: 'Koregaon Park', lat: 18.5362, lng: 73.8940, nearestStationId: 'ramwadi' },
  { name: 'Katraj Chowk', lat: 18.4575, lng: 73.8677, nearestStationId: 'swargate' },
  { name: 'Shivajinagar', lat: 18.5308, lng: 73.8475, nearestStationId: 'civil-court' },
  { name: 'Laxmi Road', lat: 18.5158, lng: 73.8548, nearestStationId: 'budhwar-peth' },
  { name: 'Pune Airport', lat: 18.5821, lng: 73.9197, nearestStationId: 'ramwadi' },
  ...PUNE_METRO_STATIONS.map((s) => ({
    name: `${s.name} Metro`,
    lat: s.lat,
    lng: s.lng,
    nearestStationId: s.id,
    isMetroStation: true,
  })),
];

export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export function findNearestStation(lat: number, lng: number): MetroStation {
  let best = PUNE_METRO_STATIONS[0];
  let bestDist = Infinity;
  for (const station of PUNE_METRO_STATIONS) {
    const d = haversineKm(lat, lng, station.lat, station.lng);
    if (d < bestDist) {
      bestDist = d;
      best = station;
    }
  }
  return best;
}

export function resolveLocalDestination(query: string): DestinationPoint | null {
  const q = query.trim().toLowerCase();
  if (!q) return null;

  const exactStation = PUNE_METRO_STATIONS.find(
    (s) => s.name.toLowerCase() === q || s.id === q
  );
  if (exactStation) {
    return {
      name: exactStation.name,
      lat: exactStation.lat,
      lng: exactStation.lng,
      nearestStationId: exactStation.id,
      isMetroStation: true,
    };
  }

  const exactKnown = KNOWN_DESTINATIONS.find(
    (d) =>
      d.name.toLowerCase() === q ||
      (q.length >= 4 && d.name.toLowerCase().includes(q)) ||
      (q === 'hinjewadi' && d.name.toLowerCase().includes('hinjewadi'))
  );
  return exactKnown ?? null;
}

// Segment travel duration in minutes between adjacent hardcoded stations on our simplified graph
const EDGE_MINUTES: Record<string, number> = {
  'pcmc|civil-court': 21,
  'civil-court|budhwar-peth': 4,
  'budhwar-peth|mandai': 3,
  'mandai|swargate': 3,
  'vanaz|garware-college': 8,
  'garware-college|civil-court': 6,
  'civil-court|ramwadi': 14,
};

function getEdgeMinutes(a: string, b: string): number {
  return EDGE_MINUTES[`${a}|${b}`] ?? EDGE_MINUTES[`${b}|${a}`] ?? 5;
}

function buildLineSlice(line: MetroLine, fromId: string, toId: string): RouteSegment {
  const order = line === 'Purple' ? PURPLE_LINE_ORDER : AQUA_LINE_ORDER;
  const fromIdx = order.indexOf(fromId);
  const toIdx = order.indexOf(toId);
  const step = fromIdx <= toIdx ? 1 : -1;
  const ids: string[] = [];
  for (let i = fromIdx; step > 0 ? i <= toIdx : i >= toIdx; i += step) {
    ids.push(order[i]);
  }
  const stations = ids.map((id) => STATION_BY_ID[id]);
  let durationMin = 0;
  let distanceKm = 0;
  for (let i = 0; i < stations.length - 1; i++) {
    durationMin += getEdgeMinutes(stations[i].id, stations[i + 1].id);
    distanceKm += haversineKm(
      stations[i].lat,
      stations[i].lng,
      stations[i + 1].lat,
      stations[i + 1].lng
    ) * 1.15;
  }
  return {
    line,
    stations,
    durationMin,
    distanceKm: Number(distanceKm.toFixed(1)),
  };
}

export function computeMetroRoute(
  originId: string,
  destination: DestinationPoint
): MetroRoutePlan {
  const origin = STATION_BY_ID[originId] ?? STATION_BY_ID['swargate'];
  const exitStation =
    STATION_BY_ID[destination.nearestStationId] ??
    findNearestStation(destination.lat, destination.lng);

  if (origin.id === exitStation.id) {
    return {
      origin,
      exitStation,
      destination,
      segments: [
        {
          line: origin.lines[0],
          stations: [origin],
          durationMin: 0,
          distanceKm: 0,
        },
      ],
      allStations: [origin],
      interchangeStation: null,
      metroTimeMin: 0,
      metroFareInr: 0,
      metroDistanceKm: 0,
      stopsCount: 0,
    };
  }

  // Check if both stations share a single line
  const sharedLine = origin.lines.find((line) => exitStation.lines.includes(line));
  let segments: RouteSegment[] = [];
  let interchangeStation: MetroStation | null = null;

  if (sharedLine) {
    segments = [buildLineSlice(sharedLine, origin.id, exitStation.id)];
  } else {
    // Route through Civil Court interchange
    const firstLine = origin.lines[0];
    const secondLine = exitStation.lines[0];
    interchangeStation = STATION_BY_ID['civil-court'];
    segments = [
      buildLineSlice(firstLine, origin.id, 'civil-court'),
      buildLineSlice(secondLine, 'civil-court', exitStation.id),
    ];
  }

  const allStations: MetroStation[] = [];
  for (const seg of segments) {
    for (const st of seg.stations) {
      if (allStations[allStations.length - 1]?.id !== st.id) {
        allStations.push(st);
      }
    }
  }

  const interchangeBuffer = interchangeStation ? 4 : 0;
  const metroTimeMin =
    segments.reduce((sum, s) => sum + s.durationMin, 0) + interchangeBuffer;
  const metroDistanceKm = Number(
    segments.reduce((sum, s) => sum + s.distanceKm, 0).toFixed(1)
  );
  const stopsCount = Math.max(0, allStations.length - 1);

  // Pune Metro realistic fare slab: ₹10 base up to ₹35
  let metroFareInr = 10;
  if (metroDistanceKm > 2) metroFareInr = 15;
  if (metroDistanceKm > 5) metroFareInr = 20;
  if (metroDistanceKm > 9) metroFareInr = 25;
  if (metroDistanceKm > 13) metroFareInr = 30;
  if (metroDistanceKm > 17) metroFareInr = 35;

  return {
    origin,
    exitStation,
    destination,
    segments,
    allStations,
    interchangeStation,
    metroTimeMin,
    metroFareInr,
    metroDistanceKm,
    stopsCount,
  };
}

const PMPML_FEEDERS: Record<string, string> = {
  pcmc: 'PMPML Feeder MF-11 · Hinjewadi IT Shuttle',
  'civil-court': 'PMPML Feeder MF-04 · Shivajinagar Loop',
  'budhwar-peth': 'PMPML Route 50 · City Core Shuttle',
  mandai: 'PMPML Route 2 · Swargate–Mandai',
  swargate: 'PMPML BRT 10 · Katraj Corridor',
  vanaz: 'PMPML Feeder MF-08 · Baner–Kothrud',
  'garware-college': 'PMPML Route 115 · Deccan–FC Road',
  ramwadi: 'PMPML Feeder MF-14 · Viman Nagar / Kharadi',
};

export function computeLastMileOptions(
  exitStation: MetroStation,
  destination: DestinationPoint
): LastMileOption[] {
  const straightKm = haversineKm(
    exitStation.lat,
    exitStation.lng,
    destination.lat,
    destination.lng
  );
  // Road factor 1.28 with minimum 0.35 km if distinct destination
  const roadKm = destination.isMetroStation
    ? 0.2
    : Number(Math.max(0.4, straightKm * 1.28).toFixed(1));

  const walkMin = Math.max(3, Math.round(roadKm * 12.5));
  const bikeMin = Math.max(3, Math.round(roadKm * 3.6 + 2));
  const bikeCost = roadKm <= 2 ? 15 : roadKm <= 5 ? 25 : 35;
  const autoMin = Math.max(4, Math.round(roadKm * 2.8 + 3));
  // Pune Auto meter: ₹25 base for 1.5 km + ₹17/km thereafter
  const autoCost = Math.round(25 + Math.max(0, roadKm - 1.5) * 17);
  const busMin = Math.max(8, Math.round(roadKm * 3.8 + 7));
  const busCost = roadKm <= 3 ? 10 : roadKm <= 7 ? 15 : 20;

  return [
    {
      mode: 'walk',
      distanceKm: roadKm,
      durationMin: walkMin,
      costInr: 0,
      routeHint: roadKm <= 1.2 ? 'Direct footpath' : 'Long walk along main road',
      recommended: roadKm <= 1.1,
      longWalkWarning: roadKm > 2.2,
    },
    {
      mode: 'bike',
      distanceKm: roadKm,
      durationMin: bikeMin,
      costInr: bikeCost,
      routeHint: 'Metro e-bike dock near Exit 1',
      recommended: roadKm > 1.1 && roadKm <= 2.4,
    },
    {
      mode: 'auto',
      distanceKm: roadKm,
      durationMin: autoMin,
      costInr: autoCost,
      routeHint: 'Metered Pune auto stand at Gate 2',
      recommended: roadKm > 2.4 && roadKm <= 4.5,
    },
    {
      mode: 'bus',
      distanceKm: roadKm,
      durationMin: busMin,
      costInr: busCost,
      routeHint: PMPML_FEEDERS[exitStation.id] ?? 'PMPML Metro Feeder Bus',
      recommended: roadKm > 4.5,
    },
  ];
}

export function parseTimeToMinutes(timeStr: string): number {
  const [hStr, mStr] = timeStr.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (!Number.isFinite(h) || !Number.isFinite(m)) return 9 * 60 + 30;
  return ((h % 24) + 24) % 24 * 60 + (((m % 60) + 60) % 60);
}

export function formatMinutesToTime(totalMin: number): string {
  const normalized = ((Math.round(totalMin) % 1440) + 1440) % 1440;
  const h = Math.floor(normalized / 60);
  const m = normalized % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
}

export function formatTimeDisplay(timeStr: string): string {
  const mins = parseTimeToMinutes(timeStr);
  const h24 = Math.floor(mins / 60);
  const m = mins % 60;
  const period = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${period}`;
}

// Deterministic heuristic crowd score (0-100) from time of day, weekday/weekend, and station busyness
const OLD_CITY_STATIONS = new Set(['mandai', 'budhwar-peth', 'swargate', 'civil-court']);
const MATCH_HOTSPOT_STATIONS = new Set(['pcmc', 'civil-court', 'garware-college']);
const EXAM_HOTSPOT_STATIONS = new Set(['garware-college', 'vanaz', 'civil-court']);

export function getPunePulseMultiplier(
  stationId: string,
  activeContexts: PunePulseContext[]
): number {
  let multiplier = 1;
  if (activeContexts.includes('rain')) {
    multiplier += 0.35; // ~30–40% surge during Pune monsoon/heavy rain
  }
  if (activeContexts.includes('festival')) {
    multiplier += OLD_CITY_STATIONS.has(stationId) ? 0.38 : 0.22;
  }
  if (activeContexts.includes('match')) {
    multiplier += MATCH_HOTSPOT_STATIONS.has(stationId) ? 0.26 : 0.16;
  }
  if (activeContexts.includes('exam')) {
    multiplier += EXAM_HOTSPOT_STATIONS.has(stationId) ? 0.24 : 0.14;
  }
  return multiplier;
}

export function estimateStationCrowdScore(
  station: MetroStation,
  timeMinutes: number,
  dayType: DayType,
  activeContexts: PunePulseContext[] = []
): { score: number; level: CrowdLevel } {
  const hour = timeMinutes / 60;
  let base = 24;

  if (dayType === 'weekday') {
    // Morning rush peak around 9:15 AM, evening rush peak around 6:30 PM
    const morningPeak = 64 * Math.exp(-Math.pow((hour - 9.2) / 1.35, 2));
    const eveningPeak = 68 * Math.exp(-Math.pow((hour - 18.4) / 1.5, 2));
    const middayPlateau = hour >= 11 && hour <= 16.2 ? 16 : 0;
    base = 18 + morningPeak + eveningPeak + middayPlateau;
  } else {
    // Weekend: relaxed mornings, lively shopping/mall rush 16:30-20:30
    const afternoonWave = 44 * Math.exp(-Math.pow((hour - 17.8) / 2.4, 2));
    const lateMorning = 20 * Math.exp(-Math.pow((hour - 12.0) / 1.8, 2));
    base = 16 + afternoonWave + lateMorning;
  }

  const pulseMult = getPunePulseMultiplier(station.id, activeContexts);
  const score = Math.max(
    12,
    Math.min(98, Math.round(base * station.busynessFactor * pulseMult))
  );
  const level: CrowdLevel = score >= 68 ? 'High' : score >= 42 ? 'Medium' : 'Low';
  return { score, level };
}

export function buildCrowdForecast(
  route: MetroRoutePlan,
  arrivalTime: string,
  lastMileMin: number,
  dayType: DayType,
  activeContexts: PunePulseContext[] = []
): CrowdForecast {
  const arrivalMin = parseTimeToMinutes(arrivalTime);
  const metroExitMin = arrivalMin - lastMileMin;
  const boardingMin = metroExitMin - route.metroTimeMin;

  const stations = route.allStations;
  const stationEstimates: StationCrowdEstimate[] = stations.map((station, idx) => {
    const progress = stations.length > 1 ? idx / (stations.length - 1) : 0;
    const estMin = boardingMin + progress * route.metroTimeMin;
    const { score, level } = estimateStationCrowdScore(
      station,
      estMin,
      dayType,
      activeContexts
    );
    return {
      station,
      level,
      score,
      arrivalWindow: formatTimeDisplay(formatMinutesToTime(estMin)),
    };
  });

  let peakEst = stationEstimates[0];
  for (const est of stationEstimates) {
    if (est.score > peakEst.score) peakEst = est;
  }

  const avgScore = Math.round(
    stationEstimates.reduce((sum, e) => sum + e.score, 0) / Math.max(1, stationEstimates.length)
  );
  const overallLevel: CrowdLevel =
    peakEst.score >= 70 || avgScore >= 65
      ? 'High'
      : peakEst.score >= 45 || avgScore >= 42
        ? 'Medium'
        : 'Low';

  // Determine best calm-coach advice by comparing -15m and +15m
  const earlierScore = estimateStationCrowdScore(
    peakEst.station,
    boardingMin - 15,
    dayType,
    activeContexts
  ).score;
  const laterScore = estimateStationCrowdScore(
    peakEst.station,
    boardingMin + 15,
    dayType,
    activeContexts
  ).score;

  let tipKey: CrowdForecast['tipKey'] = 'calmNow';
  let shiftMinutes = 0;

  if (dayType === 'weekend' && overallLevel === 'Low') {
    tipKey = 'weekendCalm';
    shiftMinutes = 0;
  } else if (overallLevel === 'High' || overallLevel === 'Medium') {
    if (laterScore <= earlierScore) {
      tipKey = 'leaveLater';
      shiftMinutes = 15;
    } else {
      tipKey = 'leaveEarlier';
      shiftMinutes = -15;
    }
  } else {
    tipKey = 'calmNow';
    shiftMinutes = 0;
  }

  // Pune Pulse context boost & tailored tip
  const pulseBoostPercent = Math.round(
    (getPunePulseMultiplier(peakEst.station.id, activeContexts) - 1) * 100
  );
  let pulseTip: string | null = null;
  let pulseShiftMinutes = 0;

  if (activeContexts.includes('rain')) {
    const rainWindowLabel =
      boardingMin >= 16 * 60 && boardingMin <= 19 * 60 + 30
        ? '6:00 PM'
        : formatTimeDisplay(formatMinutesToTime(boardingMin));
    const calmerLeaveTime =
      boardingMin >= 16 * 60 && boardingMin <= 19 * 60 + 30
        ? '5:15 PM'
        : formatTimeDisplay(formatMinutesToTime(boardingMin - 45));
    pulseTip = `Heavy rain expected around ${rainWindowLabel} (+35% surge). Leave at ${calmerLeaveTime} for a calmer coach.`;
    pulseShiftMinutes = -45;
  } else if (activeContexts.includes('festival')) {
    pulseTip =
      'Ganeshotsav pandal crowds spike near Mandai & Budhwar Peth. Leave 30 min earlier for a calmer coach.';
    pulseShiftMinutes = -30;
  } else if (activeContexts.includes('match')) {
    pulseTip =
      'Match day rush toward PCMC & Shivajinagar. Board 25 min earlier to beat stadium-bound crowds.';
    pulseShiftMinutes = -25;
  } else if (activeContexts.includes('exam')) {
    pulseTip =
      'Exam day student rush around Garware College & Vanaz. Leave 20 min earlier for easier boarding.';
    pulseShiftMinutes = -20;
  }

  // Hourly profile around the user's boarding window (6 slots across the day)
  const sampleHours = [7, 9, 12, 15, 18, 21];
  const hourlyProfile = sampleHours.map((h) => {
    const { score, level } = estimateStationCrowdScore(
      peakEst.station,
      h * 60 + 15,
      dayType,
      activeContexts
    );
    const label = h === 12 ? '12p' : h > 12 ? `${h - 12}p` : `${h}a`;
    return { hour: h, label, score, level };
  });

  return {
    stationEstimates,
    overallLevel,
    peakStation: peakEst.station,
    tipKey,
    shiftMinutes,
    hourlyProfile,
    activeContexts,
    pulseBoostPercent,
    pulseTip,
    pulseShiftMinutes,
  };
}

// Realistic Pune commuter personas for the 8 simulated last-mile pool users
const RIDER_POOL_NAMES = [
  { name: 'Aarav Kulkarni', initials: 'AK' },
  { name: 'Sneha Deshmukh', initials: 'SD' },
  { name: 'Rohan Joshi', initials: 'RJ' },
  { name: 'Priya Patil', initials: 'PP' },
  { name: 'Omkar Gokhale', initials: 'OG' },
  { name: 'Tanvi Bhosale', initials: 'TB' },
  { name: 'Siddharth Nair', initials: 'SN' },
  { name: 'Meera Sawant', initials: 'MS' },
];

const LOCAL_SUBZONES: Record<string, { primary: string[]; secondary: string[]; tertiary: string[] }> = {
  pcmc: {
    primary: ['Phase 1 Infosys Circle', 'Wipro Circle Gate 2', 'Mezza 9 Chowk'],
    secondary: ['Wakad Bhumkar Chowk', 'Balewadi Phata', 'Wakad Bridge'],
    tertiary: ['Dange Chowk', 'Chinchwad Link Rd'],
  },
  vanaz: {
    primary: ['Baner High Street', 'Balewadi Stadium Rd', 'Pashan Sus Rd'],
    secondary: ['Kothrud Bus Depot', 'Paud Road MIT Gate', 'Karve Statue'],
    tertiary: ['Bavdhan NDA Road', 'Warje Bridge'],
  },
  ramwadi: {
    primary: ['Viman Nagar Datta Mandir', 'Phoenix Marketcity Gate', 'Symbiosis Road'],
    secondary: ['EON IT Park Kharadi', 'World Trade Center Kharadi', 'Chandan Nagar'],
    tertiary: ['Kalyani Nagar Lane 7', 'Pune Airport Drop'],
  },
  'garware-college': {
    primary: ['FC Road Goodluck Chowk', 'BMCC Campus Gate', 'Law College Rd'],
    secondary: ['Prabhat Road Lane 5', 'Bhandarkar Road', 'Erandwane'],
    tertiary: ['Model Colony', 'Senapati Bapat Rd'],
  },
  'civil-court': {
    primary: ['JM Road Balgandharva', 'Shivajinagar Bus Stand', 'COEP Hostel'],
    secondary: ['University Circle', 'Aundh ITI Road', 'Bopodi'],
    tertiary: ['Sangamwadi', 'Pune Railway Station'],
  },
  'budhwar-peth': {
    primary: ['Laxmi Road Dagdusheth', 'Appa Balwant Chowk', 'Shaniwar Wada'],
    secondary: ['Kumthekar Road', 'Tilak Road SP College', 'Bajirao Road'],
    tertiary: ['Rasta Peth', 'Nana Peth'],
  },
  mandai: {
    primary: ['Tulshibaug Main Gate', 'Shanipar Chowk', 'Tilak Road'],
    secondary: ['Sadashiv Peth', 'Navi Peth', 'Alka Talkies'],
    tertiary: ['Ghorpade Peth', 'Timber Market'],
  },
  swargate: {
    primary: ['Katraj Dairy Chowk', 'Bibwewadi Market Yard', 'Dhankawadi'],
    secondary: ['Sahakarnagar', 'Satara Road Padmavati', 'Parvati Paytha'],
    tertiary: ['Salisbury Park', 'Mukund Nagar'],
  },
};

// Deterministic pseudo-random generator seeded by destination + shuffle seed
function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function simulateLastMilePools(
  exitStation: MetroStation,
  destination: DestinationPoint,
  soloAutoFareInr: number,
  metroExitTimeMin: number,
  shuffleSeed = 1
): { riders: SimulatedRider[]; clusters: PoolCluster[] } {
  const hash =
    destination.name.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0) +
    shuffleSeed * 97;
  const rand = seededRandom(hash);

  const subzones = LOCAL_SUBZONES[exitStation.id] ?? LOCAL_SUBZONES['civil-court'];
  const effectiveAutoFare = Math.max(45, soloAutoFareInr);

  // Build 8 simulated riders grouped into 3 spatial clusters (3 riders in your best match, 3 in nearby corridor, 2 in adjacent lane)
  const clusterDefs = [
    {
      id: 'cluster-best',
      label: `${destination.name} Direct`,
      count: 3,
      latCenter: destination.lat,
      lngCenter: destination.lng,
      spread: 0.005,
      spots: subzones.primary,
      fareMultiplier: 1.05,
      waitMinutes: 3,
      isRecommended: true,
    },
    {
      id: 'cluster-mid',
      label: `${subzones.secondary[0].split(' ').slice(0, 2).join(' ')} Express`,
      count: 3,
      latCenter: (destination.lat * 0.72 + exitStation.lat * 0.28) + 0.008,
      lngCenter: (destination.lng * 0.72 + exitStation.lng * 0.28) - 0.006,
      spread: 0.007,
      spots: subzones.secondary,
      fareMultiplier: 0.95,
      waitMinutes: 5,
      isRecommended: false,
    },
    {
      id: 'cluster-alt',
      label: `${subzones.tertiary[0].split(' ').slice(0, 2).join(' ')} Shuttle`,
      count: 2,
      latCenter: exitStation.lat + (destination.lat - exitStation.lat) * 0.5 - 0.009,
      lngCenter: exitStation.lng + (destination.lng - exitStation.lng) * 0.5 + 0.009,
      spread: 0.008,
      spots: subzones.tertiary,
      fareMultiplier: 0.88,
      waitMinutes: 6,
      isRecommended: false,
    },
  ];

  // Shuffle rider names deterministically so tapping "Refresh riders" changes matches visibly
  const shuffledNames = [...RIDER_POOL_NAMES].sort(() => rand() - 0.5);

  const riders: SimulatedRider[] = [];
  const clusters: PoolCluster[] = [];
  let riderCursor = 0;

  for (const def of clusterDefs) {
    const clusterRiders: SimulatedRider[] = [];
    for (let i = 0; i < def.count; i++) {
      const persona = shuffledNames[riderCursor % shuffledNames.length];
      riderCursor++;

      const offsetLat = (rand() - 0.5) * 2 * def.spread;
      const offsetLng = (rand() - 0.5) * 2 * def.spread;
      const rLat = Number((def.latCenter + offsetLat).toFixed(4));
      const rLng = Number((def.lngCenter + offsetLng).toFixed(4));
      const distKm = Number(
        Math.max(0.2, haversineKm(destination.lat, destination.lng, rLat, rLng) * 1.2).toFixed(1)
      );
      const timeOffset = Math.round((rand() - 0.4) * 6);
      const dropPoint =
        def.id === 'cluster-best' && i === 0
          ? `${destination.name} Gate`
          : def.spots[i % def.spots.length];

      const rider: SimulatedRider = {
        id: `rider-${riderCursor}`,
        name: persona.name,
        initials: persona.initials,
        dropPoint,
        lat: rLat,
        lng: rLng,
        distanceFromUserKm: distKm,
        exitTime: formatTimeDisplay(formatMinutesToTime(metroExitTimeMin + timeOffset)),
        clusterId: def.id,
      };
      riders.push(rider);
      clusterRiders.push(rider);
    }

    // Pune auto comfortably seats 3 passengers; 4-person cluster uses XL E-Auto / 3+1 pool
    const peopleWithUser = Math.min(4, clusterRiders.length + 1);
    const totalSharedFare = Math.round(effectiveAutoFare * def.fareMultiplier);
    const splitFareInr = Math.max(15, Math.ceil(totalSharedFare / peopleWithUser));
    const savingsPerPersonInr = Math.max(0, effectiveAutoFare - splitFareInr);
    const autosRemoved = peopleWithUser - 1;

    clusters.push({
      id: def.id,
      label: def.label,
      riders: clusterRiders,
      totalPeopleWithUser: peopleWithUser,
      soloAutoFareInr: effectiveAutoFare,
      splitFareInr,
      savingsPerPersonInr,
      autosRemoved,
      waitMinutes: def.waitMinutes,
      isRecommended: def.isRecommended,
    });
  }

  return { riders, clusters };
}

export function computeCommuteImpact(
  route: MetroRoutePlan,
  lastMileOptions: LastMileOption[],
  activeLastMile: LastMileMode,
  joinedCluster: PoolCluster | null
): CommuteImpact {
  const autoOpt = lastMileOptions.find((o) => o.mode === 'auto')!;
  const busOpt = lastMileOptions.find((o) => o.mode === 'bus')!;
  const bikeOpt = lastMileOptions.find((o) => o.mode === 'bike');
  const totalRoadKm = Math.max(1.5, route.metroDistanceKm * 1.15 + autoOpt.distanceKm);

  // Baseline: taking a solo Pune auto/cab door-to-door instead of Metro + pooled/smart last-mile
  const doorToDoorAutoCost = Math.round(25 + Math.max(0, totalRoadKm - 1.5) * 18);

  let lastMileCost = autoOpt.costInr;
  let autosRemoved = 1; // Choosing Metro over door-to-door solo auto already removes 1 vehicle trip
  let lastMileCo2Kg = autoOpt.distanceKm * 0.115;

  if (activeLastMile === 'pool' && joinedCluster) {
    lastMileCost = joinedCluster.splitFareInr;
    autosRemoved = joinedCluster.autosRemoved; // Shared auto removes 2–3 autos directly at the station
    lastMileCo2Kg = (autoOpt.distanceKm * 0.115) / joinedCluster.totalPeopleWithUser;
  } else if (activeLastMile === 'bus') {
    lastMileCost = busOpt.costInr;
    autosRemoved = 1;
    lastMileCo2Kg = autoOpt.distanceKm * 0.04;
  } else if (activeLastMile === 'bike' && bikeOpt) {
    lastMileCost = bikeOpt.costInr;
    autosRemoved = 1;
    lastMileCo2Kg = autoOpt.distanceKm * 0.012;
  } else if (activeLastMile === 'walk') {
    lastMileCost = 0;
    autosRemoved = 1;
    lastMileCo2Kg = 0;
  }

  const activeTripCostInr = route.metroFareInr + lastMileCost;
  const costSavedPerPersonInr = Math.max(15, doorToDoorAutoCost - activeTripCostInr);

  // CO2 comparison: Solo auto (~0.115 kg/km) + solo car mix (~0.15 kg/km avg) vs Pune Metro (~0.028 kg/km) + last mile
  const baselineCo2Kg = totalRoadKm * 0.145;
  const metroCo2Kg = route.metroDistanceKm * 0.028;
  const pooledBonusCo2 =
    activeLastMile === 'pool' && joinedCluster
      ? autoOpt.distanceKm * 0.115 * (joinedCluster.autosRemoved / joinedCluster.totalPeopleWithUser)
      : 0;
  const co2SavedKg = Number(
    Math.max(0.25, baselineCo2Kg - (metroCo2Kg + lastMileCo2Kg) + pooledBonusCo2).toFixed(2)
  );

  // 44 trips per month (22 workdays round trip)
  return {
    costSavedPerPersonInr,
    monthlyCostSavedInr: costSavedPerPersonInr * 44,
    autosRemoved,
    co2SavedKg,
    monthlyCo2SavedKg: Number((co2SavedKg * 44).toFixed(1)),
    soloComparisonCostInr: doorToDoorAutoCost,
    activeTripCostInr,
  };
}

function scoreToSafetyTier(score: number): SafetyTier {
  if (score >= 9.0) return 'Very High';
  if (score >= 7.8) return 'High';
  if (score >= 6.2) return 'Moderate';
  return 'Caution';
}

export function computeLastMileSafetyScores(
  departMinutes: number,
  walkDistanceKm: number
): LastMileSafetyScore[] {
  const normalized = ((Math.round(departMinutes) % 1440) + 1440) % 1440;
  const isNightMode = normalized >= 20 * 60 || normalized < 6 * 60;

  const poolScore = isNightMode ? 9.4 : 9.6;
  const busScore = isNightMode ? 8.3 : 8.8;
  const bikeScore = isNightMode ? 7.1 : 8.4;
  const autoScore = isNightMode ? 6.5 : 8.2;
  const walkScore = isNightMode
    ? walkDistanceKm <= 0.8
      ? 6.4
      : 5.5
    : walkDistanceKm <= 1.5
      ? 8.5
      : 7.4;

  const items: LastMileSafetyScore[] = [
    {
      mode: 'pool',
      score: poolScore,
      tier: scoreToSafetyTier(poolScore),
      isNightMode,
      noteKey: 'verifiedPool',
    },
    {
      mode: 'bus',
      score: busScore,
      tier: scoreToSafetyTier(busScore),
      isNightMode,
      noteKey: 'litBus',
    },
    {
      mode: 'bike',
      score: bikeScore,
      tier: scoreToSafetyTier(bikeScore),
      isNightMode,
      noteKey: isNightMode ? 'walkNight' : 'walkDay',
    },
    {
      mode: 'auto',
      score: autoScore,
      tier: scoreToSafetyTier(autoScore),
      isNightMode,
      noteKey: isNightMode ? 'soloAutoNight' : 'soloAutoDay',
    },
    {
      mode: 'walk',
      score: walkScore,
      tier: scoreToSafetyTier(walkScore),
      isNightMode,
      noteKey: isNightMode ? 'walkNight' : 'walkDay',
    },
  ];

  return items.sort((a, b) => b.score - a.score);
}

export function evaluateOffPeakRewards(
  departMinutes: number,
  hasJoinedPool: boolean
): OffPeakEvaluation {
  const normalized = ((Math.round(departMinutes) % 1440) + 1440) % 1440;
  // Peak windows: 08:00–10:00 (480–600) and 17:00–20:00 (1020–1200)
  const inMorningPeak = normalized >= 8 * 60 && normalized < 10 * 60;
  const inEveningPeak = normalized >= 17 * 60 && normalized < 20 * 60;
  const isOffPeak = !inMorningPeak && !inEveningPeak;

  const offPeakPoints = isOffPeak ? 40 : 0;
  const poolBonusPoints = hasJoinedPool ? 25 : 0;

  return {
    departMinutes: normalized,
    departFormatted: formatTimeDisplay(formatMinutesToTime(normalized)),
    isOffPeak,
    offPeakPoints,
    poolBonusPoints,
    totalTripPoints: offPeakPoints + poolBonusPoints,
  };
}

export const MOCK_REWARDS: RewardItem[] = [
  { id: 'coffee', costPoints: 200, code: 'MM-CAFE200' },
  { id: 'fare10', costPoints: 350, code: 'MM-METRO10' },
  { id: 'freePool', costPoints: 500, code: 'MM-POOLFREE' },
];

export const BASE_LEADERBOARD: LeaderboardEntry[] = [
  { id: 'lb-1', name: 'Sneha Deshmukh', initials: 'SD', points: 490 },
  { id: 'lb-2', name: 'Rohan Joshi', initials: 'RJ', points: 315 },
  { id: 'lb-3', name: 'Priya Patil', initials: 'PP', points: 205 },
];

export const INITIAL_SAVED_TRIPS: SavedTripRecord[] = [
  {
    id: 'trip-seed-1',
    originStationId: 'swargate',
    destination: KNOWN_DESTINATIONS[0], // Hinjewadi Phase 1
    arrivalTime: '11:15',
    lastMileMode: 'pool',
    totalFareInr: 72,
    co2SavedKg: 3.15,
    pointsEarned: 65,
    savedAtLabel: 'Yesterday · 11:15 AM',
  },
  {
    id: 'trip-seed-2',
    originStationId: 'vanaz',
    destination: KNOWN_DESTINATIONS[2], // Viman Nagar
    arrivalTime: '14:30',
    lastMileMode: 'bus',
    totalFareInr: 35,
    co2SavedKg: 2.08,
    pointsEarned: 40,
    savedAtLabel: 'Mon · 2:30 PM',
  },
  {
    id: 'trip-seed-3',
    originStationId: 'civil-court',
    destination: KNOWN_DESTINATIONS[1], // Baner High Street
    arrivalTime: '20:45',
    lastMileMode: 'pool',
    totalFareInr: 58,
    co2SavedKg: 1.94,
    pointsEarned: 65,
    savedAtLabel: 'Sat · 8:45 PM',
  },
  {
    id: 'trip-seed-4',
    originStationId: 'pcmc',
    destination: KNOWN_DESTINATIONS[4], // FC Road / Deccan
    arrivalTime: '12:00',
    lastMileMode: 'walk',
    totalFareInr: 30,
    co2SavedKg: 2.42,
    pointsEarned: 40,
    savedAtLabel: 'Fri · 12:00 PM',
  },
];

// Landmark dictionary for Rickshaw Speak
const PUNE_LANDMARKS: {
  match: string;
  landmarkTitle: string;
  landmarkTitleMr: string;
  directions: string;
}[] = [
  {
    match: 'hinjewadi',
    landmarkTitle: 'Hinjewadi Phase 1 Infosys Circle',
    landmarkTitleMr: 'हिंजवडी फेज १ इन्फोसिस सर्कल',
    directions: 'Via Wakad Bridge & Bhumkar Chowk, drop near Infosys Gate 1',
  },
  {
    match: 'kothrud',
    landmarkTitle: 'Kothrud Depot',
    landmarkTitleMr: 'कोथरूड डेपो',
    directions: 'Straight on Paud Road past MIT Gate, near Kothrud Bus Depot',
  },
  {
    match: 'baner',
    landmarkTitle: 'Baner High Street',
    landmarkTitleMr: 'बाणेर हाय स्ट्रीट',
    directions: 'Via Balewadi Phata signal, next to Balewadi High Street entrance',
  },
  {
    match: 'viman',
    landmarkTitle: 'Viman Nagar Datta Mandir Chowk',
    landmarkTitleMr: 'विमान नगर दत्त मंदिर चौक',
    directions: 'Right off Nagar Road near Phoenix Marketcity & Datta Mandir',
  },
  {
    match: 'kharadi',
    landmarkTitle: 'Kharadi EON IT Park Gate',
    landmarkTitleMr: 'खराडी इऑन आयटी पार्क गेट',
    directions: 'Straight on Nagar Road via Kharadi Bypass to EON Gate 2',
  },
  {
    match: 'wakad',
    landmarkTitle: 'Wakad Bhumkar Chowk',
    landmarkTitleMr: 'वाकड भूमकर चौक',
    directions: 'Near Wakad Flyover & Bhumkar Chowk bus stop',
  },
  {
    match: 'fc road',
    landmarkTitle: 'FC Road Goodluck Chowk',
    landmarkTitleMr: 'एफसी रोड गुडलक चौक',
    directions: 'Near Deccan Gymkhana & Café Goodluck corner',
  },
  {
    match: 'koregaon',
    landmarkTitle: 'Koregaon Park Lane 7',
    landmarkTitleMr: 'कोरेगाव पार्क लेन ७',
    directions: 'Via North Main Road near German Bakery & Lane 7 signal',
  },
  {
    match: 'katraj',
    landmarkTitle: 'Katraj Dairy Chowk',
    landmarkTitleMr: 'कात्रज डेअरी चौक',
    directions: 'Straight along Satara Road BRT lane to Katraj Dairy signal',
  },
  {
    match: 'shivajinagar',
    landmarkTitle: 'Shivajinagar Bus Stand',
    landmarkTitleMr: 'शिवाजीनगर बस स्थानक',
    directions: 'Near Sancheti Hospital & Shivajinagar ST Stand gate',
  },
  {
    match: 'laxmi',
    landmarkTitle: 'Laxmi Road Shagun Chowk',
    landmarkTitleMr: 'लक्ष्मी रोड शगुन चौक',
    directions: 'Near Dagdusheth Halwai Ganpati & Shagun Chowk',
  },
  {
    match: 'airport',
    landmarkTitle: 'Pune Airport Lohegaon Gate',
    landmarkTitleMr: 'पुणे विमानतळ लोहगाव गेट',
    directions: 'Via Symbiosis Road to Pune Airport Departure Gate',
  },
];

export function buildRickshawSpeak(
  destination: DestinationPoint,
  activeLastMile: LastMileMode,
  soloAutoFareInr: number,
  splitPoolFareInr: number
): RickshawSpeakData {
  const lower = destination.name.toLowerCase();
  const matched = PUNE_LANDMARKS.find((item) => lower.includes(item.match));

  const landmarkTitle = matched ? matched.landmarkTitle : `${destination.name} Main Chowk`;
  const landmarkTitleMr = matched ? matched.landmarkTitleMr : destination.name;
  const landmarkDirections = matched
    ? matched.directions
    : `Main road drop near ${destination.name} landmark chowk`;

  const isShared = activeLastMile === 'pool';
  const baseFare = isShared ? splitPoolFareInr : soloAutoFareInr;
  // Round cleanly to realistic ₹5 Pune fare bands (e.g. ₹70-80)
  const fareMinInr = Math.max(20, Math.floor(baseFare / 5) * 5);
  const fareMaxInr = fareMinInr + (isShared ? 10 : 15);

  const rideLabelEn = isShared ? 'shared auto' : 'meter auto';
  const rideLabelMr = isShared ? 'शेअर्ड रिक्षा' : 'मीटर रिक्षा';

  const marathiRomanized = `${landmarkTitle} la jaycha ahe, ${rideLabelEn}, ₹${fareMinInr}-${fareMaxInr}.`;
  const marathiDevanagari = `${landmarkTitleMr} ला जायचं आहे, ${rideLabelMr}, ₹${fareMinInr}-${fareMaxInr}.`;

  return {
    landmarkTitle,
    landmarkDirections,
    fareMinInr,
    fareMaxInr,
    isShared,
    marathiRomanized,
    marathiDevanagari,
  };
}

const LAST_NIGHT_BUS_BY_STATION: Record<string, { route: string; time: string }> = {
  pcmc: { route: 'PMPML Night Shuttle N-11 (PCMC – Hinjewadi)', time: '10:40 PM' },
  vanaz: { route: 'PMPML Last Feeder MF-08 (Vanaz – Kothrud/Baner)', time: '10:35 PM' },
  ramwadi: { route: 'PMPML Night Feeder N-14 (Ramwadi – Viman Nagar)', time: '10:45 PM' },
  'garware-college': { route: 'PMPML Route 115 Last Bus (Deccan – FC Rd)', time: '10:30 PM' },
  'civil-court': { route: 'PMPML Night Hub N-04 (Shivajinagar Loop)', time: '10:50 PM' },
  'budhwar-peth': { route: 'PMPML Route 50 Last Bus (Old City)', time: '10:25 PM' },
  mandai: { route: 'PMPML Route 2 Last Bus (Mandai – Swargate)', time: '10:30 PM' },
  swargate: { route: 'PMPML Night BRT N-10 (Swargate – Katraj)', time: '11:00 PM' },
};

// Last Pune Metro departs at 22:00 (10:00 PM)
export function evaluateLastTrainRescue(
  departMinutes: number,
  exitStation: MetroStation,
  soloAutoFareInr: number,
  splitPoolFareInr: number
): LastTrainRescuePlan {
  const normalized = ((Math.round(departMinutes) % 1440) + 1440) % 1440;
  const lastMetroMin = 22 * 60; // 10:00 PM = 1320
  const busInfo = LAST_NIGHT_BUS_BY_STATION[exitStation.id] ?? {
    route: 'PMPML Night Feeder N-01',
    time: '10:35 PM',
  };

  // Active if within 20 min before 22:00 (21:40–22:00) OR after 22:00 (22:01–05:30)
  const isImminent = normalized >= lastMetroMin - 20 && normalized <= lastMetroMin;
  const isMissed = normalized > lastMetroMin || normalized < 5 * 60 + 30;
  const isActive = isImminent || isMissed;

  const minutesToLastTrain = isImminent ? Math.max(1, lastMetroMin - normalized) : 0;
  const fallbackSplit = Math.max(25, Math.min(splitPoolFareInr, Math.ceil(soloAutoFareInr / 3)));

  return {
    isActive,
    status: isImminent ? 'imminent' : 'missed',
    minutesToLastTrain,
    lastMetroTimeLabel: '10:00 PM',
    lastBusRoute: busInfo.route,
    lastBusTimeLabel: busInfo.time,
    lastBusFareInr: 20,
    poolSplitFareInr: fallbackSplit,
    poolRidersCount: 3,
  };
}



