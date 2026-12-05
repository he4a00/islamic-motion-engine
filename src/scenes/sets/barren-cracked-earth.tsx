import { interpolateColors } from "remotion";
import {
  BirdFlock,
  CloudBank,
  SandDunes,
  VolumetricBeam,
  useLight,
} from "../kit";
import { mulberry32 } from "../random";
import type { SceneSetComponent } from "./types";

const shade = (a: string, b: string, f: number) =>
  interpolateColors(Math.max(0, Math.min(1, f)), [0, 1], [a, b]);

/**
 * Live `world.garden`-morphing landscape (Al-Hajj 22:5 / Fussilat 41:39):
 * at `world.garden = 0`, parched cracked earth; as `world.garden` rises to 1,
 * rainwater stirs soil fissures into lush green pasture and wildflowers.
 */
export const BarrenCrackedEarthSet: SceneSetComponent = ({
  pal,
  world,
  now,
  uid,
  base,
  horizon,
  layer,
  pass = "bg",
}) => {
  const light = useLight();
  const g = Math.max(0, Math.min(1, world.garden));

  const groundTop = shade(pal.ground, pal.olive, g * 0.85);
  const groundBottom = shade(pal.groundDeep, pal.oliveLight, g * 0.65);
  const crackOpacity = Math.max(0, 1 - g * 1.25);
  const floraScale = Math.max(0, Math.min(1, (g - 0.12) / 0.88));
  const rimDark = shade(pal.groundDeep, pal.ink, 0.45);
  const stemColor = shade(pal.olive, pal.oliveLight, 0.35);

  if (pass === "fg") {
    return (
      <g transform={layer(1.12)} style={{ pointerEvents: "none" }}>
        {/* Parched boulders transitioning to blooming corner shrubs */}
        <path
          d={`M -30 ${base + 220} Q 30 ${base + 45} 115 ${base + 110} Q 150 ${base + 160} 160 ${base + 220} Z`}
          fill={rimDark}
          stroke={pal.ink}
          strokeWidth={2.4}
        />
        <path
          d={`M 1110 ${base + 220} Q 1045 ${base + 40} 965 ${base + 115} Q 930 ${base + 165} 920 ${base + 220} Z`}
          fill={rimDark}
          stroke={pal.ink}
          strokeWidth={2.4}
        />
        {floraScale > 0.05 && (
          <g opacity={floraScale} transform={`translate(70 ${base + 70}) scale(${0.4 + floraScale * 0.6})`}>
            <path d="M 0 0 Q -25 -55 -52 -75 M 0 0 Q 12 -65 36 -85 M 0 0 Q 34 -42 68 -52" stroke={stemColor} strokeWidth={5} fill="none" strokeLinecap="round" />
            <circle cx={-52} cy={-75} r={8} fill={pal.saffron} />
            <circle cx={36} cy={-85} r={9} fill={pal.terracotta} />
          </g>
        )}
      </g>
    );
  }

  const rand = mulberry32(4139);
  const fissures = Array.from({ length: 18 }, (_, i) => {
    const x = 40 + (i % 6) * 185 + (rand() - 0.5) * 55;
    const y = horizon + 70 + Math.floor(i / 6) * 85 + (rand() - 0.5) * 30;
    const dir = rand() > 0.5 ? 1 : -1;
    const dx1 = dir * (28 + rand() * 34);
    const dy1 = 6 + rand() * 14;
    const dx2 = dx1 + dir * (24 + rand() * 32);
    const dy2 = dy1 - 4 + rand() * 14;
    const bx = dx1 + (rand() - 0.5) * 18;
    const by = dy1 + 10 + rand() * 14;
    return { x, y, dx1, dy1, dx2, dy2, bx, by };
  });

  const sprouts = Array.from({ length: 24 }, (_, i) => ({
    x: 45 + i * 43 + (rand() - 0.5) * 18,
    y: horizon + 35 + rand() * (base - horizon + 90),
    h: 24 + rand() * 34,
    phase: rand() * Math.PI * 2,
    hasBloom: rand() > 0.45,
  }));

  return (
    <g>
      <defs>
        <linearGradient id={`bce-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={shade(pal.skyTop, pal.tealLight, g * 0.35)} />
          <stop offset="68%" stopColor={shade(pal.skyBottom, pal.cream, g * 0.25)} />
          <stop offset="100%" stopColor={pal.sunGlow} />
        </linearGradient>
        <linearGradient id={`bce-ground-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={groundTop} />
          <stop offset="100%" stopColor={groundBottom} />
        </linearGradient>
      </defs>

      {/* Plane 1: Arid haze brightening into spring sky */}
      <g transform={layer(0.08)}>
        <rect x="-80" y="-80" width="1240" height={horizon + 140} fill={`url(#bce-sky-${uid})`} />
        <CloudBank
          pal={pal}
          y={220}
          count={4}
          width={960}
          t={now}
          speed={0.4 + world.wind * 0.35}
          opacity={0.35 + g * 0.4}
          seed={4141}
        />
        <VolumetricBeam
          pal={pal}
          x={light.rimSide >= 0 ? 780 : 300}
          y={0}
          width={320}
          length={horizon + 150}
          angle={light.castX * 14}
          t={now}
          intensity={0.28 + g * 0.14}
        />
      </g>

      {/* Plane 2: Distant sand ridge shifting gently toward rolling pasture hills */}
      <g transform={layer(0.24)}>
        <SandDunes
          pal={pal}
          yBase={horizon + 36}
          layers={2}
          height={150}
          windDrift={0.25}
          t={now}
          seed={4143}
          opacity={0.85}
        />
        {floraScale > 0.2 && (
          <BirdFlock pal={pal} x={480} y={280} span={240} count={6} t={now} opacity={floraScale * 0.75} seed={4145} />
        )}
      </g>

      {/* Plane 3: Horizon ridge band */}
      <g transform={layer(0.45)}>
        <path
          d={`M -60 ${horizon + 20} Q 290 ${horizon - 30} 560 ${horizon + 8} Q 850 ${horizon + 38} 1140 ${horizon + 4} L 1140 ${horizon + 150} L -60 ${horizon + 150} Z`}
          fill={shade(pal.hillNear, pal.olive, g * 0.7)}
          opacity={0.88}
        />
      </g>

      {/* Plane 4 & 5: Cracked clay plane & emergent verdant shoots */}
      <g transform={layer(1.0)}>
        <rect x="-80" y={horizon + 16} width="1240" height={base + 620 - horizon} fill={`url(#bce-ground-${uid})`} />

        {crackOpacity > 0.02 && (
          <g opacity={crackOpacity * 0.55} stroke={pal.ink} strokeWidth={1.8} fill="none" strokeLinecap="round" strokeLinejoin="round">
            {fissures.map((f, idx) => (
              <path
                key={idx}
                d={`M ${f.x} ${f.y} L ${f.x + f.dx1} ${f.y + f.dy1} L ${f.x + f.dx2} ${f.y + f.dy2} M ${f.x + f.dx1} ${f.y + f.dy1} L ${f.x + f.bx} ${f.y + f.by}`}
              />
            ))}
          </g>
        )}

        {floraScale > 0.02 && (
          <g opacity={floraScale}>
            {sprouts.map((s, idx) => {
              const sway = Math.sin(now * 2.1 + s.phase) * (2 + world.wind * 5);
              const h = s.h * floraScale;
              return (
                <g key={idx} transform={`translate(${s.x} ${s.y})`}>
                  <path
                    d={`M 0 0 Q ${sway * 0.5} ${-h * 0.5} ${sway} ${-h}`}
                    stroke={stemColor}
                    strokeWidth={3}
                    fill="none"
                    strokeLinecap="round"
                  />
                  <path
                    d={`M ${sway * 0.35} ${-h * 0.45} Q ${sway * 0.35 - 12} ${-h * 0.65} ${sway * 0.35 - 18} ${-h * 0.52}`}
                    stroke={pal.oliveLight}
                    strokeWidth={2.6}
                    fill="none"
                    strokeLinecap="round"
                  />
                  {s.hasBloom && floraScale > 0.55 && (
                    <circle cx={sway} cy={-h} r={4.2 * floraScale} fill={idx % 2 === 0 ? pal.saffron : pal.terracotta} />
                  )}
                </g>
              );
            })}
          </g>
        )}
      </g>
    </g>
  );
};

BarrenCrackedEarthSet.hasForeground = true;
