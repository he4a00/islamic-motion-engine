import React, { useMemo } from "react";
import { interpolateColors } from "remotion";
import type { WeatherConfig } from "../../engine/story";
import { clamp01 } from "../../engine/theme";
import type { Palette } from "../palette";
import { mulberry32 } from "../random";
import { useLight } from "./LightRig";

export type WeatherOverlayProps = {
  weather?: WeatherConfig;
  pal: Palette;
  now: number;
  uid: string;
  base?: number;
};

/**
 * Deterministic multi-mode atmospheric FX overlay synchronized with LightRig and scene time.
 */
export const WeatherOverlay: React.FC<WeatherOverlayProps> = ({
  weather,
  pal,
  now,
  uid,
  base = 900,
}) => {
  const light = useLight();

  const rainDrops = useMemo(() => {
    const rand = mulberry32(409);
    return Array.from({ length: 48 }, () => ({
      x: rand() * 1240 - 80,
      y: rand() * 980,
      len: 18 + rand() * 26,
      speed: 420 + rand() * 260,
      o: 0.22 + rand() * 0.35,
      splashR: 4 + rand() * 6,
      phase: rand(),
    }));
  }, []);

  const sandGrains = useMemo(() => {
    const rand = mulberry32(523);
    return Array.from({ length: 44 }, () => ({
      x: rand() * 1180,
      y: 260 + rand() * 680,
      r: 1.2 + rand() * 2.8,
      speed: 190 + rand() * 230,
      amp: 6 + rand() * 14,
      phase: rand() * Math.PI * 2,
      o: 0.25 + rand() * 0.4,
    }));
  }, []);

  const embers = useMemo(() => {
    const rand = mulberry32(641);
    return Array.from({ length: 34 }, () => ({
      x: 80 + rand() * 920,
      y: rand() * 880,
      r: 1.6 + rand() * 3.2,
      speed: 38 + rand() * 54,
      sway: 14 + rand() * 28,
      phase: rand() * Math.PI * 2,
      o: 0.45 + rand() * 0.48,
    }));
  }, []);

  const fogBands = useMemo(() => {
    const rand = mulberry32(733);
    return Array.from({ length: 7 }, (_, i) => ({
      x: rand() * 400 - 150,
      y: base - 190 + i * 26,
      rx: 280 + rand() * 220,
      ry: 24 + rand() * 18,
      speed: (i % 2 === 0 ? 1 : -1) * (10 + rand() * 14),
      o: 0.14 + rand() * 0.14,
    }));
  }, [base]);

  const petals = useMemo(() => {
    const rand = mulberry32(857);
    return Array.from({ length: 28 }, () => ({
      x: rand() * 1120,
      y: rand() * 880,
      rx: 3.5 + rand() * 3.5,
      ry: 1.8 + rand() * 2.2,
      speed: 22 + rand() * 26,
      drift: 16 + rand() * 30,
      spin: 1.2 + rand() * 2.2,
      phase: rand() * Math.PI * 2,
      o: 0.4 + rand() * 0.45,
    }));
  }, []);

  const snowFlakes = useMemo(() => {
    const rand = mulberry32(911);
    return Array.from({ length: 42 }, () => ({
      x: rand() * 1120,
      y: rand() * 940,
      r: 2 + rand() * 3.4,
      speed: 28 + rand() * 36,
      drift: 12 + rand() * 22,
      phase: rand() * Math.PI * 2,
      o: 0.45 + rand() * 0.45,
    }));
  }, []);

  const fireflies = useMemo(() => {
    const rand = mulberry32(977);
    return Array.from({ length: 24 }, () => ({
      x: 70 + rand() * 940,
      y: base - 320 + rand() * 300,
      r: 2.2 + rand() * 2.6,
      swayX: 16 + rand() * 28,
      swayY: 8 + rand() * 18,
      phase: rand() * Math.PI * 2,
      freq: 1.4 + rand() * 2.1,
    }));
  }, [base]);

  const sunMotes = useMemo(() => {
    const rand = mulberry32(1021);
    return Array.from({ length: 32 }, () => ({
      x: 80 + rand() * 920,
      y: 120 + rand() * 740,
      r: 1.5 + rand() * 2.8,
      speedY: 8 + rand() * 14,
      drift: 14 + rand() * 22,
      phase: rand() * Math.PI * 2,
      o: 0.32 + rand() * 0.42,
    }));
  }, []);

  if (!weather || weather.kind === "none") return null;
  const intensity = clamp01(weather.intensity ?? 0.75);
  if (intensity <= 0.01) return null;
  const speed = Math.max(0.15, weather.speed ?? 1);
  const driftT = now * speed;

  if (weather.kind === "rain") {
    const color =
      weather.color ?? interpolateColors(0.58, [0, 1], [pal.water, pal.cream]);
    const windDx = (light.castX || -0.35) * 0.25;
    return (
      <g opacity={intensity} style={{ pointerEvents: "none" }}>
        {rainDrops.map((d, idx) => {
          const travel = (d.y + driftT * d.speed) % (base + 40);
          const x = ((d.x + travel * windDx) % 1240 + 1240) % 1240 - 80;
          const splashPhase = ((driftT * 1.4 + d.phase) % 1 + 1) % 1;
          return (
            <g key={idx}>
              <line
                x1={x}
                y1={travel - d.len}
                x2={x + d.len * windDx}
                y2={travel}
                stroke={color}
                strokeWidth={2}
                strokeLinecap="round"
                opacity={Math.min(0.85, d.o + 0.26)}
              />
              {idx % 4 === 0 && (
                <ellipse
                  cx={x}
                  cy={base - 8 + (idx % 3) * 14}
                  rx={d.splashR * splashPhase * 1.3}
                  ry={d.splashR * 0.42 * splashPhase}
                  fill="none"
                  stroke={color}
                  strokeWidth={1.3}
                  opacity={(1 - splashPhase) * 0.68}
                />
              )}
            </g>
          );
        })}
      </g>
    );
  }

  if (weather.kind === "sandstorm") {
    const color =
      weather.color ?? interpolateColors(0.45, [0, 1], [pal.ground, pal.paperDeep]);
    const dir = light.castX >= 0 ? 1 : -1;
    return (
      <g opacity={intensity} style={{ pointerEvents: "none" }}>
        <defs>
          <linearGradient id={`wx-sand-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={color} stopOpacity={0.05} />
            <stop offset="50%" stopColor={color} stopOpacity={0.28} />
            <stop offset="100%" stopColor={color} stopOpacity={0.05} />
          </linearGradient>
        </defs>
        <rect
          x="0"
          y={base - 440}
          width="1080"
          height="540"
          fill={`url(#wx-sand-${uid})`}
        />
        {sandGrains.map((g, idx) => {
          const x =
            (((g.x + dir * driftT * g.speed) % 1200) + 1200) % 1200 - 60;
          const y = g.y + Math.sin(driftT * 2.4 + g.phase) * g.amp;
          return (
            <circle
              key={idx}
              cx={x}
              cy={y}
              r={g.r}
              fill={color}
              opacity={g.o}
            />
          );
        })}
      </g>
    );
  }

  if (weather.kind === "embers") {
    const emberColor = weather.color ?? pal.saffron;
    const coreColor = pal.saffronLight;
    return (
      <g opacity={intensity} style={{ pointerEvents: "none" }}>
        {embers.map((e, idx) => {
          const y = ((e.y - driftT * e.speed) % 940 + 940) % 940;
          const x = e.x + Math.sin(driftT * 1.4 + e.phase) * e.sway;
          const flicker = 0.65 + 0.35 * Math.sin(driftT * 7 + e.phase);
          return (
            <g key={idx} opacity={e.o * flicker}>
              <circle
                cx={x}
                cy={y}
                r={e.r * 2.2}
                fill={emberColor}
                opacity={0.25}
              />
              <circle cx={x} cy={y} r={e.r} fill={coreColor} />
            </g>
          );
        })}
      </g>
    );
  }

  if (weather.kind === "valley-fog") {
    const mistColor =
      weather.color ?? interpolateColors(0.55, [0, 1], [pal.paper, pal.cream]);
    return (
      <g opacity={intensity} style={{ pointerEvents: "none" }}>
        <defs>
          <radialGradient id={`wx-fog-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={mistColor} stopOpacity={0.55} />
            <stop offset="65%" stopColor={mistColor} stopOpacity={0.22} />
            <stop offset="100%" stopColor={mistColor} stopOpacity={0} />
          </radialGradient>
        </defs>
        {fogBands.map((band, idx) => {
          const shift = Math.sin(driftT * 0.28 + idx * 1.1) * 90;
          const cx = 540 + band.x + shift;
          return (
            <ellipse
              key={idx}
              cx={cx}
              cy={band.y}
              rx={band.rx}
              ry={band.ry}
              fill={`url(#wx-fog-${uid})`}
              opacity={band.o}
            />
          );
        })}
      </g>
    );
  }

  if (weather.kind === "noor-petals") {
    const petalColor = weather.color ?? pal.saffronLight;
    const accentColor = pal.cream;
    return (
      <g opacity={intensity} style={{ pointerEvents: "none" }}>
        {petals.map((p, idx) => {
          const y = ((p.y + driftT * p.speed) % 940 + 940) % 940;
          const x = p.x + Math.sin(driftT * 0.9 + p.phase) * p.drift;
          const rot = (driftT * 36 * p.spin + p.phase * 40) % 360;
          return (
            <ellipse
              key={idx}
              cx={x}
              cy={y}
              rx={p.rx}
              ry={p.ry}
              fill={idx % 3 === 0 ? accentColor : petalColor}
              opacity={p.o}
              transform={`rotate(${rot} ${x} ${y})`}
            />
          );
        })}
      </g>
    );
  }

  if (weather.kind === "snow") {
    const snowColor = weather.color ?? pal.cream;
    return (
      <g opacity={intensity} style={{ pointerEvents: "none" }}>
        {snowFlakes.map((f, idx) => {
          const y = ((f.y + driftT * f.speed) % (base + 20) + (base + 20)) % (base + 20);
          const x = f.x + Math.sin(driftT * 0.8 + f.phase) * f.drift;
          return (
            <circle
              key={idx}
              cx={x}
              cy={y}
              r={f.r}
              fill={snowColor}
              opacity={f.o}
            />
          );
        })}
      </g>
    );
  }

  if (weather.kind === "fireflies") {
    const glowColor = weather.color ?? pal.saffronLight;
    return (
      <g opacity={intensity} style={{ pointerEvents: "none" }}>
        {fireflies.map((ff, idx) => {
          const x = ff.x + Math.sin(driftT * 0.75 + ff.phase) * ff.swayX;
          const y = ff.y + Math.cos(driftT * 0.6 + ff.phase * 1.3) * ff.swayY;
          const pulse = 0.25 + 0.75 * Math.pow(0.5 + 0.5 * Math.sin(driftT * ff.freq + ff.phase), 2);
          return (
            <g key={idx} opacity={pulse}>
              <circle cx={x} cy={y} r={ff.r * 3.2} fill={glowColor} opacity={0.22} />
              <circle cx={x} cy={y} r={ff.r} fill={pal.cream} />
            </g>
          );
        })}
      </g>
    );
  }

  if (weather.kind === "sun-motes") {
    const moteColor = weather.color ?? pal.sunGlow;
    return (
      <g opacity={intensity} style={{ pointerEvents: "none" }}>
        {sunMotes.map((m, idx) => {
          const y = ((m.y - driftT * m.speedY) % 860 + 860) % 860;
          const x = m.x + Math.sin(driftT * 0.65 + m.phase) * m.drift;
          const shimmer = 0.65 + 0.35 * Math.sin(driftT * 2.2 + m.phase);
          return (
            <circle
              key={idx}
              cx={x}
              cy={y}
              r={m.r}
              fill={idx % 2 === 0 ? pal.cream : moteColor}
              opacity={m.o * shimmer}
            />
          );
        })}
      </g>
    );
  }

  // "dawn-rays" aligned dynamically with LightRig direction
  const rayColor = weather.color ?? pal.saffronLight;
  const originX = light.rimSide > 0 ? 860 : light.rimSide < 0 ? 220 : 540;
  const tilt = light.castX * 280;
  return (
    <g opacity={intensity} style={{ pointerEvents: "none" }}>
      <defs>
        <linearGradient id={`wx-ray-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={rayColor} stopOpacity={0.34} />
          <stop offset="65%" stopColor={rayColor} stopOpacity={0.12} />
          <stop offset="100%" stopColor={rayColor} stopOpacity={0} />
        </linearGradient>
      </defs>
      {[-140, -30, 85].map((offset, idx) => {
        const pulse = 0.8 + 0.2 * Math.sin(driftT * 0.7 + idx * 1.7);
        const topX = originX + offset;
        const botX = topX + tilt;
        return (
          <polygon
            key={idx}
            points={`${topX - 38},0 ${topX + 38},0 ${botX + 125},${base + 60} ${botX - 115},${base + 60}`}
            fill={`url(#wx-ray-${uid})`}
            opacity={0.45 * pulse}
          />
        );
      })}
    </g>
  );
};
