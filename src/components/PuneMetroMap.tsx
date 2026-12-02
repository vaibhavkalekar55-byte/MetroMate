import { useMemo, useState } from 'react';
import { Minus, Plus, RotateCcw, Users, Wrench } from 'lucide-react';
import type {
  CrowdLevel,
  DayType,
  GullyFixReport,
  Language,
  MetroRoutePlan,
  MetroStation,
  PoolCluster,
  PunePulseContext,
  SimulatedRider,
} from '../types/metro';
import {
  AQUA_LINE_ORDER,
  PUNE_METRO_STATIONS,
  PURPLE_LINE_ORDER,
  STATION_BY_ID,
  estimateStationCrowdScore,
  parseTimeToMinutes,
} from '../data/puneMetro';
import { EXTENDED_COPY } from '../i18n/extendedCopy';
import { getStationDisplayName, type TranslationBundle } from '../i18n/translations';

interface PuneMetroMapProps {
  route: MetroRoutePlan;
  arrivalTime: string;
  dayType: DayType;
  activeContexts: PunePulseContext[];
  language: Language;
  t: TranslationBundle;
  poolActive: boolean;
  poolRiders: SimulatedRider[];
  selectedCluster: PoolCluster | null;
  gullyReports: GullyFixReport[];
  highlighted?: boolean;
  onSelectOrigin: (stationId: string) => void;
  onSelectStationAsDestination: (station: MetroStation) => void;
}

const VIEW_W = 640;
const VIEW_H = 440;
const MIN_LAT = 18.475;
const MAX_LAT = 18.65;
const MIN_LNG = 73.715;
const MAX_LNG = 73.955;

function project(lat: number, lng: number): { x: number; y: number } {
  const padX = 52;
  const padY = 44;
  const clampedLng = Math.min(MAX_LNG, Math.max(MIN_LNG, lng));
  const clampedLat = Math.min(MAX_LAT, Math.max(MIN_LAT, lat));
  const x = padX + ((clampedLng - MIN_LNG) / (MAX_LNG - MIN_LNG)) * (VIEW_W - padX * 2);
  const y = VIEW_H - padY - ((clampedLat - MIN_LAT) / (MAX_LAT - MIN_LAT)) * (VIEW_H - padY * 2);
  return { x, y };
}

function getCrowdColor(level: CrowdLevel): string {
  if (level === 'High') return '#EF4444';
  if (level === 'Medium') return '#F59E0B';
  return '#22C55E';
}

const LABEL_OFFSETS: Record<string, { dx: number; dy: number; anchor: 'start' | 'middle' | 'end' }> = {
  pcmc: { dx: 14, dy: 4, anchor: 'start' },
  'civil-court': { dx: 14, dy: -10, anchor: 'start' },
  'budhwar-peth': { dx: 14, dy: 2, anchor: 'start' },
  mandai: { dx: 14, dy: 6, anchor: 'start' },
  swargate: { dx: 14, dy: 8, anchor: 'start' },
  vanaz: { dx: -12, dy: 16, anchor: 'middle' },
  'garware-college': { dx: -12, dy: -12, anchor: 'end' },
  ramwadi: { dx: -10, dy: -14, anchor: 'middle' },
};

