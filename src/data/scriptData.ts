export type SimFocusPart =
  | "circle"
  | "weight"
  | "ring33"
  | "joints"
  | "bluestones"
  | "tools"
  | "trilithon"
  | "summer"
  | "winter"
  | "timeline"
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

export type MonumentPhase = "3000bce" | "2500bce" | "1500bce";

export interface StonehengeParams {
  dayOfYear: number; // 1 - 365 (172 = Summer Solstice, 355 = Winter Solstice)
  solarHour: number; // 3.5 - 21.5
  phase: MonumentPhase;
}

export interface SolarGeometryResult {
  seasonLabel: string;
  calendarDateLabel: string;
  declinationDeg: number;
  sunriseAzimuthDeg: number;
  sunsetAzimuthDeg: number;
  sunriseHour: number;
  sunsetHour: number;
  currentAzimuthDeg: number;
  currentElevationDeg: number;
  alignmentNote: string;
}

export const PLATES = {
  solsticeSunrise: "/src/assets/images/stonehenge_solstice_sunrise_1796923044623.jpg",
  mortiseJoints: "/src/assets/images/stonehenge_mortise_joints_1796923045123.jpg",
  bluestoneTransport: "/src/assets/images/stonehenge_bluestone_transport_1796923046044.jpg",
  winterSunset: "/src/assets/images/stonehenge_winter_sunset_1796923045860.jpg",
} as const;

export const VOICE_OPTIONS: VoiceOption[] = [
  { id: "Charon", label: "Charon", character: "Deep documentary baritone" },
  { id: "Kore", label: "Kore", character: "Crisp editorial narrator" },
  { id: "Fenrir", label: "Fenrir", character: "Gravelly dramatic historian" },
  { id: "Puck", label: "Puck", character: "Brisk short-form presenter" },
  { id: "Zephyr", label: "Zephyr", character: "Calm museum audio guide" },
];

export const DEFAULT_STONEHENGE_PARAMS: StonehengeParams = {
  dayOfYear: 172, // June 21 Summer Solstice
  solarHour: 4.9, // Solstice sunrise over Heel Stone
  phase: "1500bce",
};

