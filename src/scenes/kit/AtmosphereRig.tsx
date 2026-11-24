import React, { useId, useMemo } from "react";
import { interpolateColors } from "remotion";
import type { BiomeKind } from "../../engine/format";
import type { WorldState } from "../../engine/story";
import { clamp01 } from "../../engine/theme";
import type { Palette } from "../palette";
import { mulberry32 } from "../random";

export type AtmosphereRigProps = {
  biome: BiomeKind;
  pal: Palette;
  world: WorldState;
  now: number;
  uid: string;
  layer: (depth: number) => string;
  intensity?: number;
};

const blend = (a: string, b: string, f: number): string =>
  interpolateColors(clamp01(f), [0, 1], [a, b]);

const BIOME_SEEDS: Record<BiomeKind, number> = {
  desert: 1103,
  oasis: 1201,
  court: 1307,
  "night-city": 1409,
  cave: 1511,
  sea: 1607,
  cosmic: 1709,
  mountain: 1811,
};

export const AtmosphereBackdrop: React.FC<AtmosphereRigProps> = ({
  biome,
  pal,
  world,
  now,
  uid,
  layer,
  intensity = 1,
}) => {
  const localUid = useId().replace(/:/g, "");
  const idPrefix = `${uid}-${localUid}`;
  const masterOpacity = clamp01(intensity);
  const seed = BIOME_SEEDS[biome];

  const { pebbles, strata, motes, ripples } = useMemo(() => {
    const rand = mulberry32(seed);
    const pebbleItems = Array.from({ length: 20 }, () => ({
      x: -40 + rand() * 1160,
      y: 842 + rand() * 128,
      rx: 2.2 + rand() * 5.4,
      ry: 1.1 + rand() * 2.2,
      o: 0.1 + rand() * 0.14,
    }));
    const strataItems = Array.from({ length: 7 }, (_, idx) => ({
      y: 828 + idx * 22 + rand() * 8,
      x1: -120 + rand() * 180,
      x2: 960 + rand() * 220,
      ctrlY: (rand() - 0.5) * 18,
      o: 0.12 + rand() * 0.14,
    }));
    const moteItems = Array.from({ length: 24 }, () => ({
      x: -40 + rand() * 1160,
      y: 120 + rand() * 760,
      r: 1.1 + rand() * 2.4,
      speed: 7 + rand() * 16,
      drift: 10 + rand() * 24,
      phase: rand() * Math.PI * 2,
      o: 0.2 + rand() * 0.42,
    }));
    const rippleItems = Array.from({ length: 14 }, (_, idx) => ({
      x: -60 + rand() * 1160,
      y: 816 + (idx / 13) * 155,
      len: 44 + rand() * 96,
      speed: 14 + rand() * 22,
      phase: rand() * Math.PI * 2,
    }));
    return {
      pebbles: pebbleItems,
      strata: strataItems,
      motes: moteItems,
      ripples: rippleItems,
    };
  }, [seed]);

  if (masterOpacity <= 0.01) return null;

  const horizonGlowColor =
    biome === "oasis"
      ? blend(pal.sunGlow, pal.tealLight, 0.28)
      : biome === "sea"
        ? blend(pal.sunGlow, pal.water, 0.35)
        : biome === "cosmic"
          ? blend(pal.saffronLight, pal.cream, 0.45)
          : biome === "night-city"
            ? blend(pal.saffron, pal.skyBottom, 0.42)
            : biome === "cave"
              ? blend(pal.sunGlow, pal.ground, 0.4)
              : pal.sunGlow;

  const mistColor =
    biome === "cosmic" || biome === "night-city"
      ? blend(pal.skyBottom, pal.skyTop, 0.35)
      : biome === "cave"
        ? blend(pal.ink, pal.groundDeep, 0.5)
        : biome === "sea"
          ? blend(pal.cream, pal.water, 0.4)
          : blend(pal.skyBottom, pal.paper, 0.45);

  const moteColor =
    biome === "cosmic" || biome === "court" || biome === "night-city"
      ? pal.saffronLight
      : biome === "sea"
        ? pal.cream
        : biome === "oasis"
          ? blend(pal.saffronLight, pal.oliveLight, 0.35)
          : pal.sunGlow;

  const glowBoost = 0.24 + clamp01(world.glow) * 0.22;
  const windDrift = Math.sin(now * 0.32) * (10 + world.wind * 18);
  const strataStroke = blend(pal.groundDeep, pal.ink, 0.28);
  const tileStroke = blend(pal.inkSoft, pal.paperDeep, 0.35);

  return (
    <g opacity={masterOpacity} pointerEvents="none">
      <defs>
        <radialGradient id={`atmo-horizon-${idPrefix}`} cx="50%" cy="62%" r="58%">
          <stop offset="0%" stopColor={horizonGlowColor} stopOpacity={glowBoost} />
          <stop offset="55%" stopColor={horizonGlowColor} stopOpacity={glowBoost * 0.38} />
          <stop offset="100%" stopColor={horizonGlowColor} stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`atmo-mist-${idPrefix}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={mistColor} stopOpacity={0} />
          <stop offset="48%" stopColor={mistColor} stopOpacity={0.22} />
          <stop offset="100%" stopColor={mistColor} stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`atmo-cave-depth-${idPrefix}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.ink} stopOpacity={0.26} />
          <stop offset="42%" stopColor={pal.ink} stopOpacity={0} />
          <stop offset="100%" stopColor={pal.ink} stopOpacity={0.18} />
        </linearGradient>
      </defs>

      {/* Layer 1: Distant atmospheric horizon glow */}
      <g transform={layer(0.18)}>
        <ellipse
          cx={540}
          cy={biome === "cosmic" ? 440 : 720}
          rx={680}
          ry={biome === "cosmic" ? 390 : 280}
          fill={`url(#atmo-horizon-${idPrefix})`}
        />
        {biome === "cave" && (
          <rect
            x={-160}
            y={-80}
            width={1400}
            height={1100}
            fill={`url(#atmo-cave-depth-${idPrefix})`}
          />
        )}
      </g>

      {/* Layer 2: Subtle aerial-perspective depth mist separating background & midground */}
      <g transform={layer(0.45)}>
        <rect
          x={-180 + windDrift * 0.4}
          y={610}
          width={1440}
          height={260}
          fill={`url(#atmo-mist-${idPrefix})`}
        />
        <ellipse
          cx={310 + windDrift * 0.65}
          cy={760}
          rx={380}
          ry={46}
          fill={mistColor}
          opacity={0.12}
        />
        <ellipse
          cx={790 - windDrift * 0.55}
          cy={785}
          rx={360}
          ry={42}
          fill={mistColor}
          opacity={0.11}
        />
      </g>

      {/* Layer 3: Biome-appropriate ground strata, pebbles, or water ripples */}
      <g transform={layer(0.76)}>
        {(biome === "desert" || biome === "mountain" || biome === "cave") && (
          <g>
            {strata.map((s, idx) => (
              <path
                key={idx}
                d={`M ${s.x1.toFixed(1)} ${s.y.toFixed(1)} Q 540 ${(s.y + s.ctrlY).toFixed(1)} ${s.x2.toFixed(1)} ${(s.y + 4).toFixed(1)}`}
                fill="none"
                stroke={strataStroke}
                strokeWidth={biome === "mountain" ? 2.1 : 1.5}
                strokeLinecap="round"
                opacity={s.o}
              />
            ))}
            {pebbles.map((p, idx) => (
              <ellipse
                key={idx}
                cx={p.x}
                cy={p.y}
                rx={p.rx}
                ry={p.ry}
                fill={pal.ink}
                opacity={p.o}
              />
            ))}
          </g>
        )}

        {biome === "oasis" && (
          <g>
            {strata.slice(0, 4).map((s, idx) => (
              <path
                key={idx}
                d={`M ${s.x1.toFixed(1)} ${(s.y + 8).toFixed(1)} Q 540 ${(s.y + s.ctrlY + 6).toFixed(1)} ${s.x2.toFixed(1)} ${(s.y + 10).toFixed(1)}`}
                fill="none"
                stroke={pal.olive}
                strokeWidth={1.6}
                opacity={0.16}
              />
            ))}
            {pebbles.slice(0, 14).map((p, idx) => {
              const sway = Math.sin(now * 1.1 + idx) * 2.2;
              return (
                <path
                  key={idx}
                  d={`M ${p.x} ${p.y} Q ${p.x + sway * 0.5} ${p.y - 8} ${p.x + sway + 3} ${p.y - 14}`}
                  fill="none"
                  stroke={idx % 2 === 0 ? pal.olive : pal.oliveLight}
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  opacity={0.28}
                />
              );
            })}
          </g>
        )}

        {(biome === "court" || biome === "night-city") && (
          <g opacity={0.18}>
            {[840, 875, 916, 962].map((yLine, idx) => (
              <line
                key={idx}
                x1={-120}
                y1={yLine}
                x2={1200}
                y2={yLine}
                stroke={tileStroke}
                strokeWidth={1.4}
              />
            ))}
            {[-260, -110, 40, 190, 340, 490, 640, 790, 940, 1090, 1240].map((tx, idx) => (
              <line
                key={idx}
                x1={540 + (tx - 540) * 0.72}
                y1={836}
                x2={tx}
                y2={985}
                stroke={tileStroke}
                strokeWidth={1.2}
                opacity={0.7}
              />
            ))}
          </g>
        )}

        {biome === "sea" && (
          <g>
            {ripples.map((rp, idx) => {
              const rx = ((rp.x + now * rp.speed) % 1320) - 120;
              const bob = Math.sin(now * 1.7 + rp.phase) * (2.5 + world.waves * 2.5);
              return (
                <path
                  key={idx}
                  d={`M ${rx.toFixed(1)} ${rp.y.toFixed(1)} Q ${(rx + rp.len * 0.5).toFixed(1)} ${(rp.y - bob).toFixed(1)} ${(rx + rp.len).toFixed(1)} ${rp.y.toFixed(1)}`}
                  fill="none"
                  stroke={idx % 2 === 0 ? pal.cream : pal.waterDeep}
                  strokeWidth={idx % 2 === 0 ? 1.8 : 1.4}
                  strokeLinecap="round"
                  opacity={idx % 2 === 0 ? 0.34 : 0.22}
                />
              );
            })}
          </g>
        )}

        {biome === "cosmic" && (
          <g opacity={0.22 + world.stars * 0.16}>
            {pebbles.slice(0, 12).map((p, idx) => (
              <circle
                key={idx}
                cx={p.x}
                cy={p.y - 12}
                r={1.4 + (idx % 3) * 0.7}
                fill={pal.saffronLight}
                opacity={0.35 + 0.45 * Math.abs(Math.sin(now * 1.1 + idx))}
              />
            ))}
          </g>
        )}
      </g>

      {/* Layer 4: Gentle drifting ambient dust / Noor motes */}
      <g transform={layer(0.88)}>
        {motes.map((m, idx) => {
          const span = 820;
          const my = 90 + (((m.y - now * m.speed) % span + span) % span);
          const mx = m.x + Math.sin(now * 0.55 + m.phase) * m.drift;
          const pulse = 0.45 + 0.55 * Math.sin(now * 1.3 + m.phase);
          return (
            <circle
              key={idx}
              cx={mx}
              cy={my}
              r={m.r}
              fill={moteColor}
              opacity={m.o * pulse * (0.65 + clamp01(world.glow) * 0.35)}
            />
          );
        })}
      </g>
    </g>
  );
};

