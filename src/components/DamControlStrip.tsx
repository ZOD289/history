import { Flame, RotateCcw, Zap } from "lucide-react";
import {
  DamConstructionStage,
  DamMetricsResult,
  DamParams,
  DEFAULT_DAM_PARAMS,
} from "../data/scriptData";

interface DamControlStripProps {
  params: DamParams;
  metrics: DamMetricsResult;
  syncStagesToBeats: boolean;
  onChangeParams: (next: DamParams) => void;
  onToggleSyncStages: (checked: boolean) => void;
}

export function DamControlStrip({
  params,
  metrics,
  syncStagesToBeats,
  onChangeParams,
  onToggleSyncStages,
}: DamControlStripProps) {
  return (
    <section
      id="engineering-lab"
      aria-labelledby="engineering-lab-heading"
      className="bg-white border border-slate-200 rounded-lg p-6 md:p-7"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <h2
            id="engineering-lab-heading"
            className="font-serif text-xl font-semibold text-slate-900"
          >
            Concrete Cooling & Hydroelectric Controls
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Compare an uncooled 125-year monolithic pour against 900+ km of chilled-water pipes, and adjust Lake Mead head and generator output.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap shrink-0">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer select-none mr-1">
            <input
              type="checkbox"
              checked={syncStagesToBeats}
              onChange={(e) => onToggleSyncStages(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-blue-800 focus:ring-blue-700"
            />
            <span>Auto-sync Phases to Beats</span>
          </label>

          <button
            type="button"
            onClick={() => onChangeParams(DEFAULT_DAM_PARAMS)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset</span>
          </button>

          <button
            type="button"
            onClick={() =>
              onChangeParams({ ...params, coolingFlowPct: 0, stage: "cooling" })
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-amber-900 bg-amber-100 hover:bg-amber-200 border border-amber-300 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Flame className="w-3.5 h-3.5" aria-hidden="true" />
            <span>125-Yr Monolith</span>
          </button>

          <button
            type="button"
            onClick={() =>
              onChangeParams({
                coolingFlowPct: 100,
                lakeHeadM: 170,
                activeGenerators: 17,
                stage: "completed",
              })
            }
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Full 2,080 MW</span>
          </button>
        </div>
      </div>

      {/* Parameter Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-6 border-b border-slate-200">
        <div>
          <div className="flex items-baseline justify-between mb-2">
            <label htmlFor="slider-cooling" className="text-sm font-medium text-slate-800">
              Pipe Cooling Flow
            </label>
            <span className="font-mono text-sm font-medium text-blue-800 tabular-nums">
              {params.coolingFlowPct}%
            </span>
          </div>
          <input
            id="slider-cooling"
            type="range"
            min={0}
            max={100}
            step={5}
            value={params.coolingFlowPct}
            onChange={(e) =>
              onChangeParams({ ...params, coolingFlowPct: Number(e.target.value) })
            }
            className="w-full studio-range"
          />
          <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1.5 tabular-nums">
            <span>0% (125 yr)</span>
            <span>50%</span>
            <span>100% (1.8 yr)</span>
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between mb-2">
            <label htmlFor="slider-head" className="text-sm font-medium text-slate-800">
              Lake Mead Head
            </label>
            <span className="font-mono text-sm font-medium text-slate-900 tabular-nums">
              {params.lakeHeadM} m
            </span>
          </div>
          <input
            id="slider-head"
            type="range"
            min={90}
            max={180}
            step={2}
            value={params.lakeHeadM}
            onChange={(e) =>
              onChangeParams({ ...params, lakeHeadM: Number(e.target.value) })
            }
            className="w-full studio-range"
          />
          <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1.5 tabular-nums">
            <span>90 m</span>
            <span>Rated: 170 m</span>
            <span>180 m</span>
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between mb-2">
            <label htmlFor="slider-gen" className="text-sm font-medium text-slate-800">
              Active Generators
            </label>
            <span className="font-mono text-sm font-medium text-slate-900 tabular-nums">
              {params.activeGenerators} / 17
            </span>
          </div>
          <input
            id="slider-gen"
            type="range"
            min={1}
            max={17}
            step={1}
            value={params.activeGenerators}
            onChange={(e) =>
              onChangeParams({ ...params, activeGenerators: Number(e.target.value) })
            }
            className="w-full studio-range"
          />
          <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1.5 tabular-nums">
            <span>1 unit</span>
            <span>9 units</span>
            <span>17 units</span>
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between mb-2">
            <label htmlFor="stage-select" className="text-sm font-medium text-slate-800">
              Construction Phase
            </label>
            <span className="font-mono text-xs font-medium text-slate-700 tabular-nums">
              {params.stage === "diversion"
                ? "1932"
                : params.stage === "cooling"
                ? "1934"
                : "1936"}
            </span>
          </div>
          <select
            id="stage-select"
            value={params.stage}
            onChange={(e) =>
              onChangeParams({ ...params, stage: e.target.value as DamConstructionStage })
            }
            className="w-full text-xs font-medium text-slate-900 bg-slate-50 border border-slate-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-700"
          >
            <option value="diversion">1932 — Four 15 m Diversion Tunnels</option>
            <option value="cooling">1934 — Block Pours & Pipe Cooling</option>
            <option value="completed">1936 — Completed Dam & Lake Mead</option>
          </select>
          <p className="text-[11px] text-slate-400 mt-1.5">
            Finished in 1936, two years ahead of schedule
          </p>
        </div>
      </div>

      {/* 4-column KPI strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-5">
        <div>
          <p className="text-xs text-slate-500">Concrete Cooling Time</p>
          <p className="font-mono text-2xl font-medium text-slate-900 mt-1 tabular-nums">
            {metrics.coolingYears.toFixed(1)}{" "}
            <span className="text-sm font-normal text-slate-500">yrs (vs 125)</span>
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">Wall Dimensions</p>
          <p className="font-mono text-xl font-medium text-slate-900 mt-1 tabular-nums">
            221 m{" "}
            <span className="text-sm font-normal text-slate-500">· 200 m → 14 m</span>
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">Hydroelectric Output</p>
          <p className="font-mono text-2xl font-medium text-slate-900 mt-1 tabular-nums">
            {metrics.powerOutputMw.toLocaleString()}{" "}
            <span className="text-sm font-normal text-slate-500">MW ({params.activeGenerators} units)</span>
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">Concrete & Reservoir</p>
          <p className="font-mono text-xl font-medium text-slate-900 mt-1 tabular-nums">
            2.5M m³{" "}
            <span className="text-sm font-normal text-slate-500">· {metrics.lakeStretchKm} km lake</span>
          </p>
        </div>
      </div>
    </section>
  );
}
