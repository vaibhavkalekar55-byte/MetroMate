import type { Language, MetroRoutePlan } from '../types/metro';
import { getStationDisplayName } from '../i18n/translations';
import { MetroTrainSvg } from './TransportIcons';

interface MetroLineDiagramProps {
  route: MetroRoutePlan;
  language: Language;
}

export function MetroLineDiagram({ route, language }: MetroLineDiagramProps) {
  const stations = route.allStations;
  if (stations.length === 0) return null;

  const isSingleStation = stations.length === 1;
  const primaryLine = route.segments[0]?.line ?? 'Purple';
  const secondaryLine = route.segments[1]?.line ?? null;
  const interchangeIdx = route.interchangeStation
    ? stations.findIndex((s) => s.id === route.interchangeStation?.id)
    : -1;

  const getLineColor = (line: 'Purple' | 'Aqua') =>
    line === 'Purple' ? '#8B5CF6' : '#06B6D4';

  const getLineGlow = (line: 'Purple' | 'Aqua') =>
    line === 'Purple'
      ? '0 0 12px rgba(139, 92, 246, 0.85)'
      : '0 0 12px rgba(6, 182, 212, 0.85)';

  return (
    <div
      className="rounded-2xl bg-[#160B2B] dark:bg-[#110822] text-white px-4 py-4 border border-purple-400/20 overflow-hidden"
      aria-label="Metro route line diagram"
    >
      {/* Top Line Caption */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#DDD6FE] mb-3.5">
        <div className="flex items-center gap-3">
          {route.segments.map((seg, i) => (
            <span key={`${seg.line}-${i}`} className="inline-flex items-center gap-1.5 font-medium">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{
                  backgroundColor: getLineColor(seg.line),
                  boxShadow: getLineGlow(seg.line),
                }}
                aria-hidden="true"
              />
              {seg.line} Line
            </span>
          ))}
        </div>
        <span className="tabular-nums text-[#FDBA74] font-semibold">
          {route.stopsCount === 0
            ? 'Direct exit'
            : `${route.stopsCount} stops · ${route.metroTimeMin} min`}
        </span>
      </div>

      {/* Glowing Metro Track + Moving Train */}
      <div className="relative pt-6 pb-2 px-2">
        {/* Track Layer */}
        <div className="relative h-1.5 w-full rounded-full bg-white/10">
          {isSingleStation ? (
            <div
              className="absolute inset-0 rounded-full"
              style={{
                backgroundColor: getLineColor(primaryLine),
                boxShadow: getLineGlow(primaryLine),
              }}
            />
          ) : interchangeIdx > 0 && secondaryLine ? (
            <>
              <div
                className="absolute left-0 top-0 bottom-0 rounded-l-full"
                style={{
                  width: `${(interchangeIdx / (stations.length - 1)) * 100}%`,
                  backgroundColor: getLineColor(primaryLine),
                  boxShadow: getLineGlow(primaryLine),
                }}
              />
              <div
                className="absolute right-0 top-0 bottom-0 rounded-r-full"
                style={{
                  left: `${(interchangeIdx / (stations.length - 1)) * 100}%`,
                  backgroundColor: getLineColor(secondaryLine),
                  boxShadow: getLineGlow(secondaryLine),
                }}
              />
            </>
          ) : (
            <div
              className="absolute inset-0 rounded-full"
              style={{
                backgroundColor: getLineColor(primaryLine),
                boxShadow: getLineGlow(primaryLine),
              }}
            />
          )}

          {/* Animated Small Train Icon gliding along track */}
          {!isSingleStation && (
            <div
              className="absolute -top-6 left-0 right-0 pointer-events-none"
              aria-hidden="true"
            >
              <div className="w-full mm-train-glide">
                <div className="inline-flex items-center text-white drop-shadow-[0_2px_8px_rgba(234,88,12,0.7)]">
                  <MetroTrainSvg className="w-8 h-5" />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Glowing Station Nodes */}
        <div className="relative -mt-2.5 flex items-start justify-between gap-1">
          {stations.map((station, idx) => {
            const isFirst = idx === 0;
            const isLast = idx === stations.length - 1;
            const isInterchange = station.id === route.interchangeStation?.id;
            const nodeLine =
              interchangeIdx > 0 && idx > interchangeIdx && secondaryLine
                ? secondaryLine
                : primaryLine;
            const dotColor = isLast
              ? '#EA580C'
              : isInterchange
                ? '#F97316'
                : getLineColor(nodeLine);
            const dotGlow = isLast || isInterchange
              ? '0 0 14px rgba(234, 88, 12, 0.95)'
              : getLineGlow(nodeLine);

            return (
              <div
                key={station.id}
                className="flex flex-col items-center text-center min-w-0 flex-1 first:items-start first:text-left last:items-end last:text-right"
              >
                <span
                  className={`rounded-full border-2 border-[#160B2B] transition-transform ${
                    isFirst || isLast || isInterchange ? 'w-4 h-4' : 'w-3 h-3 mt-0.5'
                  }`}
                  style={{
                    backgroundColor: dotColor,
                    boxShadow: dotGlow,
                  }}
                />
                <span
                  className={`mt-2 text-[10px] sm:text-[11px] leading-tight max-w-[74px] sm:max-w-[92px] truncate ${
                    isFirst || isLast
                      ? 'font-semibold text-white'
                      : isInterchange
                        ? 'font-semibold text-[#FDBA74]'
                        : 'text-[#C4B5FD]'
                  }`}
                >
                  {getStationDisplayName(station, language)}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