export const AtmosphereForeground: React.FC<AtmosphereRigProps> = ({
  biome,
  pal,
  world,
  now,
  uid,
  layer,
  intensity = 1,
}) => {
  const localUid = useId().replace(/:/g, "");
  const idPrefix = `${uid}-fg-${localUid}`;
  const masterOpacity = clamp01(intensity);

  if (masterOpacity <= 0.01) return null;

  const deepRock = blend(pal.groundDeep, pal.ink, 0.58);
  const rockRim = blend(pal.ground, pal.sunGlow, 0.3);
  const frondDeep = blend(pal.olive, pal.ink, 0.52);
  const frondTip = blend(pal.olive, pal.oliveLight, 0.35);
  const stoneShadow = blend(pal.paperDeep, pal.ink, 0.62);
  const stoneTrim = blend(pal.saffronLight, pal.paperDeep, 0.5);
  const wispColor =
    biome === "sea"
      ? blend(pal.cream, pal.water, 0.35)
      : blend(pal.saffronLight, pal.cream, 0.45);
  const lanternAmber = pal.sunGlow;
  const sway = Math.sin(now * 0.95) * (2.6 + world.wind * 3.5);
  const mistShift = Math.sin(now * 0.4) * 16;

  return (
    <g
      transform={layer(1.12)}
      opacity={masterOpacity}
      pointerEvents="none"
    >
      <defs>
        <filter
          id={`fg-soft-${idPrefix}`}
          x="-15%"
          y="-15%"
          width="130%"
          height="130%"
        >
          <feGaussianBlur stdDeviation="2.6" />
        </filter>
        <radialGradient id={`fg-lantern-glow-${idPrefix}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={pal.cream} stopOpacity={0.55} />
          <stop offset="45%" stopColor={lanternAmber} stopOpacity={0.22} />
          <stop offset="100%" stopColor={lanternAmber} stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`fg-wisp-l-${idPrefix}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={wispColor} stopOpacity={0.32} />
          <stop offset="100%" stopColor={wispColor} stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`fg-wisp-r-${idPrefix}`} x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor={wispColor} stopOpacity={0.32} />
          <stop offset="100%" stopColor={wispColor} stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* OASIS: Overhanging swaying palm frond tips & lower corner foliage (strictly outside x: 240..840) */}
      {biome === "oasis" && (
        <g filter={`url(#fg-soft-${idPrefix})`} opacity={0.62}>
          <g transform={`translate(-24 40) rotate(${(sway * 0.65).toFixed(2)})`}>
            <path
              d="M -60 -30 C 40 -10 135 28 210 105 C 155 72 80 56 -60 46 Z"
              fill={frondDeep}
            />
            <path
              d="M -50 18 C 35 42 115 92 175 162 C 118 124 52 94 -50 74 Z"
              fill={frondTip}
              opacity={0.78}
            />
          </g>
          <g transform={`translate(1104 34) rotate(${(-sway * 0.6).toFixed(2)})`}>
            <path
              d="M 60 -26 C -42 -6 -138 30 -212 108 C -156 74 -80 58 60 48 Z"
              fill={frondDeep}
            />
            <path
              d="M 52 22 C -34 46 -112 96 -172 164 C -114 126 -50 96 52 76 Z"
              fill={frondTip}
              opacity={0.78}
            />
          </g>
          {/* Lower corner foliage tips */}
          <path
            d="M -90 1090 C -20 1005 70 968 178 962 C 122 1014 82 1068 58 1135 L -90 1135 Z"
            fill={frondDeep}
            opacity={0.65}
          />
          <path
            d="M 1170 1090 C 1100 1005 1010 968 902 962 C 958 1014 998 1068 1022 1135 L 1170 1135 Z"
            fill={frondDeep}
            opacity={0.65}
          />
        </g>
      )}

      {/* DESERT / CAVE / MOUNTAIN: Sculpted corner rock ledges (strictly outside x: 240..840) */}
      {(biome === "desert" || biome === "cave" || biome === "mountain") && (
        <g filter={`url(#fg-soft-${idPrefix})`} opacity={biome === "cave" ? 0.68 : 0.56}>
          {/* Bottom-left rock ledge */}
          <path
            d="M -140 885 L -25 896 C 48 904 124 934 196 988 L 210 1160 L -140 1160 Z"
            fill={deepRock}
          />
          <path
            d="M -120 892 L -20 902 C 50 910 120 938 188 986"
            fill="none"
            stroke={rockRim}
            strokeWidth={3.2}
            opacity={0.45}
          />
          {/* Bottom-right rock ledge */}
          <path
            d="M 1220 892 L 1105 904 C 1032 912 956 942 884 994 L 870 1160 L 1220 1160 Z"
            fill={deepRock}
          />
          <path
            d="M 1200 898 L 1100 910 C 1030 918 960 946 892 992"
            fill="none"
            stroke={rockRim}
            strokeWidth={3.2}
            opacity={0.45}
          />
          {/* Cave & mountain subtle upper corner overhang silhouettes */}
          {(biome === "cave" || biome === "mountain") && (
            <>
              <path
                d="M -120 -60 L 214 -60 C 176 28 118 98 48 148 L -120 218 Z"
                fill={deepRock}
                opacity={biome === "cave" ? 0.9 : 0.52}
              />
              <path
                d="M 1200 -60 L 866 -60 C 904 28 962 98 1032 148 L 1200 218 Z"
                fill={deepRock}
                opacity={biome === "cave" ? 0.9 : 0.52}
              />
            </>
          )}
        </g>
      )}

      {/* COURT: Architectural arch spandrel corner frames (strictly outside x: 240..840) */}
      {biome === "court" && (
        <g filter={`url(#fg-soft-${idPrefix})`} opacity={0.58}>
          <path
            d="M -100 -60 L 216 -60 C 148 28 92 108 66 235 L -100 235 Z"
            fill={stoneShadow}
          />
          <path
            d="M 212 -52 C 146 32 92 110 66 230"
            fill="none"
            stroke={stoneTrim}
            strokeWidth={3.4}
            opacity={0.52}
          />
          <path
            d="M 1180 -60 L 864 -60 C 932 28 988 108 1014 235 L 1180 235 Z"
            fill={stoneShadow}
          />
          <path
            d="M 868 -52 C 934 32 988 110 1014 230"
            fill="none"
            stroke={stoneTrim}
            strokeWidth={3.4}
            opacity={0.52}
          />
        </g>
      )}

      {/* COSMIC / SEA: Drifting translucent mist & cloud wisps at outer corners */}
      {(biome === "cosmic" || biome === "sea") && (
        <g opacity={0.72}>
          <ellipse
            cx={64 + mistShift}
            cy={125}
            rx={175}
            ry={58}
            fill={`url(#fg-wisp-l-${idPrefix})`}
          />
          <ellipse
            cx={1016 - mistShift}
            cy={142}
            rx={175}
            ry={56}
            fill={`url(#fg-wisp-r-${idPrefix})`}
          />
          <ellipse
            cx={76 - mistShift * 0.8}
            cy={995}
            rx={185}
            ry={64}
            fill={`url(#fg-wisp-l-${idPrefix})`}
          />
          <ellipse
            cx={1004 + mistShift * 0.8}
            cy={1008}
            rx={185}
            ry={64}
            fill={`url(#fg-wisp-r-${idPrefix})`}
          />
        </g>
      )}

      {/* NIGHT-CITY: Subtle parapet corner merlons + delicate corner hanging lantern hint */}
      {biome === "night-city" && (
        <g opacity={0.62}>
          <g filter={`url(#fg-soft-${idPrefix})`}>
            {/* Bottom-left stepped parapet silhouette */}
            <path
              d="M -120 920 L 42 920 L 42 952 L 106 952 L 106 920 L 182 920 L 194 1140 L -120 1140 Z"
              fill={stoneShadow}
            />
            {/* Bottom-right stepped parapet silhouette */}
            <path
              d="M 1200 924 L 1038 924 L 1038 956 L 974 956 L 974 924 L 898 924 L 886 1140 L 1200 1140 Z"
              fill={stoneShadow}
            />
          </g>
          {/* Upper-left corner hanging lantern silhouette with warm halo */}
          <g transform={`translate(108 -10) rotate(${(sway * 0.35).toFixed(2)})`}>
            <circle cx={0} cy={128} r={96} fill={`url(#fg-lantern-glow-${idPrefix})`} />
            <line
              x1={0}
              y1={0}
              x2={0}
              y2={92}
              stroke={stoneShadow}
              strokeWidth={2.5}
            />
            <path
              d="M 0 88 Q 14 100 18 108 L 13 142 L -13 142 L -18 108 Q -14 100 0 88 Z"
              fill={stoneShadow}
            />
            <ellipse cx={0} cy={125} rx={6} ry={10} fill={lanternAmber} opacity={0.85} />
          </g>
          {/* Upper-right corner hanging lantern silhouette */}
          <g transform={`translate(972 -14) rotate(${(-sway * 0.32).toFixed(2)})`}>
            <circle cx={0} cy={122} r={92} fill={`url(#fg-lantern-glow-${idPrefix})`} />
            <line
              x1={0}
              y1={0}
              x2={0}
              y2={86}
              stroke={stoneShadow}
              strokeWidth={2.5}
            />
            <path
              d="M 0 82 Q 14 94 18 102 L 13 136 L -13 136 L -18 102 Q -14 94 0 82 Z"
              fill={stoneShadow}
            />
            <ellipse cx={0} cy={119} rx={6} ry={10} fill={lanternAmber} opacity={0.85} />
          </g>
        </g>
      )}
    </g>
  );
};