export function PuneMetroMap({
  route,
  arrivalTime,
  dayType,
  activeContexts,
  language,
  t,
  poolActive,
  poolRiders,
  selectedCluster,
  gullyReports,
  highlighted = false,
  onSelectOrigin,
  onSelectStationAsDestination,
}: PuneMetroMapProps) {
  const [zoom, setZoom] = useState(1);
  const [showCrowd, setShowCrowd] = useState(true);
  const [showGullyPins, setShowGullyPins] = useState(true);
  const [inspectedStationId, setInspectedStationId] = useState<string>(route.exitStation.id);
  const [activeReportPinId, setActiveReportPinId] = useState<string | null>(null);

  const ext = EXTENDED_COPY[language].gullyFix;
  const timeMin = useMemo(() => parseTimeToMinutes(arrivalTime), [arrivalTime]);

  const stationCrowdMap = useMemo(() => {
    const entries: Record<string, { score: number; level: CrowdLevel }> = {};
    for (const s of PUNE_METRO_STATIONS) {
      entries[s.id] = estimateStationCrowdScore(s, timeMin, dayType, activeContexts);
    }
    return entries;
  }, [timeMin, dayType, activeContexts]);

  const purplePoints = useMemo(
    () => PURPLE_LINE_ORDER.map((id) => project(STATION_BY_ID[id].lat, STATION_BY_ID[id].lng)),
    []
  );

  const aquaPoints = useMemo(
    () => AQUA_LINE_ORDER.map((id) => project(STATION_BY_ID[id].lat, STATION_BY_ID[id].lng)),
    []
  );

  const activeStationIds = useMemo(
    () => new Set(route.allStations.map((s) => s.id)),
    [route.allStations]
  );

  const exitPt = project(route.exitStation.lat, route.exitStation.lng);
  const destPt = project(route.destination.lat, route.destination.lng);
  const showLastMileLine = !route.destination.isMetroStation;

  const inspectedStation = STATION_BY_ID[inspectedStationId] ?? route.exitStation;
  const inspectedCrowd = stationCrowdMap[inspectedStation.id];
  const inspectedReport = activeReportPinId
    ? gullyReports.find((r) => r.id === activeReportPinId) ?? null
    : null;

  const selectedClusterRiderIds = useMemo(
    () => new Set((selectedCluster?.riders ?? []).map((r) => r.id)),
    [selectedCluster]
  );

  const toPolyline = (pts: { x: number; y: number }[]) =>
    pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <section
      id="map-section"
      className={`mm-glass overflow-hidden ${highlighted ? 'mm-demo-highlight' : ''}`}
    >
      {/* Map Header */}
      <div className="px-5 pt-5 pb-3 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold tracking-tight text-[#1A1228] dark:text-white">
            {t.map.title}
          </h2>
          <p className="text-xs text-[#645A73] dark:text-[#B9AED0] mt-0.5">
            {t.map.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowGullyPins((prev) => !prev)}
            className={`min-h-[44px] px-3 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showGullyPins
                ? 'bg-[#EA580C] text-white'
                : 'bg-[#EFEBF7] dark:bg-[#241840] text-[#4C1D95] dark:text-[#DDD6FE]'
            }`}
          >
            <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{ext.mapPinToggle}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowCrowd((prev) => !prev)}
            className={`min-h-[44px] px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showCrowd
                ? 'bg-[#3B1278] dark:bg-[#7C3AED] text-white'
                : 'bg-[#EFEBF7] dark:bg-[#241840] text-[#4C1D95] dark:text-[#DDD6FE]'
            }`}
          >
            {t.map.crowdOverlay}
          </button>

          <div className="flex items-center bg-[#EFEBF7] dark:bg-[#241840] rounded-xl p-0.5">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(1, Number((z - 0.2).toFixed(1))))}
              aria-label="Zoom out map"
              className="min-h-[42px] min-w-[42px] flex items-center justify-center rounded-lg text-[#4C1D95] dark:text-[#DDD6FE] hover:bg-white/80 dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.6, Number((z + 0.2).toFixed(1))))}
              aria-label="Zoom in map"
              className="min-h-[42px] min-w-[42px] flex items-center justify-center rounded-lg text-[#4C1D95] dark:text-[#DDD6FE] hover:bg-white/80 dark:hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
            {zoom > 1 && (
              <button
                type="button"
                onClick={() => setZoom(1)}
                aria-label="Reset zoom"
                className="min-h-[42px] min-w-[42px] flex items-center justify-center rounded-lg text-[#4C1D95] dark:text-[#DDD6FE] hover:bg-white/80 dark:hover:bg-white/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Dark-Styled SVG Map Canvas */}
      <div className="relative mx-4 sm:mx-5 rounded-2xl bg-[#0F0A1F] border border-purple-400/20 overflow-hidden shadow-inner">
        <div className="w-full overflow-x-auto">
          <svg
            viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
            className="w-full h-[320px] sm:h-[370px] block select-none transition-transform duration-200 origin-center"
            style={{ transform: `scale(${zoom})` }}
            role="img"
            aria-label="Dark-styled interactive Pune Metro Map with Purple and Aqua lines and Gully Fix pins"
          >
            <defs>
              <pattern id="darkMetroGrid" width="38" height="38" patternUnits="userSpaceOnUse">
                <path
                  d="M 38 0 L 0 0 0 38"
                  fill="none"
                  stroke="rgba(167, 139, 250, 0.08)"
                  strokeWidth="1"
                />
              </pattern>
              <filter id="lineGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <rect width={VIEW_W} height={VIEW_H} fill="#0F0A1F" />
            <rect width={VIEW_W} height={VIEW_H} fill="url(#darkMetroGrid)" />

            {/* Subtle dark ambient urban road contours */}
            <path
              d="M 20 90 Q 180 120 340 80 T 620 125"
              fill="none"
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="2"
            />
            <path
              d="M 45 310 Q 260 280 420 340 T 615 300"
              fill="none"
              stroke="rgba(255,255,255,0.04)"
              strokeWidth="2"
            />

            {/* Mula-Mutha River Confluence in Deep Midnight Blue */}
            <path
              d="M 35 165 Q 190 190 315 248 T 615 205"
              fill="none"
              stroke="rgba(56, 189, 248, 0.16)"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M 110 385 Q 235 310 315 248"
              fill="none"
              stroke="rgba(56, 189, 248, 0.14)"
              strokeWidth="9"
              strokeLinecap="round"
            />

            {/* Geographic Zone Captions */}
            <text x="64" y="128" fill="rgba(196,181,253,0.48)" fontSize="10" fontWeight="600">
              Hinjewadi IT Park
            </text>
            <text x="275" y="64" fill="rgba(196,181,253,0.48)" fontSize="10" fontWeight="600">
              Pimpri-Chinchwad
            </text>
            <text x="488" y="182" fill="rgba(196,181,253,0.48)" fontSize="10" fontWeight="600">
              Viman Nagar
            </text>
            <text x="155" y="346" fill="rgba(196,181,253,0.48)" fontSize="10" fontWeight="600">
              Kothrud
            </text>
            <text x="415" y="396" fill="rgba(196,181,253,0.48)" fontSize="10" fontWeight="600">
              Swargate Hub
            </text>

            {/* Base Corridors */}
            <polyline
              points={toPolyline(purplePoints)}
              fill="none"
              stroke="rgba(139, 92, 246, 0.28)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points={toPolyline(aquaPoints)}
              fill="none"
              stroke="rgba(6, 182, 212, 0.28)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Active Glowing Route Segments */}
            {route.segments.map((seg, i) => {
              if (seg.stations.length < 2) return null;
              const pts = seg.stations.map((s) => project(s.lat, s.lng));
              const strokeColor = seg.line === 'Purple' ? '#A855F7' : '#22D3EE';
              return (
                <polyline
                  key={`${seg.line}-${i}`}
                  points={toPolyline(pts)}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth="6.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  filter="url(#lineGlow)"
                />
              );
            })}

            {/* Dashed Animated Route Line between Metro Exit Station and Pickup/Destination */}
            {showLastMileLine && (
              <g>
                <line
                  x1={exitPt.x}
                  y1={exitPt.y}
                  x2={destPt.x}
                  y2={destPt.y}
                  stroke="rgba(234, 88, 12, 0.28)"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <line
                  x1={exitPt.x}
                  y1={exitPt.y}
                  x2={destPt.x}
                  y2={destPt.y}
                  stroke="#F97316"
                  strokeWidth="3.2"
                  strokeDasharray="7 5"
                  strokeLinecap="round"
                  className="mm-dash-flow"
                />
              </g>
            )}

            {/* Gully Fix Animated Drop-In Pins */}
            {showGullyPins &&
              gullyReports.map((rep, idx) => {
                const pt = project(rep.lat, rep.lng);
                const isSelected = activeReportPinId === rep.id;
                const pinFill =
                  rep.problemType === 'flooded_road' || rep.problemType === 'poor_lighting'
                    ? '#EF4444'
                    : rep.problemType === 'no_crossing'
                      ? '#F59E0B'
                      : '#F97316';
                return (
                  <g
                    key={rep.id}
                    transform={`translate(${pt.x}, ${pt.y})`}
                    onClick={() => {
                      setActiveReportPinId(rep.id);
                      setInspectedStationId(rep.stationId);
                    }}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`Gully Fix report: ${ext.problems[rep.problemType]}`}
                  >
                    <g
                      className="mm-pin-drop"
                      style={{ animationDelay: `${Math.min(idx * 25, 320)}ms` }}
                    >
                      <circle r="11" fill="transparent" />
                      <path
                        d="M0 -11 C-4.2 -11 -7 -8.1 -7 -4.5 C-7 -0.8 0 5 0 5 C0 5 7 -0.8 7 -4.5 C7 -8.1 4.2 -11 0 -11 Z"
                        fill={pinFill}
                        stroke={isSelected ? '#FFFFFF' : '#0F0A1F'}
                        strokeWidth={isSelected ? 2.2 : 1.4}
                      />
                      <circle cy="-4.6" r="2.1" fill="#FFFFFF" />
                    </g>
                  </g>
                );
              })}

            {/* Simulated 8 Pool Riders + Cluster Lines */}
            {poolActive &&
              poolRiders.map((rider, idx) => {
                const rPt = project(rider.lat, rider.lng);
                const isSelected = selectedClusterRiderIds.has(rider.id);
                return (
                  <g key={rider.id}>
                    {isSelected && (
                      <line
                        x1={exitPt.x}
                        y1={exitPt.y}
                        x2={rPt.x}
                        y2={rPt.y}
                        stroke="#F97316"
                        strokeOpacity="0.6"
                        strokeWidth="1.8"
                        strokeDasharray="4 3"
                        className="mm-dash-flow"
                      />
                    )}
                    <g transform={`translate(${rPt.x}, ${rPt.y})`}>
                      <circle
                        r={isSelected ? 6.5 : 4.5}
                        fill={isSelected ? '#F97316' : '#94A3B8'}
                        stroke="#0F0A1F"
                        strokeWidth="2"
                        className="mm-pin-drop"
                        style={{ animationDelay: `${idx * 45}ms` }}
                      />
                    </g>
                  </g>
                );
              })}

            {/* Animated Destination Drop Pin */}
            {showLastMileLine && (
              <g
                key={`${route.destination.name}-${route.destination.lat}`}
                transform={`translate(${destPt.x}, ${destPt.y})`}
              >
                <g className="mm-pin-drop">
                  <circle r="15" fill="#EA580C" fillOpacity="0.22" />
                  <circle r="7.5" fill="#EA580C" stroke="#FFFFFF" strokeWidth="2.5" />
                  <g transform="translate(0, -20)">
                    <rect x="-58" y="-12" width="116" height="21" rx="7" fill="#EA580C" />
                    <text
                      x="0"
                      y="2"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="10"
                      fontWeight="700"
                    >
                      {route.destination.name.length > 16
                        ? `${route.destination.name.slice(0, 15)}…`
                        : route.destination.name}
                    </text>
                  </g>
                </g>
              </g>
            )}

            {/* 8 Hardcoded Pune Metro Stations */}
            {PUNE_METRO_STATIONS.map((station) => {
              const pt = project(station.lat, station.lng);
              const isActive = activeStationIds.has(station.id);
              const isOrigin = route.origin.id === station.id;
              const isExit = route.exitStation.id === station.id;
              const isInspected = inspectedStation.id === station.id;
              const crowd = stationCrowdMap[station.id];
              const labelCfg = LABEL_OFFSETS[station.id] ?? { dx: 12, dy: 4, anchor: 'start' };
              const lineColor = station.lines.includes('Purple') ? '#A855F7' : '#22D3EE';

              return (
                <g
                  key={station.id}
                  transform={`translate(${pt.x}, ${pt.y})`}
                  onClick={() => {
                    setInspectedStationId(station.id);
                    setActiveReportPinId(null);
                  }}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`${station.name} station`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setInspectedStationId(station.id);
                      setActiveReportPinId(null);
                    }
                  }}
                >
                  <circle r="20" fill="transparent" />

                  {showCrowd && (
                    <circle
                      r={station.isInterchange ? 15.5 : 13}
                      fill={getCrowdColor(crowd.level)}
                      fillOpacity={isActive ? 0.24 : 0.14}
                      stroke={getCrowdColor(crowd.level)}
                      strokeOpacity="0.65"
                      strokeWidth="1.25"
                    />
                  )}

                  {isInspected && (
                    <circle
                      r={station.isInterchange ? 19 : 16}
                      fill="none"
                      stroke="#F97316"
                      strokeWidth="2"
                      strokeDasharray="3 2"
                    />
                  )}

                  {station.isInterchange ? (
                    <>
                      <circle r="9.5" fill="#18102D" stroke="#A855F7" strokeWidth="3.2" />
                      <circle r="4.2" fill="#22D3EE" />
                    </>
                  ) : (
                    <circle
                      r={isOrigin || isExit ? 8.5 : 6.5}
                      fill={isOrigin ? '#A855F7' : isExit ? '#EA580C' : '#18102D'}
                      stroke={isOrigin || isExit ? '#FFFFFF' : lineColor}
                      strokeWidth={isOrigin || isExit ? 2.5 : 3}
                    />
                  )}

                  <text
                    x={labelCfg.dx}
                    y={labelCfg.dy}
                    textAnchor={labelCfg.anchor}
                    fill={isActive || isInspected ? '#FFFFFF' : '#C4B5FD'}
                    fontSize={isOrigin || isExit || station.isInterchange ? '11.5' : '10.5'}
                    fontWeight={isActive || isOrigin || isExit ? '700' : '500'}
                    style={{ paintOrder: 'stroke', stroke: '#0F0A1F', strokeWidth: 3.5 }}
                  >
                    {getStationDisplayName(station, language)}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Dark Map Legend Strip */}
        <div className="px-4 py-2.5 bg-[#150E2B] border-t border-purple-400/15 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#D5CAE8]">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <span className="w-4 h-1.5 rounded-full bg-[#A855F7]" aria-hidden="true" />
            {t.map.purpleLegend}
          </span>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <span className="w-4 h-1.5 rounded-full bg-[#22D3EE]" aria-hidden="true" />
            {t.map.aquaLegend}
          </span>
          {showGullyPins && (
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[#FDBA74]">
              <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
              {ext.mapPinToggle} ({gullyReports.length})
            </span>
          )}
          {poolActive && (
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[#FB923C] font-medium">
              <Users className="w-3.5 h-3.5" />
              {t.map.poolRidersLegend} (8)
            </span>
          )}
        </div>
      </div>

      {/* Selected Station or Gully Fix Report Strip */}
      <div className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          {inspectedReport ? (
            <>
              <div className="flex items-center gap-2 text-xs text-[#EA580C] font-semibold">
                <span>
                  {ext.title} · {ext.problems[inspectedReport.problemType]}
                </span>
                <span aria-hidden="true">·</span>
                <span className="text-[#645A73] dark:text-[#B9AED0] font-normal">
                  {inspectedReport.reportedAt}
                </span>
              </div>
              <p className="text-xs sm:text-sm font-medium text-[#1A1228] dark:text-white mt-0.5 truncate">
                {getStationDisplayName(inspectedStation, language)}: {inspectedReport.note}
              </p>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2 text-xs text-[#645A73] dark:text-[#B9AED0]">
                <span>{t.map.tapStationHint}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">
                  {inspectedStation.lat.toFixed(4)}°N, {inspectedStation.lng.toFixed(4)}°E
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 mt-0.5">
                <span className="text-sm font-bold text-[#1A1228] dark:text-white">
                  {getStationDisplayName(inspectedStation, language)}
                </span>
                <span className="text-xs text-[#645A73] dark:text-[#B9AED0]">
                  {inspectedStation.lines.join(' / ')}
                </span>
                <span aria-hidden="true" className="text-xs text-[#A39AB2]">·</span>
                <span
                  className={`text-xs font-semibold ${
                    inspectedCrowd.level === 'High'
                      ? 'text-[#DC2626] dark:text-[#F87171]'
                      : inspectedCrowd.level === 'Medium'
                        ? 'text-[#D97706] dark:text-[#FBBF24]'
                        : 'text-[#15803D] dark:text-[#4ADE80]'
                  }`}
                >
                  {t.crowd.levels[inspectedCrowd.level]} ({t.crowd.estimateTag})
                </span>
              </div>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onSelectOrigin(inspectedStation.id)}
            className="min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#EFEBF7] dark:bg-[#241840] text-[#3B1278] dark:text-[#DDD6FE] hover:bg-[#E4DCF5] dark:hover:bg-[#312054] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.map.setOrigin}
          </button>
          <button
            type="button"
            onClick={() => onSelectStationAsDestination(inspectedStation)}
            className="min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#FFF7ED] dark:bg-[#2D1A12] text-[#C2410C] dark:text-[#FDBA74] hover:bg-[#FFEDD5] dark:hover:bg-[#3C2217] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.map.setDestination}
          </button>
        </div>
      </div>
    </section>
  );
}
