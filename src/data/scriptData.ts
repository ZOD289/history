export type SimFocusPart =
  | "hydration"
  | "blocks"
  | "pipes"
  | "height"
  | "profile"
  | "volume"
  | "tunnels"
  | "lakemead"
  | "generators"
  | "completion"
  | "finale";

export interface ScriptBeat {
  id: string;
  text: string;
  visualCue: string;
  deliveryNote: string;
  plateUrl: string;
  plateCaption: string;
  simFocus: SimFocusPart;
}

export interface VoiceOption {
  id: "Charon" | "Fenrir" | "Kore" | "Puck" | "Zephyr";
  label: string;
  character: string;
}

export type DamConstructionStage = "diversion" | "cooling" | "completed";

export interface DamParams {
  coolingFlowPct: number; // 0 - 100
  lakeHeadM: number; // 90 - 180
  activeGenerators: number; // 1 - 17
  stage: DamConstructionStage;
}

export interface DamMetricsResult {
  coolingYears: number;
  basePressureMpa: number;
  powerOutputMw: number;
  lakeStretchKm: number;
  corePeakTempC: number;
}

export const PLATES = {
  aerial: "/src/assets/images/hoover_dam_aerial_1796924674576.jpg",
  blocks: "/src/assets/images/hoover_concrete_blocks_1796924676946.jpg",
  tunnels: "/src/assets/images/hoover_diversion_tunnels_1796924676309.jpg",
  turbines: "/src/assets/images/hoover_turbine_hall_1796924677419.jpg",
} as const;

export const VOICE_OPTIONS: VoiceOption[] = [
  { id: "Charon", label: "Charon", character: "Deep documentary baritone" },
  { id: "Kore", label: "Kore", character: "Crisp editorial narrator" },
  { id: "Fenrir", label: "Fenrir", character: "Gravelly dramatic historian" },
  { id: "Puck", label: "Puck", character: "Brisk short-form presenter" },
  { id: "Zephyr", label: "Zephyr", character: "Calm museum audio guide" },
];

export const DEFAULT_DAM_PARAMS: DamParams = {
  coolingFlowPct: 100,
  lakeHeadM: 170,
  activeGenerators: 17,
  stage: "completed",
};

export const INITIAL_SCRIPT_BEATS: ScriptBeat[] = [
  {
    id: "beat-1",
    text: "Poured in one piece, this dam would take a hundred and twenty-five years to cool.",
    visualCue: "Thermal cutaway · Monolithic 125-year hydration heat curve",
    deliveryNote: "Open with crisp curiosity; stress 'one hundred and twenty-five years'.",
    plateUrl: PLATES.blocks,
    plateCaption: "Fig. 1 — Hydration heat inside an uncooled 2.5-million m³ concrete monolith.",
    simFocus: "hydration",
  },
  {
    id: "beat-2",
    text: "So engineers poured it in blocks, with cold water pipes inside.",
    visualCue: "Interlocking column block grid · Embedded pipe loops",
    deliveryNote: "Pivot decisively on 'So engineers poured it in blocks'.",
    plateUrl: PLATES.blocks,
    plateCaption: "Fig. 1b — Interlocking trapezoidal concrete columns cast in 1.5-metre lifts.",
    simFocus: "blocks",
  },
  {
    id: "beat-3",
    text: "More than nine hundred kilometres of pipe carried ice water through the concrete.",
    visualCue: "Active chilled-water circulation · 900+ km pipe coil overlay",
    deliveryNote: "Give clear weight to 'nine hundred kilometres of pipe'.",
    plateUrl: PLATES.blocks,
    plateCaption: "Fig. 1c — Over 930 km of 25 mm steel tubing circulating chilled river water.",
    simFocus: "pipes",
  },
  {
    id: "beat-4",
    text: "The wall stands two hundred and twenty-one metres tall.",
    visualCue: "Full canyon elevation gauge · 221 m crest height",
    deliveryNote: "Vertical lift in inflection on 'two hundred and twenty-one metres tall'.",
    plateUrl: PLATES.aerial,
    plateCaption: "Fig. 2 — Hoover Dam rising 221.4 metres from Black Canyon bedrock to crest road.",
    simFocus: "height",
  },
  {
    id: "beat-5",
    text: "It is two hundred metres thick at the base, and fourteen at the top.",
    visualCue: "Cross-section wedge dimensions · 200 m base to 14 m crest",
    deliveryNote: "Contrast 'two hundred metres' with a quick snap to 'fourteen at the top'.",
    plateUrl: PLATES.aerial,
    plateCaption: "Fig. 2b — Arch-gravity profile tapering from 200 m at the canyon floor to 14 m crest.",
    simFocus: "profile",
  },
  {
    id: "beat-6",
    text: "It holds two and a half million cubic metres of concrete.",
    visualCue: "Mass volume readout · 2.5 million m³ arch-gravity wedge",
    deliveryNote: "Steady, measured emphasis on 'two and a half million cubic metres'.",
    plateUrl: PLATES.aerial,
    plateCaption: "Fig. 2c — Approximately 2.48 million m³ of mass concrete in the main dam body.",
    simFocus: "volume",
  },
  {
    id: "beat-7",
    text: "Four tunnels, each fifteen metres wide, first carried the Colorado River around the site.",
    visualCue: "1932 bypass cutaway · Four 15 m canyon diversion tunnels",
    deliveryNote: "Articulate 'Four tunnels, each fifteen metres wide' cleanly.",
    plateUrl: PLATES.tunnels,
    plateCaption: "Fig. 3 — Four concrete-lined 15.2 m diversion tunnels driven through canyon walls.",
    simFocus: "tunnels",
  },
  {
    id: "beat-8",
    text: "Behind it, Lake Mead stretches one hundred and eighty kilometres.",
    visualCue: "Upstream reservoir pan · 180 km Lake Mead reach",
    deliveryNote: "Broaden pacing as the view opens out over Lake Mead.",
    plateUrl: PLATES.aerial,
    plateCaption: "Fig. 2d — Lake Mead extending 180 km upstream behind the Black Canyon intake towers.",
    simFocus: "lakemead",
  },
  {
    id: "beat-9",
    text: "Seventeen generators inside make two thousand and eighty megawatts.",
    visualCue: "Powerhouse turbine hall · 17 spinning units at 2,080 MW",
    deliveryNote: "Punchy, energetic delivery on 'Seventeen generators' and 'two thousand and eighty megawatts'.",
    plateUrl: PLATES.turbines,
    plateCaption: "Fig. 4 — Seventeen main turbine-generator units rated at 2,080 MW peak capacity.",
    simFocus: "generators",
  },
  {
    id: "beat-10",
    text: "It was finished in nineteen thirty-six, two years early.",
    visualCue: "Completed 1936 crest · Two years ahead of schedule",
    deliveryNote: "Crisp pause before 'two years early' for emphasis.",
    plateUrl: PLATES.aerial,
    plateCaption: "Fig. 2e — Turned over to the Bureau of Reclamation in March 1936, ahead of schedule.",
    simFocus: "completion",
  },
  {
    id: "beat-11",
    text: "Follow for more.",
    visualCue: "End slate hold · Full hydro & canyon cross-section",
    deliveryNote: "Clean, unhurried closing sign-off.",
    plateUrl: PLATES.turbines,
    plateCaption: "Fig. 4b — Closing slate.",
    simFocus: "finale",
  },
];

