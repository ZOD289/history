export type SimFocusPart =
  | "facade"
  | "origin"
  | "dial"
  | "sun"
  | "moon"
  | "calendar"
  | "apostles"
  | "restoration"
  | "legacy"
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

export interface OrlojParams {
  solarHour: number; // 0 - 24
  lunarDay: number; // 0 - 29.53
  dayOfYear: number; // 1 - 365
  speedMultiplier: number; // 0 (paused), 1, 60, 600
}

export interface OrlojTelemetry {
  formattedSolarTime: string;
  lunarPhaseName: string;
  lunarIlluminationPct: number;
  zodiacSign: string;
  calendarMonth: string;
  calendarDayOfMonth: number;
}

export const PLATES = {
  facade: "/src/assets/images/prague_orloj_facade_1796844640064.jpg",
  astrolabe: "/src/assets/images/prague_orloj_astrolabe_1796844641611.jpg",
  apostles: "/src/assets/images/prague_orloj_apostles_1796844642499.jpg",
  calendarGears: "/src/assets/images/prague_orloj_calendar_gears_1796844642899.jpg",
} as const;

export const VOICE_OPTIONS: VoiceOption[] = [
  { id: "Charon", label: "Charon", character: "Deep documentary baritone" },
  { id: "Kore", label: "Kore", character: "Crisp editorial narrator" },
  { id: "Fenrir", label: "Fenrir", character: "Gravelly dramatic historian" },
  { id: "Puck", label: "Puck", character: "Brisk short-form presenter" },
  { id: "Zephyr", label: "Zephyr", character: "Calm museum audio guide" },
];

export const DEFAULT_ORLOJ_PARAMS: OrlojParams = {
  solarHour: 13.75, // 13:45 daytime showcase
  lunarDay: 11.2, // Waxing gibbous
  dayOfYear: 162, // Mid-June (Gemini / Cancer cusp)
  speedMultiplier: 60,
};

export const INITIAL_SCRIPT_BEATS: ScriptBeat[] = [
  {
    id: "beat-1",
    text: "This clock has been running for over six hundred years.",
    visualCue: "Wide establishing shot · Old Town Hall tower at dusk",
    deliveryNote: "Open calm and resonant; let 'over six hundred years' land cleanly.",
    plateUrl: PLATES.facade,
    plateCaption: "Fig. 1 — Prague Astronomical Clock (Orloj) on the southern facade of Old Town Hall.",
    simFocus: "facade",
  },
  {
    id: "beat-2",
    text: "It hangs on the Old Town Hall in Prague, installed in fourteen ten.",
    visualCue: "Slow tilt up Gothic masonry · 1410 date marker",
    deliveryNote: "Articulate 'Old Town Hall in Prague' and pause slightly before 'fourteen ten'.",
    plateUrl: PLATES.facade,
    plateCaption: "Fig. 1b — Built in 1410 by clockmaker Mikuláš of Kadaň and astronomer Jan Šindel.",
    simFocus: "origin",
  },
  {
    id: "beat-3",
    text: "Its giant dial tracks the sun, the moon and the twelve zodiac signs.",
    visualCue: "Close-up on astrolabe dial · Zodiac & horizon rings",
    deliveryNote: "Steady rhythmic cadence listing sun, moon, and twelve zodiac signs.",
    plateUrl: PLATES.astrolabe,
    plateCaption: "Fig. 2 — Geocentric astrolabe face displaying celestial coordinates and zodiac ring.",
    simFocus: "dial",
  },
  {
    id: "beat-4",
    text: "A golden hand follows the sun around the zodiac ring.",
    visualCue: "Highlight gilded solar hand moving across zodiac",
    deliveryNote: "Warm, observant inflection tracing the motion of the golden hand.",
    plateUrl: PLATES.astrolabe,
    plateCaption: "Fig. 2b — Gilded solar arm riding along the eccentric rotating ecliptic ring.",
    simFocus: "sun",
  },
  {
    id: "beat-5",
    text: "A small sphere shows the moon changing phase through the month.",
    visualCue: "Macro focus on half-silvered lunar phase sphere",
    deliveryNote: "Measured pace; slight emphasis on 'changing phase'.",
    plateUrl: PLATES.astrolabe,
    plateCaption: "Fig. 2c — Rotating half-black, half-silver sphere modeling the 29.5-day lunar cycle.",
    simFocus: "moon",
  },
  {
    id: "beat-6",
    text: "Below it, a calendar dial was added around fourteen ninety.",
    visualCue: "Pan down to lower calendar wheel & seasonal medallions",
    deliveryNote: "Clean transition down to 'fourteen ninety'.",
    plateUrl: PLATES.calendarGears,
    plateCaption: "Fig. 3 — Lower calendar medallion wheel added circa 1490 (painted by Josef Mánes in 1866).",
    simFocus: "calendar",
  },
  {
    id: "beat-7",
    text: "Every hour, twelve apostles appear in two small windows above.",
    visualCue: "Action cue · Twin upper shutters open for hourly parade",
    deliveryNote: "Lift energy as the hourly chime begins and the apostles emerge.",
    plateUrl: PLATES.apostles,
    plateCaption: "Fig. 4 — Twin Gothic trapdoors open hourly to reveal the procession of the twelve apostles.",
    simFocus: "apostles",
  },
  {
    id: "beat-8",
    text: "In nineteen forty five, fire damaged it, and by nineteen forty eight it ran again.",
    visualCue: "Archival gear train cutaway · Post-1945 restoration",
    deliveryNote: "Somber weight on 'nineteen forty five', shifting to quiet resilience on 'ran again'.",
    plateUrl: PLATES.calendarGears,
    plateCaption: "Fig. 3b — Severely burned during the Prague Uprising in May 1945; restored and restarted in 1948.",
    simFocus: "restoration",
  },
  {
    id: "beat-9",
    text: "It is the oldest astronomical clock still working today.",
    visualCue: "Full dial & tower hold · Continuous 1410–present span",
    deliveryNote: "Clear, authoritative emphasis on 'oldest' and 'still working today'.",
    plateUrl: PLATES.facade,
    plateCaption: "Fig. 1c — Oldest operating astronomical clock in the world still driven by historic gearwork.",
    simFocus: "legacy",
  },
  {
    id: "beat-10",
    text: "No batteries, no screens, just gears and sky. Follow for more.",
    visualCue: "Closing clockwork gear sync · End slate hold",
    deliveryNote: "Crisp pause after 'no screens' and 'just gears and sky'; clean sign-off.",
    plateUrl: PLATES.astrolabe,
    plateCaption: "Fig. 2d — Pure mechanical astronomy translating brass gear ratios into celestial motion.",
    simFocus: "finale",
  },
];

