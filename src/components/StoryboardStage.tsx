import { useState } from "react";
import { OrlojParams, OrlojTelemetry, ScriptBeat } from "../data/scriptData";
import { OrlojCanvas } from "./OrlojCanvas";

interface StoryboardStageProps {
  stageMode: "simulation" | "plates";
  activeBeat: ScriptBeat;
  activeBeatIndex: number;
  params: OrlojParams;
  telemetry: OrlojTelemetry;
  apostleTrigger: number;
  resetTrigger: number;
  onTickTime?: (deltaHours: number) => void;
}

export function StoryboardStage({
  stageMode,
  activeBeat,
  activeBeatIndex,
  params,
  telemetry,
  apostleTrigger,
  resetTrigger,
  onTickTime,
}: StoryboardStageProps) {
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});
  const imageFailed = Boolean(failedUrls[activeBeat.plateUrl]);

  return (
    <div className="relative w-full aspect-16/10 min-h-[340px] bg-slate-900 rounded-lg overflow-hidden border border-slate-200">
      {stageMode === "simulation" ? (
        <OrlojCanvas
          params={params}
          telemetry={telemetry}
          apostleTrigger={apostleTrigger}
          resetTrigger={resetTrigger}
          activeFocus={activeBeat.simFocus}
          activeCaption={activeBeat.text}
          activeBeatNumber={activeBeatIndex + 1}
          onTickTime={onTickTime}
        />
      ) : (
        <div className="relative w-full h-full bg-slate-900">
          {!imageFailed ? (
            <img
              key={activeBeat.plateUrl}
              src={activeBeat.plateUrl}
              alt={activeBeat.plateCaption}
              referrerPolicy="no-referrer"
              onError={() =>
                setFailedUrls((prev) => ({ ...prev, [activeBeat.plateUrl]: true }))
              }
              className="w-full h-full object-cover transition-opacity duration-300"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-slate-800 text-slate-200 p-8 text-center">
              <p className="font-serif text-xl font-medium mb-2">{activeBeat.visualCue}</p>
              <p className="text-sm text-slate-400 max-w-md">{activeBeat.plateCaption}</p>
            </div>
          )}

          {/* Measured bottom scrim for >= 4.5:1 subtitle legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent pointer-events-none" />

          <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 text-white">
            <div className="flex items-center gap-2 text-xs text-slate-300 mb-2 font-mono tabular-nums">
              <span>Beat {String(activeBeatIndex + 1).padStart(2, "0")}</span>
              <span aria-hidden="true">·</span>
              <span>{activeBeat.visualCue}</span>
            </div>
            <p className="font-serif text-xl md:text-2xl leading-snug text-white max-w-2xl text-balance">
              “{activeBeat.text}”
            </p>
            <p className="text-xs text-slate-300 mt-2">{activeBeat.plateCaption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