export function computeDamMetrics(params: DamParams): DamMetricsResult {
  const flowFraction = Math.max(0, Math.min(1, params.coolingFlowPct / 100));
  // Uncooled monolith = 125 yrs; 100% chilled-water circulation = ~1.8 yrs (~22 months)
  const coolingYears = 125 / (1 + 68.4 * flowFraction);
  const corePeakTempC = 64 - 38 * flowFraction;

  const basePressureMpa = (1000 * 9.81 * params.lakeHeadM) / 1_000_000;
  const headEfficiency = Math.min(1.06, Math.max(0.45, params.lakeHeadM / 170));
  const powerOutputMw = Math.round((params.activeGenerators / 17) * 2080 * headEfficiency);
  const lakeStretchKm = Math.round((params.lakeHeadM / 170) * 180);

  return {
    coolingYears,
    basePressureMpa,
    powerOutputMw: Math.min(2080, powerOutputMw),
    lakeStretchKm: Math.min(180, lakeStretchKm),
    corePeakTempC,
  };
}

export interface TimedBeat {
  beat: ScriptBeat;
  index: number;
  startTime: number;
  endTime: number;
  wordCount: number;
}

export function computeTimedBeats(
  beats: ScriptBeat[],
  wpm: number,
  targetTotalDurationSec?: number | null
): { timedBeats: TimedBeat[]; totalDurationSec: number; totalWords: number } {
  const weights = beats.map((b) => {
    const words = b.text.trim().split(/\s+/).filter(Boolean).length;
    const punctuationPause = (b.text.match(/[.,]/g)?.length ?? 0) * 0.45;
    return Math.max(1.5, words + punctuationPause);
  });

  const totalWords = beats.reduce(
    (sum, b) => sum + b.text.trim().split(/\s+/).filter(Boolean).length,
    0
  );

  const estimatedTotal = weights.reduce((sum, w) => sum + (w / Math.max(90, wpm)) * 60, 0);
  const totalDurationSec =
    targetTotalDurationSec && targetTotalDurationSec > 0 ? targetTotalDurationSec : estimatedTotal;
  const totalWeight = weights.reduce((a, b) => a + b, 0) || 1;

  let cursor = 0;
  const timedBeats: TimedBeat[] = beats.map((beat, index) => {
    const wordCount = beat.text.trim().split(/\s+/).filter(Boolean).length;
    const slice = (weights[index] / totalWeight) * totalDurationSec;
    const startTime = cursor;
    const endTime = cursor + slice;
    cursor = endTime;
    return { beat, index, startTime, endTime, wordCount };
  });

  return { timedBeats, totalDurationSec, totalWords };
}

export function formatTimecode(seconds: number): string {
  const clamped = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
