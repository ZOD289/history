import { useEffect, useRef } from "react";
import { OrlojParams, OrlojTelemetry, SimFocusPart } from "../data/scriptData";

interface OrlojCanvasProps {
  params: OrlojParams;
  telemetry: OrlojTelemetry;
  apostleTrigger: number;
  resetTrigger: number;
  activeFocus: SimFocusPart;
  activeCaption: string;
  activeBeatNumber: number;
  onTickTime?: (deltaHours: number) => void;
}

const ROMAN_HOURS = [
  "XII",
  "I",
  "II",
  "III",
  "IV",
  "V",
  "VI",
  "VII",
  "VIII",
  "IX",
  "X",
  "XI",
];

const ZODIAC_GLYPHS = ["♑", "♒", "♓", "♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐"];
const MONTH_ABBR = [
  "JAN",
  "FEB",
  "MAR",
  "APR",
  "MAY",
  "JUN",
  "JUL",
  "AUG",
  "SEP",
  "OCT",
  "NOV",
  "DEC",
];

const APOSTLE_NAMES = [
  "Peter",
  "Andrew",
  "James",
  "John",
  "Philip",
  "Bartholomew",
  "Thomas",
  "Matthew",
  "James II",
  "Thaddeus",
  "Simon",
  "Paul",
];

function drawGear(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  teeth: number,
  angle: number,
  strokeColor: string,
  fillColor: string
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);

  const innerR = radius * 0.84;
  const outerR = radius;
  ctx.beginPath();
  for (let i = 0; i < teeth; i++) {
    const a0 = (i / teeth) * Math.PI * 2;
    const a1 = ((i + 0.25) / teeth) * Math.PI * 2;
    const a2 = ((i + 0.5) / teeth) * Math.PI * 2;
    const a3 = ((i + 0.75) / teeth) * Math.PI * 2;
    if (i === 0) ctx.moveTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
    else ctx.lineTo(Math.cos(a0) * innerR, Math.sin(a0) * innerR);
    ctx.lineTo(Math.cos(a1) * outerR, Math.sin(a1) * outerR);
    ctx.lineTo(Math.cos(a2) * outerR, Math.sin(a2) * outerR);
    ctx.lineTo(Math.cos(a3) * innerR, Math.sin(a3) * innerR);
  }
  ctx.closePath();
  ctx.fillStyle = fillColor;
  ctx.fill();
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1.25;
  ctx.stroke();

  // Inner cutout spokes
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.62, 0, Math.PI * 2);
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = 1;
  ctx.stroke();

  for (let s = 0; s < 5; s++) {
    const sa = (s / 5) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(sa) * radius * 0.62, Math.sin(sa) * radius * 0.62);
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.14, 0, Math.PI * 2);
  ctx.fillStyle = "#0F172A";
  ctx.fill();
  ctx.restore();
}