const ZODIAC_SIGNS = [
  "Capricorn",
  "Aquarius",
  "Pisces",
  "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius",
];

const MONTHS = [
  { name: "January", days: 31 },
  { name: "February", days: 28 },
  { name: "March", days: 31 },
  { name: "April", days: 30 },
  { name: "May", days: 31 },
  { name: "June", days: 30 },
  { name: "July", days: 31 },
  { name: "August", days: 31 },
  { name: "September", days: 30 },
  { name: "October", days: 31 },
  { name: "November", days: 30 },
  { name: "December", days: 31 },
];

export function computeOrlojTelemetry(params: OrlojParams): OrlojTelemetry {
  const totalMinutes = Math.round(((params.solarHour % 24) + 24) % 24 * 60);
  const hh = Math.floor(totalMinutes / 60) % 24;
  const mm = totalMinutes % 60;
  const formattedSolarTime = `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;

  const synodic = 29.53;
  const normalizedLunar = ((params.lunarDay % synodic) + synodic) % synodic;
  const phaseAngle = (normalizedLunar / synodic) * Math.PI * 2;
  const lunarIlluminationPct = Math.round(((1 - Math.cos(phaseAngle)) / 2) * 100);

  let lunarPhaseName = "New Moon";
  if (normalizedLunar < 1.8) lunarPhaseName = "New Moon";
  else if (normalizedLunar < 6.4) lunarPhaseName = "Waxing Crescent";
  else if (normalizedLunar < 8.6) lunarPhaseName = "First Quarter";
  else if (normalizedLunar < 13.5) lunarPhaseName = "Waxing Gibbous";
  else if (normalizedLunar < 16.0) lunarPhaseName = "Full Moon";
  else if (normalizedLunar < 21.0) lunarPhaseName = "Waning Gibbous";
  else if (normalizedLunar < 23.4) lunarPhaseName = "Last Quarter";
  else if (normalizedLunar < 27.8) lunarPhaseName = "Waning Crescent";

  const clampedDay = Math.max(1, Math.min(365, Math.round(params.dayOfYear)));
  let remaining = clampedDay;
  let monthIndex = 0;
  for (let i = 0; i < MONTHS.length; i++) {
    if (remaining <= MONTHS[i].days) {
      monthIndex = i;
      break;
    }
    remaining -= MONTHS[i].days;
  }

  // Approximate tropical zodiac sign by day of year (Jan 1 ≈ Capricorn)
  const zodiacIndex = Math.floor(((clampedDay + 10) % 365) / 30.42) % 12;

  return {
    formattedSolarTime,
    lunarPhaseName,
    lunarIlluminationPct,
    zodiacSign: ZODIAC_SIGNS[zodiacIndex],
    calendarMonth: MONTHS[monthIndex].name,
    calendarDayOfMonth: remaining,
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