export const INITIAL_SCRIPT_BEATS: ScriptBeat[] = [
  {
    id: "beat-1",
    text: "This circle of giant stones is five thousand years old.",
    visualCue: "Aerial wide establishing shot · Salisbury Plain circle",
    deliveryNote: "Open slow and grounded; give weight to 'five thousand years old'.",
    plateUrl: PLATES.solsticeSunrise,
    plateCaption: "Fig. 1 — Stonehenge sarsen circle and trilithons rising over Salisbury Plain.",
    simFocus: "circle",
  },
  {
    id: "beat-2",
    text: "Its biggest stones weigh about twenty-five tons each.",
    visualCue: "Low-angle push-in beside weathered sarsen upright",
    deliveryNote: "Emphasize 'twenty-five tons' with steady chest resonance.",
    plateUrl: PLATES.solsticeSunrise,
    plateCaption: "Fig. 1b — Marlborough Downs sarsen sandstone monoliths averaging 25 metric tons.",
    simFocus: "weight",
  },
  {
    id: "beat-3",
    text: "Thirty of them stood in a ring thirty-three metres wide.",
    visualCue: "Architectural plan overlay · 33 m outer circle ring",
    deliveryNote: "Crisp articulation on 'thirty' and 'thirty-three metres wide'.",
    plateUrl: PLATES.solsticeSunrise,
    plateCaption: "Fig. 1c — Outer sarsen ring of thirty uprights forming a 33-metre diameter circle.",
    simFocus: "ring33",
  },
  {
    id: "beat-4",
    text: "Lintels on top were locked in place with woodworking joints.",
    visualCue: "Architectural cutaway · Mortise-and-tenon stone joints",
    deliveryNote: "Clear explanatory cadence highlighting 'woodworking joints'.",
    plateUrl: PLATES.mortiseJoints,
    plateCaption: "Fig. 2 — Curved sarsen lintels secured by carved mortise-and-tenon and tongue-and-groove locks.",
    simFocus: "joints",
  },
  {
    id: "beat-5",
    text: "Smaller bluestones came from Wales, two hundred forty kilometres away.",
    visualCue: "Route & inner bluestone arc · Preseli Hills, Wales",
    deliveryNote: "Slight pause before 'two hundred forty kilometres away' to convey distance.",
    plateUrl: PLATES.bluestoneTransport,
    plateCaption: "Fig. 3 — Spotted dolerite bluestones quarried in Pembrokeshire, 240 km west.",
    simFocus: "bluestones",
  },
  {
    id: "beat-6",
    text: "Builders had no iron tools, only ropes, sledges and muscle.",
    visualCue: "Reconstructed haulage · Timber sledges and braided ropes",
    deliveryNote: "Punchy rhythmic list on 'ropes, sledges, and muscle'.",
    plateUrl: PLATES.bluestoneTransport,
    plateCaption: "Fig. 3b — Neolithic haulage using timber rollers, antler picks, stone mauls, and ropes.",
    simFocus: "tools",
  },
  {
    id: "beat-7",
    text: "The tallest trilithon stands about seven metres high.",
    visualCue: "Vertical tilt up central 7 m Great Trilithon",
    deliveryNote: "Lift slightly toward 'seven metres high' to convey vertical scale.",
    plateUrl: PLATES.winterSunset,
    plateCaption: "Fig. 4 — Central Great Trilithon rising roughly 7 metres above the Wiltshire chalk.",
    simFocus: "trilithon",
  },
  {
    id: "beat-8",
    text: "On the summer solstice, the sun rises over the Heel Stone.",
    visualCue: "Action cue · Align NE sunrise beam over Heel Stone",
    deliveryNote: "Brighten tone as solar beam locks onto the northeast Heel Stone axis.",
    plateUrl: PLATES.solsticeSunrise,
    plateCaption: "Fig. 1d — June 21 sunrise aligned at ~50.6° NE directly over the Heel Stone.",
    simFocus: "summer",
  },
  {
    id: "beat-9",
    text: "Six months later, the winter sun sets between the tallest stones.",
    visualCue: "Action cue · Rotate to SW winter solstice sunset axis",
    deliveryNote: "Drop tone slightly warmer for the opposite winter sunset alignment.",
    plateUrl: PLATES.winterSunset,
    plateCaption: "Fig. 4b — December 21 sunset framed at ~230.6° SW between the central trilithon uprights.",
    simFocus: "winter",
  },
  {
    id: "beat-10",
    text: "Work went on for about fifteen hundred years.",
    visualCue: "Phase progression · 3000 BCE earthwork to 1500 BCE",
    deliveryNote: "Measured, reflective pace across 'fifteen hundred years'.",
    plateUrl: PLATES.mortiseJoints,
    plateCaption: "Fig. 2b — Multi-generational construction spanning roughly 3000 BCE to 1500 BCE.",
    simFocus: "timeline",
  },
  {
    id: "beat-11",
    text: "Five thousand years on, it still tracks the sun. Follow for more.",
    visualCue: "Final solar alignment sweep · End slate hold",
    deliveryNote: "Crisp pause before 'it still tracks the sun'; clean sign-off.",
    plateUrl: PLATES.solsticeSunrise,
    plateCaption: "Fig. 1e — Enduring prehistoric solar calendar on Salisbury Plain.",
    simFocus: "finale",
  },
];

const MONTHS = [
  { name: "Jan", days: 31 },
  { name: "Feb", days: 28 },
  { name: "Mar", days: 31 },
  { name: "Apr", days: 30 },
  { name: "May", days: 31 },
  { name: "Jun", days: 30 },
  { name: "Jul", days: 31 },
  { name: "Aug", days: 31 },
  { name: "Sep", days: 30 },
  { name: "Oct", days: 31 },
  { name: "Nov", days: 30 },
  { name: "Dec", days: 31 },
];

