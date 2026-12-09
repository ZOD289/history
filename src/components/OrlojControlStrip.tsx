import { Bell, RotateCcw } from "lucide-react";
import { DEFAULT_ORLOJ_PARAMS, OrlojParams, OrlojTelemetry } from "../data/scriptData";

interface OrlojControlStripProps {
  params: OrlojParams;
  telemetry: OrlojTelemetry;
  syncApostlesToBeat: boolean;
  onChangeParams: (next: OrlojParams) => void;
  onToggleSyncApostles: (checked: boolean) => void;
  onTriggerApostles: () => void;
  onReset: () => void;
}

export function OrlojControlStrip({
  params,
  telemetry,
  syncApostlesToBeat,
  onChangeParams,
  onToggleSyncApostles,
  onTriggerApostles,
  onReset,
}: OrlojControlStripProps) {
  const handleResetDefaults = () => {
    onChangeParams(DEFAULT_ORLOJ_PARAMS);
    onReset();
  };

  return (
    <section
      id="clockwork-lab"
      aria-labelledby="clockwork-lab-heading"
      className="bg-white border border-slate-200 rounded-lg p-6 md:p-7"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-200">
        <div>
          <h2
            id="clockwork-lab-heading"
            className="font-serif text-xl font-semibold text-slate-900"
          >
            Astronomical Dial & Gearwork Controls
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Sweep solar time, lunar phase, and calendar day to observe the golden sun hand, lunar sphere, and 1490 calendar wheel in motion.
          </p>
        </div>

        <div className="flex items-center gap-3 flex-wrap shrink-0">
          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer select-none mr-1">
            <input
              type="checkbox"
              checked={syncApostlesToBeat}
              onChange={(e) => onToggleSyncApostles(e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 text-blue-800 focus:ring-blue-700"
            />
            <span>Auto-chime on Beat 07</span>
          </label>

          <button
            type="button"
            onClick={handleResetDefaults}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-md hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Dial</span>
          </button>

          <button
            type="button"
            onClick={onTriggerApostles}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-800 hover:bg-blue-900 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Bell className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Chime Hour & Apostles</span>
          </button>
        </div>
      </div>

      {/* Parameter Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-6 border-b border-slate-200">
        <div>
          <div className="flex items-baseline justify-between mb-2">
            <label htmlFor="slider-solar" className="text-sm font-medium text-slate-800">
              Solar Hour
            </label>
            <span className="font-mono text-sm font-medium text-amber-800 tabular-nums">
              {telemetry.formattedSolarTime}
            </span>
          </div>
          <input
            id="slider-solar"
            type="range"
            min={0}
            max={23.95}
            step={0.05}
            value={params.solarHour}
            onChange={(e) =>
              onChangeParams({ ...params, solarHour: Number(e.target.value) })
            }
            className="w-full studio-range"
          />
          <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1.5 tabular-nums">
            <span>00:00</span>
            <span>Noon 12:00</span>
            <span>24:00</span>
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between mb-2">
            <label htmlFor="slider-lunar" className="text-sm font-medium text-slate-800">
              Lunar Cycle Day
            </label>
            <span className="font-mono text-sm font-medium text-slate-900 tabular-nums">
              {params.lunarDay.toFixed(1)} d
            </span>
          </div>
          <input
            id="slider-lunar"
            type="range"
            min={0}
            max={29.5}
            step={0.2}
            value={params.lunarDay}
            onChange={(e) =>
              onChangeParams({ ...params, lunarDay: Number(e.target.value) })
            }
            className="w-full studio-range"
          />
          <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1.5 tabular-nums">
            <span>New (0d)</span>
            <span>Full (14.8d)</span>
            <span>29.5d</span>
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between mb-2">
            <label htmlFor="slider-calendar" className="text-sm font-medium text-slate-800">
              Calendar Day
            </label>
            <span className="font-mono text-sm font-medium text-slate-900 tabular-nums">
              {telemetry.calendarMonth.slice(0, 3)} {telemetry.calendarDayOfMonth}
            </span>
          </div>
          <input
            id="slider-calendar"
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
            <span>Jun 21</span>
            <span>Dec 31</span>
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between mb-2">
            <label htmlFor="speed-select" className="text-sm font-medium text-slate-800">
              Gear Train Drive
            </label>
            <span className="font-mono text-sm font-medium text-slate-900 tabular-nums">
              {params.speedMultiplier === 0 ? "Paused" : `${params.speedMultiplier}x`}
            </span>
          </div>
          <select
            id="speed-select"
            value={params.speedMultiplier}
            onChange={(e) =>
              onChangeParams({ ...params, speedMultiplier: Number(e.target.value) })
            }
            className="w-full text-xs font-medium text-slate-900 bg-slate-50 border border-slate-200 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-700"
          >
            <option value={0}>Paused (Manual Scrub)</option>
            <option value={1}>1x Real-Time Drive</option>
            <option value={60}>60x Mechanical Preview</option>
            <option value={600}>600x Rapid Celestial Sweep</option>
          </select>
          <p className="text-[11px] text-slate-400 mt-1.5">
            Drives golden sun hand & brass gear train
          </p>
        </div>
      </div>

      {/* 4-column KPI strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-5">
        <div>
          <p className="text-xs text-slate-500">Solar Dial Position</p>
          <p className="font-mono text-2xl font-medium text-slate-900 mt-1 tabular-nums">
            {telemetry.formattedSolarTime}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">Zodiac Constellation</p>
          <p className="font-serif text-2xl font-medium text-slate-900 mt-1">
            {telemetry.zodiacSign}
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">Lunar Sphere Phase</p>
          <p className="font-mono text-xl font-medium text-slate-900 mt-1 tabular-nums">
            {telemetry.lunarIlluminationPct}%{" "}
            <span className="text-xs font-sans font-normal text-slate-500">
              · {telemetry.lunarPhaseName}
            </span>
          </p>
        </div>

        <div>
          <p className="text-xs text-slate-500">1490 Calendar Wheel</p>
          <p className="font-serif text-2xl font-medium text-slate-900 mt-1">
            {telemetry.calendarMonth} {telemetry.calendarDayOfMonth}
          </p>
        </div>
      </div>
    </section>
  );
}
