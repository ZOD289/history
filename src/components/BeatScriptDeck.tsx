import { useState } from "react";
import { Check, Copy, Pencil, RotateCcw, Sparkles } from "lucide-react";
import { formatTimecode, ScriptBeat, TimedBeat } from "../data/scriptData";

interface BeatScriptDeckProps {
  beats: ScriptBeat[];
  timedBeats: TimedBeat[];
  totalWords: number;
  totalDurationSec: number;
  activeBeatIndex: number;
  isAdapting: boolean;
  isModified: boolean;
  onSelectBeat: (index: number, startTime: number) => void;
  onUpdateBeatText: (index: number, newText: string) => void;
  onAdaptScript: (preset: "tight-hook" | "cinema-trailer" | "engineering-focus") => void;
  onRestoreOriginal: () => void;
}

export function BeatScriptDeck({
  beats,
  timedBeats,
  totalWords,
  totalDurationSec,
  activeBeatIndex,
  isAdapting,
  isModified,
  onSelectBeat,
  onUpdateBeatText,
  onAdaptScript,
  onRestoreOriginal,
}: BeatScriptDeckProps) {
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [draftText, setDraftText] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const fullText = beats.map((b) => b.text).join("\n");
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const startEditing = (index: number, currentText: string) => {
    setEditingIndex(index);
    setDraftText(currentText);
  };

  const commitEdit = (index: number) => {
    const trimmed = draftText.trim();
    if (trimmed) {
      onUpdateBeatText(index, trimmed);
    }
    setEditingIndex(null);
  };

  return (
    <section
      id="script-sheet"
      aria-label="Timed Voice-Over Script Beats"
      className="bg-white border border-slate-200 rounded-lg flex flex-col h-full overflow-hidden"
    >
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
        <div className="min-w-0">
          <h2 className="font-serif text-lg font-semibold text-slate-900 truncate">
            Voice-Over Script
          </h2>
          <p className="text-xs text-slate-500 mt-0.5 font-mono tabular-nums">
            <span>{beats.length} Beats</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>{totalWords} Words</span>
            <span className="mx-1.5" aria-hidden="true">·</span>
            <span>{formatTimecode(totalDurationSec)} Read</span>
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {isModified && (
            <button
              type="button"
              onClick={onRestoreOriginal}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 border border-slate-200 rounded-md hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              title="Restore original script"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Restore</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 border border-slate-200 rounded-md hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy Script</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* AI Adaptation Bar */}
      <div className="px-5 py-2.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2 flex-wrap">
        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
          <Sparkles className="w-3.5 h-3.5 text-blue-700" aria-hidden="true" />
          <span>Script Variants</span>
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={isAdapting}
            onClick={() => onAdaptScript("tight-hook")}
            className="px-2.5 py-1 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded hover:border-slate-300 hover:text-slate-900 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Tight 28s
          </button>
          <button
            type="button"
            disabled={isAdapting}
            onClick={() => onAdaptScript("cinema-trailer")}
            className="px-2.5 py-1 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded hover:border-slate-300 hover:text-slate-900 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Cinema
          </button>
          <button
            type="button"
            disabled={isAdapting}
            onClick={() => onAdaptScript("engineering-focus")}
            className="px-2.5 py-1 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded hover:border-slate-300 hover:text-slate-900 disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Engineering Focus
          </button>
        </div>
      </div>

      {/* Beat List */}
      <div className="flex-1 overflow-y-auto divide-y divide-slate-100 max-h-[540px]">
        {timedBeats.map(({ beat, index, startTime, endTime, wordCount }) => {
          const isActive = index === activeBeatIndex;
          const isEditing = editingIndex === index;

          return (
            <div
              key={beat.id}
              className={`px-5 py-3.5 transition-colors ${
                isActive ? "bg-blue-50/70" : "hover:bg-slate-50/80"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <button
                  type="button"
                  onClick={() => onSelectBeat(index, startTime)}
                  className="text-left flex items-center gap-2 text-xs font-mono tabular-nums cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded"
                >
                  <span
                    className={`font-medium ${
                      isActive ? "text-blue-800" : "text-slate-400"
                    }`}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-slate-400" aria-hidden="true">·</span>
                  <span className={isActive ? "text-blue-800" : "text-slate-500"}>
                    {formatTimecode(startTime)} – {formatTimecode(endTime)}
                  </span>
                  <span className="text-slate-300" aria-hidden="true">·</span>
                  <span className="text-slate-400">{wordCount}w</span>
                </button>

                {!isEditing && (
                  <button
                    type="button"
                    onClick={() => startEditing(index, beat.text)}
                    aria-label={`Edit beat ${index + 1}`}
                    className="p-1 text-slate-400 hover:text-slate-700 rounded hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              {isEditing ? (
                <div className="mt-1.5 space-y-2">
                  <textarea
                    value={draftText}
                    onChange={(e) => setDraftText(e.target.value)}
                    rows={2}
                    className="w-full text-sm text-slate-900 bg-white border border-blue-400 rounded-md px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingIndex(null)}
                      className="px-2.5 py-1 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={() => commitEdit(index)}
                      className="px-2.5 py-1 text-xs font-medium text-white bg-blue-800 hover:bg-blue-900 rounded cursor-pointer"
                    >
                      Save Line
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => onSelectBeat(index, startTime)}
                  className="w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded"
                >
                  <p
                    className={`text-[15px] leading-snug ${
                      isActive ? "text-slate-950 font-medium" : "text-slate-800"
                    }`}
                  >
                    {beat.text}
                  </p>
                  <p className="text-xs text-slate-500 mt-1 truncate">
                    {beat.visualCue}
                  </p>
                </button>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