export function OrlojCanvas({
  params,
  telemetry,
  apostleTrigger,
  resetTrigger,
  activeFocus,
  activeCaption,
  activeBeatNumber,
  onTickTime,
}: OrlojCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animRef = useRef({
    apostleTimer: 0, // > 0 means windows open & parade running (0..7s)
    gearRotation: 0,
    lastTimestamp: 0,
  });

  const latestProps = useRef({ params, telemetry, activeFocus, onTickTime });
  latestProps.current = { params, telemetry, activeFocus, onTickTime };

  useEffect(() => {
    if (apostleTrigger > 0) {
      animRef.current.apostleTimer = 7.2;
    }
  }, [apostleTrigger]);

  useEffect(() => {
    if (resetTrigger > 0) {
      animRef.current.apostleTimer = 0;
    }
  }, [resetTrigger]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;

    const render = (now: number) => {
      const state = animRef.current;
      const dt = state.lastTimestamp ? Math.min(0.05, (now - state.lastTimestamp) / 1000) : 0.016;
      state.lastTimestamp = now;

      const { params: curParams, telemetry: curTel, activeFocus: focus, onTickTime: tickCb } =
        latestProps.current;

      if (curParams.speedMultiplier > 0) {
        const deltaHours = (dt * curParams.speedMultiplier) / 3600;
        tickCb?.(deltaHours);
        state.gearRotation += dt * (0.25 + Math.log10(Math.max(1, curParams.speedMultiplier)) * 0.35);
      }

      if (state.apostleTimer > 0) {
        state.apostleTimer = Math.max(0, state.apostleTimer - dt);
      }

      // High-DPI sizing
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

      // Subtle architectural grid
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

      // Layout geometry: Left/Center = Astrolabe & Apostle Windows; Right = 1490 Calendar & Gear Train
      const dialCenterX = width * 0.35;
      const dialRadius = Math.min(width * 0.23, (height - 135) * 0.42);
      const dialCenterY = height * 0.56;

      // 1. Twin Apostle Windows directly above main dial
      const winW = dialRadius * 0.44;
      const winH = dialRadius * 0.36;
      const winGap = dialRadius * 0.14;
      const winY = dialCenterY - dialRadius - winH - 18;
      const leftWinX = dialCenterX - winGap / 2 - winW;
      const rightWinX = dialCenterX + winGap / 2;

      const windowsOpen = state.apostleTimer > 0 || focus === "apostles";
      const paradeProgress =
        state.apostleTimer > 0
          ? 1 - state.apostleTimer / 7.2
          : focus === "apostles"
          ? ((now / 1000) % 5) / 5
          : 0;

      // Stone pediment frame around windows
      ctx.fillStyle = "#E2E8F0";
      ctx.strokeStyle = focus === "apostles" ? "#1E40AF" : "#64748B";
      ctx.lineWidth = focus === "apostles" ? 2 : 1.25;
      ctx.beginPath();
      ctx.roundRect(
        leftWinX - 10,
        winY - 10,
        winW * 2 + winGap + 20,
        winH + 18,
        6
      );
      ctx.fill();
      ctx.stroke();

      [leftWinX, rightWinX].forEach((wx, wIdx) => {
        ctx.fillStyle = windowsOpen ? "#0F172A" : "#334155";
        ctx.fillRect(wx, winY, winW, winH);
        ctx.strokeStyle = "#475569";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(wx, winY, winW, winH);

        if (windowsOpen) {
          // Animated apostle figure passing window
          const apostleIdx = Math.floor(paradeProgress * 6) * 2 + wIdx;
          const subProgress = (paradeProgress * 6) % 1;
          const figX = wx + winW * (0.2 + subProgress * 0.6);
          const figY = winY + winH * 0.62;

          // Golden halo
          ctx.fillStyle = "#F59E0B";
          ctx.beginPath();
          ctx.arc(figX, figY - 14, 6.5, 0, Math.PI * 2);
          ctx.fill();

          // Apostle robe & head
          ctx.fillStyle = wIdx === 0 ? "#60A5FA" : "#FBBF24";
          ctx.beginPath();
          ctx.moveTo(figX - 8, winY + winH - 2);
          ctx.lineTo(figX - 5, figY - 6);
          ctx.lineTo(figX + 5, figY - 6);
          ctx.lineTo(figX + 8, winY + winH - 2);
          ctx.closePath();
          ctx.fill();

          ctx.fillStyle = "#FDE68A";
          ctx.beginPath();
          ctx.arc(figX, figY - 13, 4.2, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#E2E8F0";
          ctx.font = '500 8px "IBM Plex Mono", monospace';
          ctx.textAlign = "center";
          ctx.fillText(APOSTLE_NAMES[apostleIdx % 12], wx + winW / 2, winY + winH - 4);
        } else {
          // Closed shutter seam
          ctx.strokeStyle = "#1E293B";
          ctx.beginPath();
          ctx.moveTo(wx + winW / 2, winY);
          ctx.lineTo(wx + winW / 2, winY + winH);
          ctx.stroke();
        }
      });

      // 2. Main Astronomical Dial (Astrolabe)
      // Outer dark 24-hour Gothic Old Czech ring
      ctx.beginPath();
      ctx.arc(dialCenterX, dialCenterY, dialRadius, 0, Math.PI * 2);
      ctx.fillStyle = "#0F172A";
      ctx.fill();
      ctx.strokeStyle = focus === "dial" || focus === "origin" ? "#1D4ED8" : "#B45309";
      ctx.lineWidth = focus === "dial" ? 3 : 2;
      ctx.stroke();

      // Inner Roman 2x12 ring
      const romanOuterR = dialRadius * 0.87;
      const skyR = dialRadius * 0.74;
      ctx.beginPath();
      ctx.arc(dialCenterX, dialCenterY, romanOuterR, 0, Math.PI * 2);
      ctx.fillStyle = "#1E293B";
      ctx.fill();
      ctx.strokeStyle = "#D97706";
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Draw 24-hour numerals & Roman numerals
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const oldCzechOffset = ((curParams.dayOfYear / 365) * Math.PI * 2) * 0.08;
      for (let h = 0; h < 24; h++) {
        // 12 noon is at top (-PI/2)
        const angle = ((h - 12) / 24) * Math.PI * 2 - Math.PI / 2;
        const rText = dialRadius * 0.935;
        ctx.fillStyle = "#FCD34D";
        ctx.font = `500 ${Math.max(8, dialRadius * 0.075)}px "IBM Plex Mono", monospace`;
        ctx.fillText(
          String(((h + 18) % 24) + 1),
          dialCenterX + Math.cos(angle + oldCzechOffset) * rText,
          dialCenterY + Math.sin(angle + oldCzechOffset) * rText
        );

        const romanText = ROMAN_HOURS[h % 12];
        const rRom = dialRadius * 0.805;
        ctx.fillStyle = "#E2E8F0";
        ctx.font = `600 ${Math.max(7.5, dialRadius * 0.07)}px "Fraunces", serif`;
        ctx.fillText(
          romanText,
          dialCenterX + Math.cos(angle) * rRom,
          dialCenterY + Math.sin(angle) * rRom
        );
      }

      // Sky & Horizon disk
      ctx.save();
      ctx.beginPath();
      ctx.arc(dialCenterX, dialCenterY, skyR, 0, Math.PI * 2);
      ctx.clip();

      // Day sky (upper half)
      ctx.fillStyle = "#1D4ED8";
      ctx.fillRect(dialCenterX - skyR, dialCenterY - skyR, skyR * 2, skyR * 2);

      // Dusk/Dawn twilight bands
      ctx.fillStyle = "#B45309";
      ctx.fillRect(dialCenterX - skyR, dialCenterY + skyR * 0.14, skyR * 2, skyR * 0.34);

      // Midnight darkness circle (offset downward)
      ctx.fillStyle = "#0B1120";
      ctx.beginPath();
      ctx.arc(dialCenterX, dialCenterY + skyR * 0.56, skyR * 0.68, 0, Math.PI * 2);
      ctx.fill();

      // Golden concentric tropics (Cancer, Equator, Capricorn)
      ctx.strokeStyle = "rgba(251, 191, 36, 0.45)";
      ctx.lineWidth = 1;
      [0.34, 0.54, 0.72].forEach((frac) => {
        ctx.beginPath();
        ctx.arc(dialCenterX, dialCenterY, skyR * frac, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.restore();

      // Geocentric Earth center medallion
      ctx.beginPath();
      ctx.arc(dialCenterX, dialCenterY, skyR * 0.16, 0, Math.PI * 2);
      ctx.fillStyle = "#0EA5E9";
      ctx.fill();
      ctx.strokeStyle = "#F59E0B";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // 3. Eccentric Rotating Zodiac Ring
      const solarAngle = ((curParams.solarHour - 12) / 24) * Math.PI * 2 - Math.PI / 2;
      const zodiacSiderealAngle =
        solarAngle + ((curParams.dayOfYear / 365) * Math.PI * 2);
      const zodiacRingR = skyR * 0.62;
      const zodiacOffsetDist = skyR * 0.22;
      const zodiacCenterX = dialCenterX + Math.cos(zodiacSiderealAngle) * zodiacOffsetDist;
      const zodiacCenterY = dialCenterY + Math.sin(zodiacSiderealAngle) * zodiacOffsetDist;

      ctx.save();
      ctx.beginPath();
      ctx.arc(zodiacCenterX, zodiacCenterY, zodiacRingR, 0, Math.PI * 2);
      ctx.strokeStyle = focus === "dial" || focus === "sun" ? "#FBBF24" : "#D97706";
      ctx.lineWidth = Math.max(8, dialRadius * 0.1);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(zodiacCenterX, zodiacCenterY, zodiacRingR, 0, Math.PI * 2);
      ctx.strokeStyle = "#0F172A";
      ctx.lineWidth = Math.max(5, dialRadius * 0.075);
      ctx.stroke();

      // Zodiac glyphs around eccentric ring
      ctx.fillStyle = "#FCD34D";
      ctx.font = `600 ${Math.max(8, dialRadius * 0.08)}px sans-serif`;
      for (let z = 0; z < 12; z++) {
        const za = zodiacSiderealAngle + (z / 12) * Math.PI * 2;
        ctx.fillText(
          ZODIAC_GLYPHS[z],
          zodiacCenterX + Math.cos(za) * zodiacRingR,
          zodiacCenterY + Math.sin(za) * zodiacRingR
        );
      }
      ctx.restore();

      // 4. Golden Sun Hand & Sun Disc
      const sunRadiusOnRing = skyR * 0.56;
      const sunX = dialCenterX + Math.cos(solarAngle) * sunRadiusOnRing;
      const sunY = dialCenterY + Math.sin(solarAngle) * sunRadiusOnRing;

      ctx.save();
      ctx.strokeStyle = focus === "sun" ? "#FDE047" : "#F59E0B";
      ctx.lineWidth = focus === "sun" ? 3.5 : 2.5;
      ctx.beginPath();
      ctx.moveTo(dialCenterX, dialCenterY);
      ctx.lineTo(
        dialCenterX + Math.cos(solarAngle) * (dialRadius * 0.84),
        dialCenterY + Math.sin(solarAngle) * (dialRadius * 0.84)
      );
      ctx.stroke();

      // Sun disc
      ctx.fillStyle = "#FBBF24";
      ctx.beginPath();
      ctx.arc(sunX, sunY, Math.max(6, dialRadius * 0.065), 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#78350F";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();

      // 5. Lunar Phase Sphere
      const synodic = 29.53;
      const lunarPhaseFrac = (((curParams.lunarDay % synodic) + synodic) % synodic) / synodic;
      const moonAngle = solarAngle - lunarPhaseFrac * Math.PI * 2;
      const moonDist = skyR * 0.44;
      const moonX = dialCenterX + Math.cos(moonAngle) * moonDist;
      const moonY = dialCenterY + Math.sin(moonAngle) * moonDist;
      const moonR = Math.max(6.5, dialRadius * 0.068);

      // Lunar pointer arm
      ctx.strokeStyle = "#94A3B8";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(dialCenterX, dialCenterY);
      ctx.lineTo(moonX, moonY);
      ctx.stroke();

      // Lunar sphere (dark base + dynamically lit silver portion)
      ctx.save();
      ctx.beginPath();
      ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
      ctx.fillStyle = "#0F172A";
      ctx.fill();
      ctx.clip();

      const illum = (1 - Math.cos(lunarPhaseFrac * Math.PI * 2)) / 2;
      ctx.fillStyle = "#F8FAFC";
      if (lunarPhaseFrac <= 0.5) {
        // Waxing: lit on right
        ctx.fillRect(moonX + moonR * (1 - 2 * illum), moonY - moonR, moonR * 2, moonR * 2);
      } else {
        // Waning: lit on left
        ctx.fillRect(moonX - moonR, moonY - moonR, moonR * 2 * illum, moonR * 2);
      }
      ctx.restore();

      ctx.beginPath();
      ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
      ctx.strokeStyle = focus === "moon" ? "#38BDF8" : "#CBD5E1";
      ctx.lineWidth = focus === "moon" ? 2.2 : 1.2;
      ctx.stroke();

      // 6. Right-Side: 1490 Calendar Dial & Exposed Gear Train
      const calCenterX = width * 0.76;
      const calRadius = Math.min(width * 0.145, dialRadius * 0.68);
      const calCenterY = dialCenterY + dialRadius * 0.22;

      // Exposed mechanical brass gears behind/above the calendar wheel
      const gearBaseX = calCenterX - calRadius * 0.52;
      const gearBaseY = calCenterY - calRadius * 1.18;
      const gearEmphasis = focus === "restoration" || focus === "finale" || focus === "legacy";
      const gearStroke = gearEmphasis ? "#B45309" : "#64748B";
      const gearFill = gearEmphasis ? "rgba(254, 243, 199, 0.9)" : "rgba(226, 232, 240, 0.85)";

      drawGear(
        ctx,
        gearBaseX,
        gearBaseY,
        calRadius * 0.46,
        18,
        state.gearRotation * 0.5,
        gearStroke,
        gearFill
      );
      drawGear(
        ctx,
        gearBaseX + calRadius * 0.72,
        gearBaseY - calRadius * 0.14,
        calRadius * 0.3,
        12,
        -state.gearRotation * 0.75 + 0.2,
        gearStroke,
        gearFill
      );
      drawGear(
        ctx,
        gearBaseX + calRadius * 0.42,
        gearBaseY + calRadius * 0.48,
        calRadius * 0.22,
        10,
        state.gearRotation * 1.1,
        gearStroke,
        gearFill
      );

      // 1490 Calendar Medallion Dial
      const calRotation = -((curParams.dayOfYear / 365) * Math.PI * 2);
      ctx.save();
      ctx.translate(calCenterX, calCenterY);
      ctx.rotate(calRotation);

      ctx.beginPath();
      ctx.arc(0, 0, calRadius, 0, Math.PI * 2);
      ctx.fillStyle = "#FEF3C7";
      ctx.fill();
      ctx.strokeStyle = focus === "calendar" ? "#1D4ED8" : "#92400E";
      ctx.lineWidth = focus === "calendar" ? 3 : 2;
      ctx.stroke();

      // 12 radial month slices
      for (let m = 0; m < 12; m++) {
        const ma = (m / 12) * Math.PI * 2 - Math.PI / 2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(ma) * calRadius, Math.sin(ma) * calRadius);
        ctx.strokeStyle = "rgba(146, 64, 14, 0.35)";
        ctx.lineWidth = 1;
        ctx.stroke();

        const labelAngle = ma + Math.PI / 12;
        ctx.fillStyle = "#78350F";
        ctx.font = `600 ${Math.max(7.5, calRadius * 0.13)}px "IBM Plex Mono", monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(
          MONTH_ABBR[m],
          Math.cos(labelAngle) * calRadius * 0.74,
          Math.sin(labelAngle) * calRadius * 0.74
        );
      }

      // Inner Prague crest circle
      ctx.beginPath();
      ctx.arc(0, 0, calRadius * 0.38, 0, Math.PI * 2);
      ctx.fillStyle = "#1E3A8A";
      ctx.fill();
      ctx.strokeStyle = "#D97706";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = "#F8FAFC";
      ctx.font = `600 ${Math.max(8, calRadius * 0.14)}px "Fraunces", serif`;
      ctx.fillText("1490", 0, 0);
      ctx.restore();

      // Fixed top pointer over calendar wheel
      ctx.fillStyle = "#1E40AF";
      ctx.beginPath();
      ctx.moveTo(calCenterX - 6, calCenterY - calRadius - 10);
      ctx.lineTo(calCenterX + 6, calCenterY - calRadius - 10);
      ctx.lineTo(calCenterX, calCenterY - calRadius + 3);
      ctx.closePath();
      ctx.fill();

      // 7. Contextual Callout Pill/Label on Canvas
      const calloutMap: Record<SimFocusPart, { x: number; y: number; label: string }> = {
        facade: { x: dialCenterX, y: winY - 22, label: "Old Town Hall · 600+ years" },
        origin: { x: dialCenterX, y: winY - 22, label: "Installed 1410 · Prague" },
        dial: { x: dialCenterX + dialRadius + 20, y: dialCenterY - 24, label: "Astrolabe & 12 zodiac signs" },
        sun: { x: sunX + 36, y: sunY - 18, label: `Golden sun hand · ${curTel.zodiacSign}` },
        moon: { x: moonX + 34, y: moonY + 18, label: `${curTel.lunarPhaseName} (${curTel.lunarIlluminationPct}%)` },
        calendar: { x: calCenterX, y: calCenterY + calRadius + 18, label: `1490 Calendar · ${curTel.calendarMonth} ${curTel.calendarDayOfMonth}` },
        apostles: { x: dialCenterX, y: winY - 22, label: "Hourly parade · 12 Apostles" },
        restoration: { x: gearBaseX + 34, y: gearBaseY - calRadius * 0.55, label: "1945 fire · Restored 1948" },
        legacy: { x: dialCenterX, y: dialCenterY + dialRadius + 20, label: "Oldest working astronomical clock" },
        finale: { x: gearBaseX + 34, y: gearBaseY - calRadius * 0.55, label: "No batteries · Gears & sky" },
      };

      const callout = calloutMap[focus];
      if (callout) {
        const cx = Math.min(width - 115, Math.max(95, callout.x));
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
        aria-label="Interactive Prague Astronomical Clock mechanical simulation"
      />

      {/* Top-right compact tabular telemetry */}
      <div className="hidden sm:flex absolute top-3 right-3 bg-white/92 backdrop-blur-xs border border-slate-200 rounded-md px-3 py-2 items-center gap-3.5 text-xs font-mono tabular-nums text-slate-700">
        <div>
          <span className="text-slate-400 mr-1.5">Solar</span>
          <span className="font-medium text-slate-900">{telemetry.formattedSolarTime}</span>
        </div>
        <span className="text-slate-300" aria-hidden="true">|</span>
        <div>
          <span className="text-slate-400 mr-1.5">Zodiac</span>
          <span className="font-medium text-slate-900">{telemetry.zodiacSign}</span>
        </div>
        <span className="text-slate-300" aria-hidden="true">|</span>
        <div>
          <span className="text-slate-400 mr-1.5">Moon</span>
          <span className="font-medium text-slate-900">{telemetry.lunarIlluminationPct}%</span>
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
