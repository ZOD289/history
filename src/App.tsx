import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  Download,
  Loader2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  X,
} from "lucide-react";
import { BeatScriptDeck } from "./components/BeatScriptDeck";
import { DamControlStrip } from "./components/DamControlStrip";
import { HistoricalDossier } from "./components/HistoricalDossier";
import { StoryboardStage } from "./components/StoryboardStage";
import {
  computeDamMetrics,
  computeTimedBeats,
  DamParams,
  DEFAULT_DAM_PARAMS,
  formatTimecode,
  INITIAL_SCRIPT_BEATS,
  PLATES,
  ScriptBeat,
  VOICE_OPTIONS,
  VoiceOption,
} from "./data/scriptData";

const STORAGE_SCRIPT_KEY = "hoover_studio_beats_v1";
const STORAGE_PARAMS_KEY = "hoover_studio_params_v1";

function base64ToBlobUrl(base64: string, mimeType: string): string {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blob = new Blob([bytes], { type: mimeType || "audio/wav" });
  return URL.createObjectURL(blob);
}

export default function App() {
  const [beats, setBeats] = useState<ScriptBeat[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_SCRIPT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ScriptBeat[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_SCRIPT_BEATS;
  });

  const [params, setParams] = useState<DamParams>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PARAMS_KEY);
      if (saved) {
        return { ...DEFAULT_DAM_PARAMS, ...JSON.parse(saved) };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_DAM_PARAMS;
  });

  const [stageMode, setStageMode] = useState<"simulation" | "plates">("simulation");
  const [selectedVoice, setSelectedVoice] = useState<VoiceOption["id"]>("Charon");
  const [wpm, setWpm] = useState<number>(162);
  const [deliveryStyle, setDeliveryStyle] = useState<string>(
    "Authoritative engineering documentary narrator, crisp articulation of dimensions and numbers, steady momentum through completion."
  );

  // Playback state (supports both generated Gemini TTS WAV and live teleprompter preview)
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioDuration, setAudioDuration] = useState<number | null>(null);
  const [generatedVoiceLabel, setGeneratedVoiceLabel] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  // Loading & error states
  const [isGeneratingAudio, setIsGeneratingAudio] = useState(false);
  const [isAdaptingScript, setIsAdaptingScript] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Auto-sync engineering construction stage across beats
  const [syncStagesToBeats, setSyncStagesToBeats] = useState(true);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lastTriggeredBeatRef = useRef<number>(-1);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SCRIPT_KEY, JSON.stringify(beats));
    } catch {
      // ignore
    }
  }, [beats]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PARAMS_KEY, JSON.stringify(params));
    } catch {
      // ignore
    }
  }, [params]);

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const metrics = useMemo(() => computeDamMetrics(params), [params]);

  const { timedBeats, totalDurationSec, totalWords } = useMemo(
    () => computeTimedBeats(beats, wpm, audioUrl ? audioDuration : null),
    [beats, wpm, audioUrl, audioDuration]
  );

  const activeBeatIndex = useMemo(() => {
    const idx = timedBeats.findIndex(
      (tb) => currentTime >= tb.startTime && currentTime < tb.endTime
    );
    if (idx !== -1) return idx;
    return currentTime >= totalDurationSec ? Math.max(0, timedBeats.length - 1) : 0;
  }, [timedBeats, currentTime, totalDurationSec]);

  const activeBeat = beats[activeBeatIndex] || beats[0];

  const isModified = useMemo(() => {
    if (beats.length !== INITIAL_SCRIPT_BEATS.length) return true;
    return beats.some((b, i) => b.text !== INITIAL_SCRIPT_BEATS[i].text);
  }, [beats]);

  // Auto-sync dam phase when playing through cooling, diversion, and power generation beats
  useEffect(() => {
    if (!isPlaying || !syncStagesToBeats) {
      if (!isPlaying) lastTriggeredBeatRef.current = -1;
      return;
    }
    if (lastTriggeredBeatRef.current === activeBeatIndex) return;
    lastTriggeredBeatRef.current = activeBeatIndex;

    const focus = activeBeat?.simFocus;
    if (focus === "hydration") {
      setParams((prev) => ({ ...prev, stage: "cooling", coolingFlowPct: 0 }));
    } else if (focus === "blocks" || focus === "pipes") {
      setParams((prev) => ({ ...prev, stage: "cooling", coolingFlowPct: 100 }));
    } else if (focus === "tunnels") {
      setParams((prev) => ({ ...prev, stage: "diversion" }));
    } else if (
      focus === "height" ||
      focus === "lakemead" ||
      focus === "generators" ||
      focus === "completion"
    ) {
      setParams((prev) => ({
        ...prev,
        stage: "completed",
        coolingFlowPct: 100,
        activeGenerators: 17,
      }));
    }
  }, [isPlaying, syncStagesToBeats, activeBeatIndex, activeBeat]);

  // Teleprompter clock when playing without generated audio
  useEffect(() => {
    if (!isPlaying || audioUrl) return;
    let rafId = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setCurrentTime((prev) => {
        const next = prev + dt;
        if (next >= totalDurationSec) {
          setIsPlaying(false);
          return totalDurationSec;
        }
        return next;
      });
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, audioUrl, totalDurationSec]);

  // Sync HTMLAudioElement with React playback state
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !audioUrl) return;

    if (isPlaying) {
      audio.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying, audioUrl]);

  const handleTogglePlay = () => {
    if (currentTime >= totalDurationSec - 0.05) {
      setCurrentTime(0);
      if (audioRef.current) audioRef.current.currentTime = 0;
      lastTriggeredBeatRef.current = -1;
    }
    setIsPlaying((prev) => !prev);
  };

  const handleSeek = (nextTime: number) => {
    const clamped = Math.max(0, Math.min(totalDurationSec, nextTime));
    setCurrentTime(clamped);
    if (audioRef.current && audioUrl) {
      audioRef.current.currentTime = clamped;
    }
    if (clamped < 1) {
      lastTriggeredBeatRef.current = -1;
    }
  };

  const handleSelectBeat = (index: number, startTime: number) => {
    handleSeek(startTime + 0.02);
    const focus = beats[index]?.simFocus;
    if (focus === "tunnels") {
      setParams((prev) => ({ ...prev, stage: "diversion" }));
    } else if (focus === "blocks" || focus === "pipes") {
      setParams((prev) => ({ ...prev, stage: "cooling", coolingFlowPct: 100 }));
    } else if (focus === "generators" || focus === "lakemead" || focus === "completion") {
      setParams((prev) => ({ ...prev, stage: "completed", coolingFlowPct: 100 }));
    }
  };

  const handleUpdateBeatText = (index: number, newText: string) => {
    setBeats((prev) =>
      prev.map((item, idx) => (idx === index ? { ...item, text: newText } : item))
    );
    if (audioUrl) {
      setIsPlaying(false);
      setAudioUrl(null);
      setAudioDuration(null);
      setGeneratedVoiceLabel(null);
    }
  };

  const handleRestoreOriginal = () => {
    setBeats(INITIAL_SCRIPT_BEATS);
    setIsPlaying(false);
    setCurrentTime(0);
    setAudioUrl(null);
    setAudioDuration(null);
    setGeneratedVoiceLabel(null);
  };

  const handleGenerateVoiceOver = async () => {
    setErrorMessage(null);
    setIsGeneratingAudio(true);
    setIsPlaying(false);

    try {
      const combinedScript = beats.map((b) => b.text.trim()).join(" ");
      const response = await fetch("/api/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: combinedScript,
          voiceName: selectedVoice,
          style: deliveryStyle,
        }),
      });

      const data = (await response.json()) as {
        audioBase64?: string;
        mimeType?: string;
        voiceName?: string;
        error?: string;
      };

      if (!response.ok || !data.audioBase64) {
        throw new Error(data.error || "Failed to generate voice-over audio.");
      }

      const url = base64ToBlobUrl(data.audioBase64, data.mimeType || "audio/wav");
      setAudioUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return url;
      });
      setGeneratedVoiceLabel(data.voiceName || selectedVoice);
      setCurrentTime(0);
      lastTriggeredBeatRef.current = -1;
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Could not generate voice-over audio."
      );
    } finally {
      setIsGeneratingAudio(false);
    }
  };

  const handleAdaptScript = async (
    preset: "tight-hook" | "cinema-trailer" | "engineering-focus"
  ) => {
    setErrorMessage(null);
    setIsAdaptingScript(true);
    setIsPlaying(false);

    try {
      const response = await fetch("/api/script/adapt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lines: INITIAL_SCRIPT_BEATS.map((b) => b.text),
          preset,
        }),
      });

      const data = (await response.json()) as {
        beats?: Array<{ text: string; visualCue: string; deliveryNote: string }>;
        error?: string;
      };

      if (!response.ok || !data.beats) {
        throw new Error(data.error || "Failed to adapt script.");
      }

      const mapped: ScriptBeat[] = data.beats.map((item, idx) => {
        const ratio = idx / Math.max(1, data.beats!.length - 1);
        const plateUrl =
          ratio < 0.3
            ? PLATES.blocks
            : ratio < 0.58
            ? PLATES.aerial
            : ratio < 0.72
            ? PLATES.tunnels
            : PLATES.turbines;

        const simFocus =
          ratio < 0.1
            ? "hydration"
            : ratio < 0.2
            ? "blocks"
            : ratio < 0.3
            ? "pipes"
            : ratio < 0.4
            ? "height"
            : ratio < 0.5
            ? "profile"
            : ratio < 0.6
            ? "volume"
            : ratio < 0.7
            ? "tunnels"
            : ratio < 0.8
            ? "lakemead"
            : ratio < 0.9
            ? "generators"
            : "completion";

        return {
          id: `adapted-${idx + 1}`,
          text: item.text,
          visualCue: item.visualCue,
          deliveryNote: item.deliveryNote,
          plateUrl,
          plateCaption: `Beat ${idx + 1} — ${item.visualCue}`,
          simFocus,
        };
      });

      setBeats(mapped);
      setCurrentTime(0);
      setAudioUrl(null);
      setAudioDuration(null);
      setGeneratedVoiceLabel(null);
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Failed to adapt script.");
    } finally {
      setIsAdaptingScript(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col">
      {audioUrl && (
        <audio
          ref={audioRef}
          src={audioUrl}
          onLoadedMetadata={(e) => {
            const dur = e.currentTarget.duration;
            if (Number.isFinite(dur) && dur > 0) {
              setAudioDuration(dur);
            }
          }}
          onTimeUpdate={(e) => {
            setCurrentTime(e.currentTarget.currentTime);
          }}
          onEnded={() => {
            setIsPlaying(false);
          }}
        />
      )}

      {/* Top Bar Contract: 3 zones, single-line controls */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-[1280px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <a
            href="#storyboard"
            className="font-serif text-lg font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            Boulder Dam Studio
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#storyboard"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Storyboard
            </a>
            <a
              href="#script-sheet"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Script Sheet
            </a>
            <a
              href="#engineering-lab"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Engineering Lab
            </a>
            <a
              href="#historical-notes"
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Historical Notes
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              disabled={isGeneratingAudio}
              onClick={handleGenerateVoiceOver}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-800 hover:bg-blue-900 disabled:opacity-60 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isGeneratingAudio ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                  <span>Generating Audio…</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Generate Voice-Over</span>
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-[1280px] w-full mx-auto px-6 py-8 space-y-8">
        {errorMessage && (
          <div
            role="alert"
            className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 flex items-start justify-between gap-4 text-sm text-red-900"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-red-700 mt-0.5 shrink-0" aria-hidden="true" />
              <p>{errorMessage}</p>
            </div>
            <button
              type="button"
              onClick={() => setErrorMessage(null)}
              aria-label="Dismiss error"
              className="text-red-700 hover:text-red-900 p-0.5 cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Editorial Hero Header */}
        <section id="storyboard" className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-slate-500 mb-2">
              <span>Documentary Voice-Over Production</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>Black Canyon · Completed 1936</span>
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 text-balance">
              Hoover Dam: Ice-Cooled Concrete in Black Canyon
            </h1>
          </div>

          <div
            role="tablist"
            aria-label="Stage Display Mode"
            className="inline-flex items-center p-1 bg-slate-200/75 rounded-lg self-start lg:self-end shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={stageMode === "simulation"}
              onClick={() => setStageMode("simulation")}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                stageMode === "simulation"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Dam Cross-Section
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={stageMode === "plates"}
              onClick={() => setStageMode("plates")}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                stageMode === "plates"
                  ? "bg-white text-slate-900 shadow-xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Documentary Plates
            </button>
          </div>
        </section>

        {/* Main Two-Zone Studio */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-4">
            <StoryboardStage
              stageMode={stageMode}
              activeBeat={activeBeat}
              activeBeatIndex={activeBeatIndex}
              params={params}
              metrics={metrics}
            />

            {/* Voice-Over Transport & Studio Controls */}
            <div className="bg-white border border-slate-200 rounded-lg p-5 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-mono tabular-nums text-slate-500">
                  <span>
                    {audioUrl
                      ? `Studio Audio · ${generatedVoiceLabel}`
                      : `Teleprompter Preview · ${wpm} WPM`}
                  </span>
                  <span>
                    {formatTimecode(currentTime)} / {formatTimecode(totalDurationSec)}
                  </span>
                </div>

                <div className="relative flex items-center">
                  <input
                    type="range"
                    aria-label="Voice-over timeline position"
                    min={0}
                    max={totalDurationSec || 1}
                    step={0.05}
                    value={Math.min(currentTime, totalDurationSec)}
                    onChange={(e) => handleSeek(Number(e.target.value))}
                    className="w-full studio-range"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{audioUrl ? "Play Voice-Over" : "Preview Sync"}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      handleSeek(0);
                    }}
                    aria-label="Rewind to start"
                    className="p-2 text-slate-600 hover:text-slate-900 border border-slate-200 rounded-md hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>

                  {audioUrl && (
                    <a
                      href={audioUrl}
                      download="hoover-dam-voiceover.wav"
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-blue-800 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-md transition-colors whitespace-nowrap shrink-0"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Download WAV</span>
                    </a>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex items-center gap-2">
                    <label htmlFor="voice-select" className="text-xs font-medium text-slate-600">
                      Narrator
                    </label>
                    <select
                      id="voice-select"
                      value={selectedVoice}
                      onChange={(e) => setSelectedVoice(e.target.value as VoiceOption["id"])}
                      className="text-xs font-medium text-slate-900 bg-slate-50 border border-slate-200 rounded-md px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-700"
                    >
                      {VOICE_OPTIONS.map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.label} — {v.character}
                        </option>
                      ))}
                    </select>
                  </div>

                  {!audioUrl && (
                    <div className="flex items-center gap-2">
                      <label htmlFor="wpm-select" className="text-xs font-medium text-slate-600">
                        Pace
                      </label>
                      <select
                        id="wpm-select"
                        value={wpm}
                        onChange={(e) => setWpm(Number(e.target.value))}
                        className="text-xs font-medium text-slate-900 bg-slate-50 border border-slate-200 rounded-md px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-700"
                      >
                        <option value={145}>145 WPM (Measured)</option>
                        <option value={162}>162 WPM (Standard)</option>
                        <option value={180}>180 WPM (Brisk)</option>
                      </select>
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                <div>
                  <label
                    htmlFor="voice-direction"
                    className="block text-xs font-medium text-slate-600 mb-1"
                  >
                    Voice Direction Prompt
                  </label>
                  <input
                    id="voice-direction"
                    type="text"
                    value={deliveryStyle}
                    onChange={(e) => setDeliveryStyle(e.target.value)}
                    placeholder="e.g., Authoritative engineering documentary narrator..."
                    className="w-full text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>
                <div className="text-xs text-slate-600">
                  <span className="font-medium text-slate-800">
                    Beat {String(activeBeatIndex + 1).padStart(2, "0")} Delivery Note:
                  </span>{" "}
                  {activeBeat.deliveryNote}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 xl:col-span-4">
            <BeatScriptDeck
              beats={beats}
              timedBeats={timedBeats}
              totalWords={totalWords}
              totalDurationSec={totalDurationSec}
              activeBeatIndex={activeBeatIndex}
              isAdapting={isAdaptingScript}
              isModified={isModified}
              onSelectBeat={handleSelectBeat}
              onUpdateBeatText={handleUpdateBeatText}
              onAdaptScript={handleAdaptScript}
              onRestoreOriginal={handleRestoreOriginal}
            />
          </div>
        </section>

        {/* Interactive Concrete Cooling & Hydroelectric Strip */}
        <DamControlStrip
          params={params}
          metrics={metrics}
          syncStagesToBeats={syncStagesToBeats}
          onChangeParams={setParams}
          onToggleSyncStages={setSyncStagesToBeats}
        />

        {/* Historical Context & Production Dossier */}
        <HistoricalDossier />
      </main>

      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[1280px] mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>Boulder Dam Studio · Civil Engineering & Documentary Voice-Over Production</p>
          <div className="flex items-center gap-6">
            <a href="#storyboard" className="hover:text-slate-800 transition-colors">
              Storyboard
            </a>
            <a href="#engineering-lab" className="hover:text-slate-800 transition-colors">
              Engineering Lab
            </a>
            <a href="#historical-notes" className="hover:text-slate-800 transition-colors">
              Historical Notes
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
