import { useEffect, useRef } from "react";
import { DamMetricsResult, DamParams, SimFocusPart } from "../data/scriptData";

interface DamCanvasProps {
  params: DamParams;
  metrics: DamMetricsResult;
  activeFocus: SimFocusPart;
  activeCaption: string;
  activeBeatNumber: number;
}

export function DamCanvas({
  params,
  metrics,
  activeFocus,
  activeCaption,
  activeBeatNumber,
}: DamCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const latestProps = useRef({ params, metrics, activeFocus });
  latestProps.current = { params, metrics, activeFocus };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;

    const render = (now: number) => {
      const { params: curParams, metrics: curMetrics, activeFocus: focus } = latestProps.current;

      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(320, Math.floor(rect.width));
      const height = Math.max(240, Math.floor(rect.height));
      if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // Background: Crisp drafting slate-chalk
      ctx.fillStyle = "#F8FAFC";
      ctx.fillRect(0, 0, width, height);

      // Engineering blueprint grid
      ctx.strokeStyle = "rgba(15, 23, 42, 0.045)";
      ctx.lineWidth = 1;
      for (let gx = 32; gx < width; gx += 32) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = 32; gy < height; gy += 32) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      // Cross-Section Layout (Left 60% of canvas)
      const sectionLeft = 24;
      const sectionRight = width * 0.6;
      const bedrockY = height - 66;
      const damH = Math.min(205, height - 135);
      const crestY = bedrockY - damH;

      // Exact scaled geometry: 221m tall, 200m base, 14m crest
      const mToPx = damH / 221;
      const baseW = 200 * mToPx;
      const crestW = Math.max(10, 14 * mToPx);

      const upstreamToeX = sectionLeft + (sectionRight - sectionLeft) * 0.36;
      const downstreamToeX = upstreamToeX + baseW;
      const crestLeftX = upstreamToeX + 8; // nearly vertical upstream face
      const crestRightX = crestLeftX + crestW;

      // 1. Lake Mead Reservoir (upstream left of dam)
      const isDiversionStage = curParams.stage === "diversion" || focus === "tunnels";
      const waterDepthPx = isDiversionStage ? 18 : curParams.lakeHeadM * mToPx;
      const waterSurfaceY = bedrockY - waterDepthPx;

      ctx.fillStyle = isDiversionStage
        ? "rgba(59, 130, 246, 0.25)"
        : focus === "lakemead"
        ? "rgba(29, 78, 216, 0.32)"
        : "rgba(37, 99, 235, 0.22)";
      ctx.beginPath();
      ctx.moveTo(sectionLeft, waterSurfaceY);
      ctx.lineTo(upstreamToeX + 8, waterSurfaceY);
      ctx.lineTo(upstreamToeX, bedrockY);
      ctx.lineTo(sectionLeft, bedrockY);
      ctx.closePath();
      ctx.fill();

      // Water surface ripple line
      ctx.strokeStyle = "#1D4ED8";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(sectionLeft, waterSurfaceY);
      ctx.lineTo(upstreamToeX + 8, waterSurfaceY);
      ctx.stroke();

      // Hydrostatic pressure arrows on upstream face
      if (!isDiversionStage) {
        const arrowCount = 4;
        for (let a = 1; a <= arrowCount; a++) {
          const ay = waterSurfaceY + (a / (arrowCount + 0.5)) * waterDepthPx;
          const arrowLen = 10 + (a / arrowCount) * 20;
          ctx.strokeStyle = "rgba(30, 64, 175, 0.55)";
          ctx.lineWidth = 1.25;
          ctx.beginPath();
          ctx.moveTo(upstreamToeX - arrowLen, ay);
          ctx.lineTo(upstreamToeX - 2, ay);
          ctx.lineTo(upstreamToeX - 6, ay - 3);
          ctx.moveTo(upstreamToeX - 2, ay);
          ctx.lineTo(upstreamToeX - 6, ay + 3);
          ctx.stroke();
        }
      }

      // 2. Downstream Tailrace & Powerhouse
      const tailraceY = bedrockY - 16;
      ctx.fillStyle = "rgba(37, 99, 235, 0.18)";
      ctx.fillRect(downstreamToeX - 6, tailraceY, sectionRight - downstreamToeX + 6, 16);

      // Penstock flow into powerhouse when completed
      if (!isDiversionStage) {
        ctx.strokeStyle = "rgba(29, 78, 216, 0.45)";
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(upstreamToeX + 2, waterSurfaceY + 28);
        ctx.lineTo(upstreamToeX + baseW * 0.45, bedrockY - 36);
        ctx.lineTo(downstreamToeX + 12, bedrockY - 12);
        ctx.stroke();

        // Spinning turbine runner at downstream powerhouse
        const phX = downstreamToeX + 16;
        const phY = bedrockY - 18;
        ctx.fillStyle = "#E2E8F0";
        ctx.strokeStyle = focus === "generators" ? "#1E40AF" : "#475569";
        ctx.lineWidth = 1.5;
        ctx.fillRect(phX - 14, phY - 14, 28, 28);
        ctx.strokeRect(phX - 14, phY - 14, 28, 28);

        const spinSpeed = curParams.activeGenerators > 0 ? now / 180 : 0;
        ctx.save();
        ctx.translate(phX, phY);
        ctx.rotate(spinSpeed);
        ctx.strokeStyle = "#1E40AF";
        ctx.lineWidth = 2;
        for (let b = 0; b < 4; b++) {
          ctx.rotate(Math.PI / 2);
          ctx.beginPath();
          ctx.moveTo(-7, 0);
          ctx.lineTo(7, 0);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 3. Dam Arch-Gravity Concrete Wedge
      const damHeightProgress =
        curParams.stage === "diversion"
          ? 0.08
          : curParams.stage === "cooling"
          ? 0.72
          : 1.0;

      const curCrestY = bedrockY - damH * damHeightProgress;
      const curSlopeX =
        crestRightX + (downstreamToeX - crestRightX) * (1 - damHeightProgress);

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(upstreamToeX, bedrockY);
      ctx.lineTo(
        upstreamToeX + (crestLeftX - upstreamToeX) * damHeightProgress,
        curCrestY
      );
      ctx.lineTo(curSlopeX, curCrestY);
      ctx.lineTo(downstreamToeX, bedrockY);
      ctx.closePath();

      // Concrete fill tinted subtly by thermal state if cooling flow is low
      const warmHue = curParams.coolingFlowPct < 30 ? "#FEF3C7" : "#E2E8F0";
      ctx.fillStyle = warmHue;
      ctx.fill();
      ctx.strokeStyle =
        focus === "height" || focus === "profile" || focus === "volume"
          ? "#1E40AF"
          : "#334155";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Clip interior for block grid + animated chilled-water pipe coils
      ctx.clip();

      // Interlocking concrete block grid (always visible when blocks/pipes/cooling focused or stage=cooling)
      const showBlocks =
        focus === "blocks" ||
        focus === "pipes" ||
        focus === "hydration" ||
        focus === "volume" ||
        curParams.stage === "cooling";
      ctx.strokeStyle = showBlocks ? "rgba(51, 65, 85, 0.35)" : "rgba(51, 65, 85, 0.14)";
      ctx.lineWidth = 1;
      for (let y = bedrockY - 16; y > curCrestY; y -= 16) {
        ctx.beginPath();
        ctx.moveTo(upstreamToeX, y);
        ctx.lineTo(downstreamToeX, y);
        ctx.stroke();
      }
      for (let x = upstreamToeX + 18; x < downstreamToeX; x += 20) {
        ctx.beginPath();
        ctx.moveTo(x, curCrestY);
        ctx.lineTo(x, bedrockY);
        ctx.stroke();
      }

      // Chilled-water cooling pipes inside concrete lifts
      if (curParams.coolingFlowPct > 0 && curParams.stage !== "diversion") {
        const pipeAlpha =
          focus === "pipes" || focus === "blocks" ? 0.95 : 0.45;
        ctx.strokeStyle = `rgba(37, 99, 235, ${pipeAlpha})`;
        ctx.lineWidth = focus === "pipes" ? 2.2 : 1.3;
        ctx.setLineDash([6, 4]);
        ctx.lineDashOffset = -(now / 1000) * (10 + curParams.coolingFlowPct * 0.45);
        for (let y = bedrockY - 24; y > curCrestY + 12; y -= 32) {
          ctx.beginPath();
          ctx.moveTo(upstreamToeX + 8, y);
          ctx.lineTo(downstreamToeX - 18, y);
          ctx.stroke();
        }
        ctx.setLineDash([]);
      }
      ctx.restore();

      // Bedrock floor
      ctx.fillStyle = "#CBD5E1";
      ctx.fillRect(sectionLeft, bedrockY, sectionRight - sectionLeft, height - bedrockY - 38);
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(sectionLeft, bedrockY);
      ctx.lineTo(sectionRight, bedrockY);
      ctx.stroke();

      // 4 × 15m Diversion Tunnels through canyon floor when diversion/tunnels active
      if (isDiversionStage) {
        for (let t = 0; t < 4; t++) {
          const tx = upstreamToeX + 26 + t * 28;
          const ty = bedrockY + 14;
          ctx.beginPath();
          ctx.arc(tx, ty, 8, 0, Math.PI * 2);
          ctx.fillStyle = "#1D4ED8";
          ctx.fill();
          ctx.strokeStyle = "#0F172A";
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
        ctx.fillStyle = "#1E3A8A";
        ctx.font = '500 10px "IBM Plex Mono", monospace';
        ctx.textAlign = "left";
        ctx.fillText("4 × 15 m Diversion Tunnels", upstreamToeX + 10, bedrockY + 32);
      }

      // Dimension Callouts (221m height, 200m base, 14m crest)
      ctx.strokeStyle = focus === "height" || focus === "profile" ? "#1E40AF" : "#94A3B8";
      ctx.fillStyle = focus === "height" || focus === "profile" ? "#1E40AF" : "#475569";
      ctx.lineWidth = 1;
      ctx.font = '500 10px "IBM Plex Mono", monospace';

      // 221 m vertical gauge
      const gaugeX = downstreamToeX + 46;
      ctx.beginPath();
      ctx.moveTo(gaugeX, crestY);
      ctx.lineTo(gaugeX, bedrockY);
      ctx.moveTo(gaugeX - 4, crestY);
      ctx.lineTo(gaugeX + 4, crestY);
      ctx.moveTo(gaugeX - 4, bedrockY);
      ctx.lineTo(gaugeX + 4, bedrockY);
      ctx.stroke();
      ctx.textAlign = "left";
      ctx.fillText("221 m", gaugeX + 6, crestY + damH * 0.5);

      // 14 m crest label
      ctx.textAlign = "center";
      ctx.fillText("14 m crest", (crestLeftX + crestRightX) / 2, crestY - 10);
      // 200 m base label
      ctx.fillText("200 m base", (upstreamToeX + downstreamToeX) / 2, bedrockY + 14);

      // Right Zone: Context-Sensitive Engineering Panel (Thermal Cooling Curve OR 17-Generator Matrix)
      const insetX = width * 0.63;
      const insetY = 52;
      const insetW = width * 0.34;
      const insetH = height - 110;

      ctx.fillStyle = "#FFFFFF";
      ctx.strokeStyle = "#E2E8F0";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(insetX, insetY, insetW, insetH, 8);
      ctx.fill();
      ctx.stroke();

      const showPowerMatrix =
        focus === "generators" || focus === "completion" || focus === "finale" || focus === "lakemead";

      if (showPowerMatrix) {
        ctx.fillStyle = "#0F172A";
        ctx.font = '600 12px "Fraunces", serif';
        ctx.textAlign = "left";
        ctx.fillText("Powerhouse · 17 Generators", insetX + 14, insetY + 24);
        ctx.fillStyle = "#64748B";
        ctx.font = '400 11px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(
          `${curParams.activeGenerators} active · ${curMetrics.powerOutputMw.toLocaleString()} MW output`,
          insetX + 14,
          insetY + 41
        );

        // Draw 17 generator rotors in clean 5x4 grid (8 left wing, 9 right wing)
        const cols = 5;
        const gridLeft = insetX + 26;
        const gridTop = insetY + 72;
        const cellW = (insetW - 52) / (cols - 1);
        const cellH = (insetH - 105) / 3;

        for (let g = 0; g < 17; g++) {
          const col = g % cols;
          const row = Math.floor(g / cols);
          const gx = gridLeft + col * cellW;
          const gy = gridTop + row * cellH;
          const isActive = g < curParams.activeGenerators;

          ctx.beginPath();
          ctx.arc(gx, gy, 11, 0, Math.PI * 2);
          ctx.fillStyle = isActive ? "#EFF6FF" : "#F1F5F9";
          ctx.fill();
          ctx.strokeStyle = isActive ? "#1E40AF" : "#CBD5E1";
          ctx.lineWidth = isActive ? 1.5 : 1;
          ctx.stroke();

          if (isActive) {
            ctx.save();
            ctx.translate(gx, gy);
            ctx.rotate(now / 260 + g * 0.4);
            ctx.strokeStyle = "#1E40AF";
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(-6, 0);
            ctx.lineTo(6, 0);
            ctx.moveTo(0, -6);
            ctx.lineTo(0, 6);
            ctx.stroke();
            ctx.restore();
          }
        }
      } else {
        // Hydration Thermal Cooling Curve (125 yr Monolith vs 900+ km Pipe-Cooled Blocks)
        ctx.fillStyle = "#0F172A";
        ctx.font = '600 12px "Fraunces", serif';
        ctx.textAlign = "left";
        ctx.fillText("Concrete Cooling Curve", insetX + 14, insetY + 24);
        ctx.fillStyle = "#64748B";
        ctx.font = '400 11px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(
          `Active cooling: ${curMetrics.coolingYears.toFixed(1)} yrs vs 125 yrs`,
          insetX + 14,
          insetY + 41
        );

        const plotL = insetX + 28;
        const plotR = insetX + insetW - 16;
        const plotT = insetY + 62;
        const plotB = insetY + insetH - 32;
        const plotW = plotR - plotL;
        const plotH = plotB - plotT;

        // Axes
        ctx.strokeStyle = "#CBD5E1";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(plotL, plotT);
        ctx.lineTo(plotL, plotB);
        ctx.lineTo(plotR, plotB);
        ctx.stroke();

        // Monolith 125-year slow cooling dashed curve
        ctx.save();
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = "#B45309";
        ctx.lineWidth = 1.75;
        ctx.beginPath();
        for (let i = 0; i <= 24; i++) {
          const t = i / 24;
          const x = plotL + t * plotW;
          // Stays hot across the entire chart
          const tempFrac = Math.exp(-t * 0.45);
          const y = plotB - tempFrac * plotH * 0.9;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();

        // Pipe-cooled active curve
        const decayRate = 0.45 + (curParams.coolingFlowPct / 100) * 6.8;
        ctx.strokeStyle = "#1E40AF";
        ctx.lineWidth = 2.25;
        ctx.beginPath();
        for (let i = 0; i <= 24; i++) {
          const t = i / 24;
          const x = plotL + t * plotW;
          const tempFrac = Math.exp(-t * decayRate);
          const y = plotB - tempFrac * plotH * 0.9;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Legend text
        ctx.font = '500 10px "IBM Plex Mono", monospace';
        ctx.fillStyle = "#B45309";
        ctx.textAlign = "right";
        ctx.fillText("One piece: 125 yrs", plotR, plotT + 12);

        ctx.fillStyle = "#1E40AF";
        ctx.fillText(
          `Blocks + pipes: ${curMetrics.coolingYears.toFixed(1)} yrs`,
          plotR,
          plotT + 26
        );

        ctx.fillStyle = "#64748B";
        ctx.textAlign = "left";
        ctx.fillText("0 yrs", plotL, plotB + 14);
        ctx.textAlign = "right";
        ctx.fillText("125 yrs", plotR, plotB + 14);
      }

      // Contextual Callout on Cross-Section
      const calloutMap: Record<SimFocusPart, { x: number; y: number; label: string }> = {
        hydration: { x: upstreamToeX + baseW * 0.4, y: crestY + damH * 0.45, label: "Uncooled monolith: 125 yrs" },
        blocks: { x: upstreamToeX + baseW * 0.4, y: crestY + damH * 0.5, label: "Interlocking concrete blocks" },
        pipes: { x: upstreamToeX + baseW * 0.4, y: crestY + damH * 0.55, label: "900+ km chilled water pipes" },
        height: { x: gaugeX - 10, y: crestY + 18, label: "221 m canyon wall" },
        profile: { x: upstreamToeX + baseW * 0.48, y: bedrockY - 26, label: "200 m base · 14 m top" },
        volume: { x: upstreamToeX + baseW * 0.42, y: crestY + damH * 0.5, label: "2.5M m³ concrete" },
        tunnels: { x: upstreamToeX + 64, y: bedrockY - 12, label: "4 × 15 m bypass tunnels" },
        lakemead: { x: sectionLeft + 74, y: waterSurfaceY - 14, label: `Lake Mead · ${metrics.lakeStretchKm} km` },
        generators: { x: downstreamToeX + 18, y: bedrockY - 46, label: "17 units · 2,080 MW" },
        completion: { x: crestLeftX + 16, y: crestY - 26, label: "Finished 1936 · 2 yrs early" },
        finale: { x: upstreamToeX + baseW * 0.4, y: crestY + damH * 0.4, label: "Hoover Dam · Black Canyon" },
      };

      const callout = calloutMap[focus];
      if (callout) {
        const cx = Math.min(insetX - 82, Math.max(88, callout.x));
        const cy = Math.max(26, Math.min(height - 54, callout.y));
        ctx.font = '500 11px "Plus Jakarta Sans", sans-serif';
        const textW = ctx.measureText(callout.label).width;
        ctx.fillStyle = "rgba(255, 255, 255, 0.94)";
        ctx.strokeStyle = "rgba(30, 64, 175, 0.4)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(cx - textW / 2 - 9, cy - 11, textW + 18, 22, 4);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#1E3A8A";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(callout.label, cx, cy);
      }

      ctx.restore();
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="relative w-full h-full bg-[#F8FAFC] select-none">
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
        aria-label="Interactive Hoover Dam cross-section, pipe cooling, and hydroelectric simulation"
      />

      {/* Top-right compact tabular telemetry */}
      <div className="hidden sm:flex absolute top-3 right-3 bg-white/92 backdrop-blur-xs border border-slate-200 rounded-md px-3 py-2 items-center gap-3.5 text-xs font-mono tabular-nums text-slate-700">
        <div>
          <span className="text-slate-400 mr-1.5">Cool</span>
          <span className="font-medium text-slate-900">{metrics.coolingYears.toFixed(1)} yr</span>
        </div>
        <span className="text-slate-300" aria-hidden="true">|</span>
        <div>
          <span className="text-slate-400 mr-1.5">Head</span>
          <span className="font-medium text-slate-900">{params.lakeHeadM} m</span>
        </div>
        <span className="text-slate-300" aria-hidden="true">|</span>
        <div>
          <span className="text-slate-400 mr-1.5">Power</span>
          <span className="font-medium text-slate-900">{metrics.powerOutputMw.toLocaleString()} MW</span>
        </div>
      </div>

      {/* Bottom synchronized subtitle strip */}
      <div className="absolute inset-x-0 bottom-0 px-4 py-2.5 bg-white/92 backdrop-blur-xs border-t border-slate-200 flex items-center justify-between gap-4">
        <p className="text-sm text-slate-900 font-medium truncate">
          <span className="font-mono text-xs text-blue-800 mr-2 tabular-nums">
            {String(activeBeatNumber).padStart(2, "0")}
          </span>
          {activeCaption}
        </p>
      </div>
    </div>
  );
}
