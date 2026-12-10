import { useEffect, useRef } from "react";
import {
  formatSolarHour,
  SolarGeometryResult,
  SimFocusPart,
  StonehengeParams,
} from "../data/scriptData";

interface StonehengeCanvasProps {
  params: StonehengeParams;
  solar: SolarGeometryResult;
  activeFocus: SimFocusPart;
  activeCaption: string;
  activeBeatNumber: number;
}

export function StonehengeCanvas({
  params,
  solar,
  activeFocus,
  activeCaption,
  activeBeatNumber,
}: StonehengeCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const latestProps = useRef({ params, solar, activeFocus });
  latestProps.current = { params, solar, activeFocus };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;

    const render = (now: number) => {
      const { params: curParams, solar: curSolar, activeFocus: focus } = latestProps.current;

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

      // Subtle survey grid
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

      // Left Zone: Architectural Plan (Top-Down Salisbury Plain Monument)
      const planCX = width * 0.34;
      const planCY = height * 0.51;
      const outerBankR = Math.min(width * 0.24, (height - 96) * 0.44);
      const sarsenRingR = outerBankR * 0.62; // 33m ring relative to ~53m bank radius

      // Compass N/E/S/W ticks around earthwork bank
      ctx.font = '500 10px "IBM Plex Mono", monospace';
      ctx.fillStyle = "#64748B";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("N", planCX, planCY - outerBankR - 14);
      ctx.fillText("S", planCX, planCY + outerBankR + 14);
      ctx.fillText("E", planCX + outerBankR + 14, planCY);
      ctx.fillText("W", planCX - outerBankR - 14, planCY);

      // Helper: azimuth degrees (0 = North/up, 90 = East/right) to canvas angle
      const azToRad = (deg: number) => ((deg - 90) * Math.PI) / 180;

      // 1. Neolithic Earthwork Bank & Ditch (3000 BCE+)
      ctx.beginPath();
      ctx.arc(planCX, planCY, outerBankR, 0, Math.PI * 2);
      ctx.fillStyle = "#F1F5F9";
      ctx.fill();
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = focus === "timeline" ? "#1E40AF" : "#94A3B8";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.setLineDash([]);

      // Aubrey Holes ring (56 chalk pits from 3000 BCE)
      const aubreyR = outerBankR * 0.88;
      ctx.fillStyle = "#CBD5E1";
      for (let i = 0; i < 28; i++) {
        const a = (i / 28) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(planCX + Math.cos(a) * aubreyR, planCY + Math.sin(a) * aubreyR, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // NE Avenue Corridor leading toward Heel Stone (~50.6° azimuth)
      const axisAngle = azToRad(50.6);
      ctx.save();
      ctx.translate(planCX, planCY);
      ctx.rotate(axisAngle);
      ctx.strokeStyle = "rgba(148, 163, 184, 0.45)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(sarsenRingR, -16);
      ctx.lineTo(outerBankR * 1.24, -16);
      ctx.moveTo(sarsenRingR, 16);
      ctx.lineTo(outerBankR * 1.24, 16);
      ctx.stroke();
      ctx.restore();

      // Heel Stone positioned at NE Avenue entrance
      const heelDist = outerBankR * 1.13;
      const heelX = planCX + Math.cos(axisAngle) * heelDist;
      const heelY = planCY + Math.sin(axisAngle) * heelDist;

      // Solstice guide axes (subtle dashed rays)
      const riseRayA = azToRad(curSolar.sunriseAzimuthDeg);
      const setRayA = azToRad(curSolar.sunsetAzimuthDeg);

      // Sunrise axis ray
      ctx.save();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle =
        focus === "summer" ? "rgba(217, 119, 6, 0.9)" : "rgba(217, 119, 6, 0.38)";
      ctx.lineWidth = focus === "summer" ? 2.2 : 1.25;
      ctx.beginPath();
      ctx.moveTo(planCX, planCY);
      ctx.lineTo(
        planCX + Math.cos(riseRayA) * (outerBankR * 1.26),
        planCY + Math.sin(riseRayA) * (outerBankR * 1.26)
      );
      ctx.stroke();

      // Sunset axis ray
      ctx.strokeStyle =
        focus === "winter" ? "rgba(30, 64, 175, 0.9)" : "rgba(30, 64, 175, 0.32)";
      ctx.lineWidth = focus === "winter" ? 2.2 : 1.25;
      ctx.beginPath();
      ctx.moveTo(planCX, planCY);
      ctx.lineTo(
        planCX + Math.cos(setRayA) * (outerBankR * 1.22),
        planCY + Math.sin(setRayA) * (outerBankR * 1.22)
      );
      ctx.stroke();
      ctx.restore();

      // Active Solar Beam (based on solarHour & currentAzimuthDeg)
      const curSunA = azToRad(curSolar.currentAzimuthDeg);
      const isDayOrHorizon = curSolar.currentElevationDeg > -4;
      if (isDayOrHorizon) {
        const beamGrad = ctx.createLinearGradient(
          planCX + Math.cos(curSunA) * (outerBankR * 1.28),
          planCY + Math.sin(curSunA) * (outerBankR * 1.28),
          planCX - Math.cos(curSunA) * (sarsenRingR * 0.9),
          planCY - Math.sin(curSunA) * (sarsenRingR * 0.9)
        );
        beamGrad.addColorStop(0, "rgba(245, 158, 11, 0.55)");
        beamGrad.addColorStop(0.65, "rgba(245, 158, 11, 0.18)");
        beamGrad.addColorStop(1, "rgba(245, 158, 11, 0.0)");

        ctx.save();
        ctx.strokeStyle = beamGrad;
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(
          planCX + Math.cos(curSunA) * (outerBankR * 1.28),
          planCY + Math.sin(curSunA) * (outerBankR * 1.28)
        );
        ctx.lineTo(
          planCX - Math.cos(curSunA) * (sarsenRingR * 0.85),
          planCY - Math.sin(curSunA) * (sarsenRingR * 0.85)
        );
        ctx.stroke();

        // Sun marker on perimeter
        const sunMarkerR = outerBankR * 1.18;
        const sunMX = planCX + Math.cos(curSunA) * sunMarkerR;
        const sunMY = planCY + Math.sin(curSunA) * sunMarkerR;
        ctx.fillStyle = "#F59E0B";
        ctx.beginPath();
        ctx.arc(sunMX, sunMY, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#78350F";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }

      // 2. Stones built from 2500 BCE onward
      const hasSarsens = curParams.phase === "2500bce" || curParams.phase === "1500bce";
      const hasLintels = curParams.phase === "1500bce" || curParams.phase === "2500bce";

      // 33m Outer Sarsen Circle (30 uprights)
      if (hasSarsens) {
        // 33 m dimension circle indicator when ring33 is focused
        if (focus === "ring33" || focus === "circle") {
          ctx.beginPath();
          ctx.arc(planCX, planCY, sarsenRingR + 10, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(30, 64, 175, 0.35)";
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        // Lintel ring arcs
        if (hasLintels) {
          ctx.beginPath();
          ctx.arc(planCX, planCY, sarsenRingR, 0, Math.PI * 2);
          ctx.strokeStyle = focus === "joints" ? "#1D4ED8" : "rgba(100, 116, 139, 0.45)";
          ctx.lineWidth = 6;
          ctx.stroke();
        }

        // 30 Sarsen uprights
        for (let s = 0; s < 30; s++) {
          const sa = (s / 30) * Math.PI * 2;
          const sx = planCX + Math.cos(sa) * sarsenRingR;
          const sy = planCY + Math.sin(sa) * sarsenRingR;

          ctx.save();
          ctx.translate(sx, sy);
          ctx.rotate(sa + Math.PI / 2);

          // Cast subtle directional shadow away from sun
          if (isDayOrHorizon) {
            const shadowLen = Math.max(3, Math.min(12, (35 - curSolar.currentElevationDeg) * 0.25));
            ctx.fillStyle = "rgba(15, 23, 42, 0.14)";
            ctx.save();
            ctx.rotate(-(sa + Math.PI / 2) + curSunA + Math.PI);
            ctx.fillRect(-3, 0, shadowLen, 5);
            ctx.restore();
          }

          ctx.fillStyle =
            focus === "weight" || focus === "ring33" ? "#1E3A8A" : "#334155";
          ctx.fillRect(-4.2, -2.8, 8.4, 5.6);
          ctx.restore();
        }

        // Inner Bluestone circle + horseshoe (Wales, 240 km)
        const blueR = sarsenRingR * 0.74;
        const isBlueFocus = focus === "bluestones" || focus === "tools";
        for (let b = 0; b < 24; b++) {
          const ba = (b / 24) * Math.PI * 2;
          ctx.fillStyle = isBlueFocus ? "#2563EB" : "#64748B";
          ctx.beginPath();
          ctx.arc(planCX + Math.cos(ba) * blueR, planCY + Math.sin(ba) * blueR, 2.3, 0, Math.PI * 2);
          ctx.fill();
        }

        // 5 Inner Sarsen Trilithons in horseshoe open toward NE (axisAngle)
        const trilithonR = sarsenRingR * 0.46;
        const trilithonAngles = [
          axisAngle + Math.PI, // Tallest 7m Great Trilithon (SW, facing NE)
          axisAngle + Math.PI * 0.68,
          axisAngle - Math.PI * 0.68,
          axisAngle + Math.PI * 0.38,
          axisAngle - Math.PI * 0.38,
        ];

        trilithonAngles.forEach((ta, tIdx) => {
          const isTallest = tIdx === 0;
          const tx = planCX + Math.cos(ta) * trilithonR;
          const ty = planCY + Math.sin(ta) * trilithonR;

          ctx.save();
          ctx.translate(tx, ty);
          ctx.rotate(ta + Math.PI / 2);

          const highlightTri =
            (isTallest && (focus === "trilithon" || focus === "winter")) ||
            focus === "weight";

          ctx.fillStyle = highlightTri ? "#1E40AF" : "#1E293B";
          // Pair of upright monoliths with gap between for winter sunset sightline
          ctx.fillRect(-8.5, -3.5, 6.8, 7);
          ctx.fillRect(1.7, -3.5, 6.8, 7);

          // Lintel spanning across uprights
          ctx.strokeStyle = focus === "joints" ? "#B45309" : "#94A3B8";
          ctx.lineWidth = 1.5;
          ctx.strokeRect(-9, -4, 18, 8);
          ctx.restore();
        });
      }

      // Draw Heel Stone (present in all phases from 3000 BCE)
      ctx.save();
      ctx.translate(heelX, heelY);
      ctx.rotate(axisAngle);
      ctx.fillStyle = focus === "summer" ? "#B45309" : "#334155";
      ctx.beginPath();
      ctx.roundRect(-5, -6, 10, 12, 2);
      ctx.fill();
      ctx.restore();

      // Heel Stone label
      ctx.fillStyle = focus === "summer" ? "#B45309" : "#475569";
      ctx.font = '500 10px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = "left";
      ctx.fillText("Heel Stone", heelX + 10, heelY - 4);

      // Right Zone: Context-Sensitive Elevation Sightline OR Mortise-and-Tenon Cutaway
      const insetX = width * 0.61;
      const insetY = 54;
      const insetW = width * 0.35;
      const insetH = height - 116;

      ctx.fillStyle = "#FFFFFF";
      ctx.strokeStyle = "#E2E8F0";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(insetX, insetY, insetW, insetH, 8);
      ctx.fill();
      ctx.stroke();

      if (focus === "joints") {
        // Architectural Cutaway: Mortise-and-Tenon Lintel Joint
        ctx.fillStyle = "#0F172A";
        ctx.font = '600 12px "Fraunces", serif';
        ctx.textAlign = "left";
        ctx.fillText("Mortise & Tenon Stone Joint", insetX + 16, insetY + 24);
        ctx.fillStyle = "#64748B";
        ctx.font = '400 11px "Plus Jakarta Sans", sans-serif';
        ctx.fillText("Woodworking joinery carved into sarsen stone", insetX + 16, insetY + 41);

        const baseTop = insetY + insetH * 0.62;
        const pillarW = insetW * 0.24;
        const pillar1X = insetX + insetW * 0.2;
        const pillar2X = insetX + insetW * 0.56;

        // Uprights
        ctx.fillStyle = "#CBD5E1";
        ctx.strokeStyle = "#334155";
        ctx.lineWidth = 1.5;
        ctx.fillRect(pillar1X, baseTop, pillarW, insetH * 0.28);
        ctx.strokeRect(pillar1X, baseTop, pillarW, insetH * 0.28);
        ctx.fillRect(pillar2X, baseTop, pillarW, insetH * 0.28);
        ctx.strokeRect(pillar2X, baseTop, pillarW, insetH * 0.28);

        // Tenon pegs protruding upward from uprights
        ctx.fillStyle = "#1E40AF";
        ctx.beginPath();
        ctx.roundRect(pillar1X + pillarW * 0.35, baseTop - 16, pillarW * 0.3, 16, 3);
        ctx.roundRect(pillar2X + pillarW * 0.35, baseTop - 16, pillarW * 0.3, 16, 3);
        ctx.fill();

        // Floating / hovering lintel above showing matching mortise sockets
        const hoverOffset = Math.sin(now / 700) * 4;
        const lintelY = baseTop - 52 + hoverOffset;
        const lintelW = insetW * 0.72;
        const lintelX = insetX + insetW * 0.14;
        ctx.fillStyle = "rgba(226, 232, 240, 0.92)";
        ctx.strokeStyle = "#1E40AF";
        ctx.lineWidth = 1.5;
        ctx.fillRect(lintelX, lintelY, lintelW, 26);
        ctx.strokeRect(lintelX, lintelY, lintelW, 26);

        // Mortise socket cavities inside lintel
        ctx.fillStyle = "#F8FAFC";
        ctx.fillRect(pillar1X + pillarW * 0.32, lintelY + 14, pillarW * 0.36, 12);
        ctx.fillRect(pillar2X + pillarW * 0.32, lintelY + 14, pillarW * 0.36, 12);

        ctx.fillStyle = "#1E3A8A";
        ctx.font = '500 10px "IBM Plex Mono", monospace';
        ctx.textAlign = "center";
        ctx.fillText("Lintel mortise", insetX + insetW * 0.5, lintelY - 10);
        ctx.fillText("Carved tenon peg", insetX + insetW * 0.5, baseTop + 20);
      } else {
        // Horizon Elevation View: Summer Sunrise (Heel Stone) OR Winter Sunset (7m Trilithon)
        const isWinterView = focus === "winter" || curParams.dayOfYear > 265 || curParams.dayOfYear < 80;
        ctx.fillStyle = "#0F172A";
        ctx.font = '600 12px "Fraunces", serif';
        ctx.textAlign = "left";
        ctx.fillText(
          isWinterView ? "SW Horizon · 7 m Trilithon" : "NE Horizon · Heel Stone",
          insetX + 16,
          insetY + 24
        );
        ctx.fillStyle = "#64748B";
        ctx.font = '400 11px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(curSolar.alignmentNote, insetX + 16, insetY + 41);

        const horizonY = insetY + insetH * 0.76;
        const viewLeft = insetX + 14;
        const viewW = insetW - 28;
        const viewTop = insetY + 54;
        const viewH = horizonY - viewTop;

        // Sky gradient based on solar elevation
        const skyGrad = ctx.createLinearGradient(0, viewTop, 0, horizonY);
        if (curSolar.currentElevationDeg < 0) {
          skyGrad.addColorStop(0, "#0F172A");
          skyGrad.addColorStop(1, "#334155");
        } else if (curSolar.currentElevationDeg < 14) {
          skyGrad.addColorStop(0, "#1E3A8A");
          skyGrad.addColorStop(0.65, "#93C5FD");
          skyGrad.addColorStop(1, "#FDE68A");
        } else {
          skyGrad.addColorStop(0, "#1D4ED8");
          skyGrad.addColorStop(1, "#DBEAFE");
        }

        ctx.save();
        ctx.beginPath();
        ctx.roundRect(viewLeft, viewTop, viewW, viewH + 22, 6);
        ctx.clip();

        ctx.fillStyle = skyGrad;
        ctx.fillRect(viewLeft, viewTop, viewW, viewH);

        // Sun disc position relative to target azimuth
        const targetAz = isWinterView ? 230.6 : 50.6;
        const azDiff = ((curSolar.currentAzimuthDeg - targetAz + 540) % 360) - 180;
        const sunScreenX = viewLeft + viewW * 0.5 + (azDiff / 45) * (viewW * 0.45);
        const clampedElev = Math.max(-6, Math.min(38, curSolar.currentElevationDeg));
        const sunScreenY = horizonY - (clampedElev / 40) * (viewH * 0.85);

        // Glow + Sun disc
        const sunGlow = ctx.createRadialGradient(
          sunScreenX,
          sunScreenY,
          2,
          sunScreenX,
          sunScreenY,
          28
        );
        sunGlow.addColorStop(0, "rgba(254, 240, 138, 0.95)");
        sunGlow.addColorStop(0.45, "rgba(245, 158, 11, 0.45)");
        sunGlow.addColorStop(1, "rgba(245, 158, 11, 0)");
        ctx.fillStyle = sunGlow;
        ctx.beginPath();
        ctx.arc(sunScreenX, sunScreenY, 28, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#FBBF24";
        ctx.beginPath();
        ctx.arc(sunScreenX, sunScreenY, 9, 0, Math.PI * 2);
        ctx.fill();

        // Chalk grassland horizon
        ctx.fillStyle = "#334155";
        ctx.fillRect(viewLeft, horizonY, viewW, 24);

        // Silhouetted Stones in Foreground
        const midX = viewLeft + viewW * 0.5;
        if (isWinterView) {
          // 7m Tallest Central Trilithon framing the gap
          ctx.fillStyle = "#0F172A";
          const stoneW = 20;
          const stoneH = viewH * 0.62;
          const gap = 18;
          ctx.fillRect(midX - gap / 2 - stoneW, horizonY - stoneH, stoneW, stoneH);
          ctx.fillRect(midX + gap / 2, horizonY - stoneH, stoneW, stoneH);
          // Lintel
          ctx.fillRect(midX - gap / 2 - stoneW - 4, horizonY - stoneH - 14, stoneW * 2 + gap + 8, 14);
        } else {
          // Distant Heel Stone silhouette + framing sarsens
          ctx.fillStyle = "#1E293B";
          ctx.beginPath();
          ctx.moveTo(midX - 11, horizonY);
          ctx.lineTo(midX - 8, horizonY - viewH * 0.34);
          ctx.lineTo(midX + 6, horizonY - viewH * 0.36);
          ctx.lineTo(midX + 11, horizonY);
          ctx.closePath();
          ctx.fill();

          // Framing outer sarsens at edges
          ctx.fillStyle = "#0F172A";
          ctx.fillRect(midX - 66, horizonY - viewH * 0.5, 18, viewH * 0.5);
          ctx.fillRect(midX + 48, horizonY - viewH * 0.5, 18, viewH * 0.5);
        }

        ctx.restore();

        // Elevation caption
        ctx.fillStyle = "#475569";
        ctx.font = '500 10px "IBM Plex Mono", monospace';
        ctx.textAlign = "left";
        ctx.fillText(
          `Sun ${formatSolarHour(curParams.solarHour)} · Az ${curSolar.currentAzimuthDeg.toFixed(0)}°`,
          viewLeft,
          insetY + insetH - 12
        );
      }

      // Contextual Callout on Plan
      const calloutMap: Record<SimFocusPart, { x: number; y: number; label: string }> = {
        circle: { x: planCX, y: planCY - outerBankR + 18, label: "5,000-year-old monument" },
        weight: { x: planCX - sarsenRingR, y: planCY, label: "25-ton sarsen monoliths" },
        ring33: { x: planCX, y: planCY + sarsenRingR + 22, label: "30 stones · 33 m ring" },
        joints: { x: planCX, y: planCY - sarsenRingR - 14, label: "Mortise-and-tenon lintels" },
        bluestones: { x: planCX - sarsenRingR * 0.65, y: planCY + 24, label: "Bluestones · 240 km from Wales" },
        tools: { x: planCX, y: planCY + sarsenRingR * 0.72, label: "Ropes, sledges & muscle" },
        trilithon: { x: planCX - sarsenRingR * 0.4, y: planCY + 28, label: "Tallest trilithon · 7 m" },
        summer: { x: heelX - 24, y: heelY - 22, label: "Summer solstice · Heel Stone" },
        winter: { x: planCX - sarsenRingR * 0.45, y: planCY + 32, label: "Winter sunset · Tallest stones" },
        timeline: { x: planCX, y: planCY - outerBankR + 18, label: "Built across 1,500 years" },
        finale: { x: heelX - 24, y: heelY - 22, label: "5,000 years · Tracks the sun" },
      };

      const callout = calloutMap[focus];
      if (callout) {
        const cx = Math.min(insetX - 85, Math.max(88, callout.x));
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
        aria-label="Interactive Stonehenge solstice solar alignment simulation"
      />

      {/* Top-right compact tabular telemetry */}
      <div className="hidden sm:flex absolute top-3 right-3 bg-white/92 backdrop-blur-xs border border-slate-200 rounded-md px-3 py-2 items-center gap-3.5 text-xs font-mono tabular-nums text-slate-700">
        <div>
          <span className="text-slate-400 mr-1.5">Date</span>
          <span className="font-medium text-slate-900">{solar.calendarDateLabel}</span>
        </div>
        <span className="text-slate-300" aria-hidden="true">|</span>
        <div>
          <span className="text-slate-400 mr-1.5">Azimuth</span>
          <span className="font-medium text-slate-900">{solar.currentAzimuthDeg.toFixed(1)}°</span>
        </div>
        <span className="text-slate-300" aria-hidden="true">|</span>
        <div>
          <span className="text-slate-400 mr-1.5">Elev</span>
          <span className="font-medium text-slate-900">{solar.currentElevationDeg.toFixed(1)}°</span>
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