export function formatSolarHour(hourFloat: number): string {
  const clamped = ((hourFloat % 24) + 24) % 24;
  const hh = Math.floor(clamped);
  const mm = Math.round((clamped - hh) * 60) % 60;
  return `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
}

export function computeSolarGeometry(params: StonehengeParams): SolarGeometryResult {
  // Salisbury Plain latitude: 51.1789° N
  const latRad = (51.1789 * Math.PI) / 180;
  const day = Math.max(1, Math.min(365, Math.round(params.dayOfYear)));

  // Calendar label
  let rem = day;
  let monthName = "Jan";
  for (const m of MONTHS) {
    if (rem <= m.days) {
      monthName = m.name;
      break;
    }
    rem -= m.days;
  }
  const calendarDateLabel = `${monthName} ${rem}`;

  // Solar declination approximation
  const declDeg = 23.44 * Math.sin(((2 * Math.PI) / 365) * (day - 80));
  const declRad = (declDeg * Math.PI) / 180;

  // Sunrise / sunset hour angle
  const cosH0 = Math.max(-0.98, Math.min(0.98, -Math.tan(latRad) * Math.tan(declRad)));
  const h0Rad = Math.acos(cosH0);
  const h0Hours = (h0Rad * 180) / Math.PI / 15;

  const sunriseHour = 12 - h0Hours;
  const sunsetHour = 12 + h0Hours;

  // Sunrise & sunset azimuths (degrees clockwise from North)
  const cosAzRise = Math.max(-0.99, Math.min(0.99, Math.sin(declRad) / Math.cos(latRad)));
  const sunriseAzimuthDeg = (Math.acos(cosAzRise) * 180) / Math.PI;
  const sunsetAzimuthDeg = 360 - sunriseAzimuthDeg;

  // Current sun elevation and azimuth at solarHour
  const hourAngleRad = ((params.solarHour - 12) * 15 * Math.PI) / 180;
  const sinElev =
    Math.sin(latRad) * Math.sin(declRad) +
    Math.cos(latRad) * Math.cos(declRad) * Math.cos(hourAngleRad);
  const elevRad = Math.asin(Math.max(-1, Math.min(1, sinElev)));
  const currentElevationDeg = (elevRad * 180) / Math.PI;

  const cosElev = Math.max(0.001, Math.cos(elevRad));
  const sinAz = (-Math.cos(declRad) * Math.sin(hourAngleRad)) / cosElev;
  const cosAz =
    (Math.sin(declRad) - Math.sin(latRad) * Math.sin(elevRad)) /
    (Math.cos(latRad) * cosElev);
  let currentAzimuthDeg = (Math.atan2(sinAz, cosAz) * 180) / Math.PI;
  if (currentAzimuthDeg < 0) currentAzimuthDeg += 360;

  let seasonLabel = "Mid-Season";
  let alignmentNote = "Sweeping between solstice axes";

  if (Math.abs(day - 172) <= 5) {
    seasonLabel = "Summer Solstice";
    alignmentNote = "Sunrise aligns over Heel Stone (NE)";
  } else if (Math.abs(day - 355) <= 5) {
    seasonLabel = "Winter Solstice";
    alignmentNote = "Sunset aligns through Great Trilithon (SW)";
  } else if (Math.abs(day - 80) <= 5) {
    seasonLabel = "Vernal Equinox";
    alignmentNote = "Due East sunrise · Due West sunset";
  } else if (Math.abs(day - 265) <= 5) {
    seasonLabel = "Autumn Equinox";
    alignmentNote = "Due East sunrise · Due West sunset";
  }

  return {
    seasonLabel,
    calendarDateLabel,
    declinationDeg: declDeg,
    sunriseAzimuthDeg,
    sunsetAzimuthDeg,
    sunriseHour,
    sunsetHour,
    currentAzimuthDeg,
    currentElevationDeg,
    alignmentNote,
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
