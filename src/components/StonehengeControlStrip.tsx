import { Compass, RotateCcw, Sun } from "lucide-react";
import {
  DEFAULT_STONEHENGE_PARAMS,
  formatSolarHour,
  MonumentPhase,
  SolarGeometryResult,
  StonehengeParams,
} from "../data/scriptData";

interface StonehengeControlStripProps {
  params: StonehengeParams;
  solar: SolarGeometryResult;
  syncSolsticesToBeats: boolean;
  onChangeParams: (next: StonehengeParams) => void;
  onToggleSyncSolstices: (checked: boolean) => void;
  onSnapSummerSolstice: () => void;
  onSnapWinterSolstice: () => void;
}

export function StonehengeControlStrip({
  params,
  solar,
  syncSolsticesToBeats,
  onChangeParams,
  onToggleSyncSolstices,
  onSnapSummerSolstice,
  onSnapWinterSolstice,
}: StonehengeControlStripProps) {
  return (
    <section
      id="solar-lab"
      aria-labelledby="solar-lab-heading"
      className="bg-white border border-slate-200 rounded-lg p-6 md:p-7"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <h2
            id="solar-lab-heading"
            className="font-serif text-xl font-semibold text-slate-900"
          >
            Solstice Alignment & Construction Phases
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Sweep the calendar year and sun hour at 51.18° N to compare the summer sunrise over the Heel Stone against the winter sunset through the 7-metre trilithon.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap shrink-0">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer select-none mr-1">
            <input
              type="checkbox"
              checked={syncSolsticesToBeats}
              onChange={(e) => onToggleSyncSolstices(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-blue-800 focus:ring-blue-700"
            />
            <span>Auto-align Beats 08–09</span>
          </label>

          <button
            type="button"
            onClick={() => onChangeParams(DEFAULT_STONEHENGE_PARAMS)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={onSnapSummerSolstice}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-amber-900 bg-amber-100 hover:bg-amber-200 border border-amber-300 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Sun className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Summer Sunrise</span>
          </button>

          <button
            type="button"
            onClick={onSnapWinterSolstice}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Winter Sunset</span>
          </button>
        </div>
      </div>

      {/* Parameter Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-6 border-b border-slate-200">
        <div>
          <div className="flex items-baseline justify-between mb-2">
            <label htmlFor="slider-day" className="text-sm font-medium text-slate-800">
              Calendar Day of Year
            </label>
            <span className="font-mono text-sm font-medium text-amber-800 tabular-nums">
              {solar.calendarDateLabel} · {solar.seasonLabel}
            </span>
          </div>
          <input
            id="slider-day"
            type="range"
            min={1}
            max={365}
            step={1}
            value={params.dayOfYear}
            onChange={(e) =>
              onChangeParams({ ...params, dayOfYear: Number(e.target.value) })
            }
            className="w-full studio-range"
          />
          <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1.5 tabular-nums">
            <span>Jan 1</span>
            <span>Jun 21 (172)</span>
            <span>Dec 21 (355)</span>
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between mb-2">
            <label htmlFor="slider-hour" className="text-sm font-medium text-slate-800">
              Solar Hour (GMT)
            </label>
            <span className="font-mono text-sm font-medium text-slate-900 tabular-nums">
              {formatSolarHour(params.solarHour)}
            </span>
          </div>
          <input
            id="slider-hour"
            type="range"
            min={3.5}
            max={21.5}
            step={0.05}
            value={params.solarHour}
            onChange={(e) =>
              onChangeParams({ ...params, solarHour: Number(e.target.value) })
            }
            className="w-full studio-range"
          />
          <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1.5 tabular-nums">
            <span>Rise {formatSolarHour(solar.sunriseHour)}</span>
            <span>Noon 12:00</span>
            <span>Set {formatSolarHour(solar.sunsetHour)}</span>
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between mb-2">
            <label htmlFor="phase-select" className="text-sm font-medium text-slate-800">
              Construction Era (1,500 yrs)
            </label>
            <span className="font-mono text-xs font-medium text-blue-800 tabular-nums">
              {params.phase === "3000bce"
                ? "Stage I"
                : params.phase === "2500bce"
                ? "Stage II"
                : "Stage III"}
            </span>
          </div>
          <select
            id="phase-select"
            value={params.phase}
            onChange={(e) =>
              onChangeParams({ ...params, phase: e.target.value as MonumentPhase })
            }
            className="w-full text-xs font-medium text-slate-900 bg-slate-50 border border-slate-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-700"
          >
            <option value="3000bce">c. 3000 BCE — Earthwork Ditch & Heel Stone</option>
            <option value="2500bce">c. 2500 BCE — 33 m Sarsen Circle & Bluestones</option>
            <option value="1500bce">c. 1500 BCE — Completed 1,500-Year Monument</option>
          </select>
          <p className="text-[11px] text-slate-400 mt-1.5">
            Toggles stone structures erected across ~1,500 years
          </p>
        </div>
      </div>

      {/* 4-column KPI strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-5">
        <div>
          <p className="text-xs text-slate-500">Sunrise / Sunset Azimuth</p>
          <p className="font-mono text-xl font-medium text-slate-900 mt-1 tabular-nums">
            {solar.sunriseAzimuthDeg.toFixed(1)}°{" "}
            <span className="text-sm font-normal text-slate-500">
              / {solar.sunsetAzimuthDeg.toFixed(1)}°
            </span>
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">Active Sun Position</p>
          <p className="font-mono text-xl font-medium text-slate-900 mt-1 tabular-nums">
            {solar.currentAzimuthDeg.toFixed(1)}°{" "}
            <span className="text-sm font-normal text-slate-500">
              · Elev {solar.currentElevationDeg.toFixed(1)}°
            </span>
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">Sarsen Circle Scale</p>
          <p className="font-mono text-xl font-medium text-slate-900 mt-1 tabular-nums">
            33.0 m{" "}
            <span className="text-sm font-normal text-slate-500">· 30 stones (~25 t)</span>
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">Bluestone Haul & Trilithon</p>
          <p className="font-mono text-xl font-medium text-slate-900 mt-1 tabular-nums">
            240 km{" "}
            <span className="text-sm font-normal text-slate-500">· 7.0 m peak</span>
          </p>
        </div>
      </div>
    </section>
  );
}
