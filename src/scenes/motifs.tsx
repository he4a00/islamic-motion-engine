import React, { useId, useMemo } from "react";
import { clamp01 } from "../engine/theme";
import type { Palette } from "./palette";
import { mulberry32 } from "./random";

const INK = 4;

const Pop: React.FC<{
  p: number;
  delay?: number;
  children: React.ReactNode;
  from?: number;
}> = ({ p, delay = 0, children, from = 0.94 }) => {
  const v = clamp01((p - delay) / 0.6);
  const eased = 1 - Math.pow(1 - v, 3);
  return (
    <g opacity={eased} transform={`scale(${from + (1 - from) * eased})`}>
      {children}
    </g>
  );
};

export const Sun: React.FC<{
  pal: Palette;
  x: number;
  y: number;
  r: number;
  p: number;
  t: number;
  uid: string;
  rays?: boolean;
  soft?: boolean;
}> = ({ pal, x, y, r, p, t, uid, rays = true, soft = false }) => {
  const glow = 1 - Math.pow(1 - clamp01(p / 0.7), 3);
  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <radialGradient id={`sunglow-${uid}`}>
          <stop offset="0%" stopColor={pal.sunGlow} stopOpacity="0.85" />
          <stop offset="42%" stopColor={pal.sunGlow} stopOpacity="0.4" />
          <stop offset="100%" stopColor={pal.sunGlow} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle r={r * 2.8} fill={`url(#sunglow-${uid})`} opacity={glow} />
      <circle
        r={r}
        fill={soft ? pal.sunGlow : pal.sun}
        stroke={pal.ink}
        strokeWidth={rays ? INK : 3}
        opacity={glow}
      />
      <circle r={r * 0.78} fill="none" stroke={pal.cream} strokeWidth={2} opacity={0.3 * glow} />
      <circle r={r * 0.36} fill={pal.cream} opacity={0.16 * glow} />
      {rays &&
        Array.from({ length: 12 }, (_, index) => {
          const angle = (index / 12) * Math.PI * 2 + t * 0.05;
          const inner = r + 18;
          const outer = r + 34 + (index % 2) * 12;
          return (
            <line
              key={index}
              x1={Math.cos(angle) * inner}
              y1={Math.sin(angle) * inner}
              x2={Math.cos(angle) * outer}
              y2={Math.sin(angle) * outer}
              stroke={pal.ink}
              strokeWidth={3}
              strokeLinecap="round"
              opacity={0.55 * glow}
            />
          );
        })}
    </g>
  );
};

export const Hills: React.FC<{ pal: Palette; p: number }> = ({ pal, p }) => (
  <Pop p={p} delay={0.05} from={1}>
    <path
      d="M-20 900 C 150 830 260 892 400 858 C 560 818 660 880 820 846 C 930 824 1010 858 1100 840 L1100 930 L-20 930 Z"
      fill={pal.hillFar}
      stroke={pal.ink}
      strokeWidth={3}
      strokeLinejoin="round"
    />
    <path
      d="M-20 918 C 170 880 300 924 470 900 C 640 878 760 914 930 894 C 990 888 1050 900 1100 894 L1100 950 L-20 950 Z"
      fill={pal.hillNear}
      stroke={pal.ink}
      strokeWidth={3}
      strokeLinejoin="round"
    />
  </Pop>
);

export const Ground: React.FC<{ pal: Palette; p: number; t: number }> = ({
  pal,
  p,
  t,
}) => {
  const ticks = useMemo(() => {
    const rand = mulberry32(19);
    return Array.from({ length: 34 }, () => ({
      x: rand() * 1080,
      y: 940 + rand() * 150,
      h: 10 + rand() * 16,
      lean: (rand() - 0.5) * 10,
      phase: rand() * Math.PI * 2,
    }));
  }, []);

  return (
    <Pop p={p} delay={0.08} from={1}>
      <path
        d="M-20 920 C 280 906 760 906 1100 920 L1100 1500 L-20 1500 Z"
        fill={pal.ground}
      />
      <path
        d="M-20 1018 C 300 1006 700 1008 1100 1020 L1100 1500 L-20 1500 Z"
        fill={pal.groundDeep}
        opacity={0.5}
      />
      <path
        d="M-20 920 C 280 906 760 906 1100 920"
        fill="none"
        stroke={pal.ink}
        strokeWidth={3.5}
        strokeLinejoin="round"
      />
      {ticks.map((tick, index) => (
        <path
          key={index}
          d={`M ${tick.x} ${tick.y} C ${tick.x + tick.lean * 0.4} ${tick.y - tick.h * 0.5}, ${tick.x + tick.lean * 0.7} ${tick.y - tick.h * 0.8}, ${tick.x + tick.lean + Math.sin(t * 0.8 + tick.phase) * 2} ${tick.y - tick.h}`}
          fill="none"
          stroke={pal.ink}
          strokeWidth={2.6}
          strokeLinecap="round"
          opacity={0.4}
        />
      ))}
    </Pop>
  );
};

export const GardenWall: React.FC<{
  pal: Palette;
  p: number;
  x: number;
  y: number;
  s: number;
  mirror?: boolean;
}> = ({ pal, p, x, y, s, mirror = false }) => (
  <g transform={`translate(${x} ${y}) scale(${mirror ? -s : s} ${s})`}>
    <Pop p={p} delay={0.1}>
      <path
        d="M-150 0 L-150 -150 L-62 -150 L-62 -196 Q-62 -240 0 -268 Q62 -240 62 -196 L62 -150 L150 -150 L150 0 Z"
        fill={pal.paperDeep}
        stroke={pal.ink}
        strokeWidth={INK}
        strokeLinejoin="round"
      />
      <path
        d="M-50 0 L-50 -190 Q-50 -230 0 -256 Q50 -230 50 -190 L50 0 Z"
        fill={pal.paper}
        stroke={pal.ink}
        strokeWidth={3.2}
        strokeLinejoin="round"
      />
      <line x1="-150" y1="-112" x2="-64" y2="-112" stroke={pal.ink} strokeWidth={2.2} opacity={0.35} />
      <line x1="64" y1="-112" x2="150" y2="-112" stroke={pal.ink} strokeWidth={2.2} opacity={0.35} />
      <line x1="-150" y1="-156" x2="150" y2="-156" stroke={pal.ink} strokeWidth={3} opacity={0.5} />
      <line x1="-150" y1="-166" x2="150" y2="-166" stroke={pal.ink} strokeWidth={1.4} opacity={0.2} />
      {[-34, -66, -98, -130].map((brickY, row) => (
        <g key={brickY}>
          <line x1="-148" y1={brickY} x2="-66" y2={brickY} stroke={pal.ink} strokeWidth={1.2} opacity={0.14} />
          <line x1="66" y1={brickY} x2="148" y2={brickY} stroke={pal.ink} strokeWidth={1.2} opacity={0.14} />
          {[-120, -96, -76].map((brickX) => (
            <line
              key={brickX}
              x1={brickX + row * 8}
              y1={brickY}
              x2={brickX + row * 8}
              y2={brickY + 32}
              stroke={pal.ink}
              strokeWidth={1.2}
              opacity={0.12}
            />
          ))}
          {[82, 106, 128].map((brickX) => (
            <line
              key={brickX}
              x1={brickX - row * 6}
              y1={brickY}
              x2={brickX - row * 6}
              y2={brickY + 32}
              stroke={pal.ink}
              strokeWidth={1.2}
              opacity={0.12}
            />
          ))}
        </g>
      ))}
      <path
        d="M-44 0 L-44 -192 Q-44 -234 0 -262 Q44 -234 44 -192 L44 0"
        fill="none"
        stroke={pal.ink}
        strokeWidth={2}
        opacity={0.24}
      />
      <path
        d="M-150 0 L-150 -150 M150 0 L150 -150"
        stroke={pal.ink}
        strokeWidth={2}
        opacity={0.18}
      />
    </Pop>
  </g>
);

const cubicPoint = (
  t: number,
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number],
): [number, number] => {
  const mt = 1 - t;
  const a = mt * mt * mt;
  const b = 3 * mt * mt * t;
  const c = 3 * mt * t * t;
  const d = t * t * t;
  return [
    a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0],
    a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1],
  ];
};

export const Palm: React.FC<{
  pal: Palette;
  p: number;
  x: number;
  y: number;
  s: number;
  t: number;
  dates?: boolean;
  droop?: number;
}> = ({ pal, p, x, y, s, t, dates = false, droop = 0 }) => {
  const height = 340;
  const crownY = -height;

  const fronds = useMemo(() => {
    const rand = mulberry32(7);
    return Array.from({ length: 14 }, (_, index) => {
      const angle = -Math.PI * 0.98 + (index / 13) * Math.PI * 1.12;
      return {
        angle,
        length: 112 + rand() * 44,
        sag: droop * (30 + rand() * 46),
        phase: rand() * Math.PI * 2,
      };
    });
  }, [droop]);

  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Pop p={p} delay={0.12} from={0.9}>
        <path
          d={`M-13 0 C-9 ${-height * 0.34}, 4 ${-height * 0.68}, 1 ${crownY} L15 ${crownY} C19 ${-height * 0.68}, 7 ${-height * 0.34}, 13 0 Z`}
          fill={pal.wood}
          stroke={pal.ink}
          strokeWidth={INK}
          strokeLinejoin="round"
        />
        {Array.from({ length: 8 }, (_, index) => {
          const ringY = -22 - index * 38;
          return (
            <path
              key={index}
              d={`M ${-10 + index * 0.6} ${ringY} Q 2 ${ringY + 8} ${11 - index * 0.3} ${ringY}`}
              fill="none"
              stroke={pal.ink}
              strokeWidth={1.4}
              opacity={0.16}
            />
          );
        })}
        <ellipse
          cx="8"
          cy={crownY + 4}
          rx="18"
          ry="11"
          fill={pal.wood}
          stroke={pal.ink}
          strokeWidth={3}
        />
        <g transform={`translate(8 ${crownY})`}>
          {fronds.map((frond, index) => {
            const sway = Math.sin(t * 0.9 + frond.phase) * 0.015;
            const angle = frond.angle + sway;
            const tipX = Math.cos(angle) * frond.length;
            const tipY = Math.sin(angle) * frond.length * 0.9 + frond.sag;
            const p0: [number, number] = [0, 0];
            const p1: [number, number] = [
              Math.cos(angle - 0.3) * frond.length * 0.6,
              Math.sin(angle - 0.3) * frond.length * 0.45,
            ];
            const p2: [number, number] = [tipX * 0.8, tipY * 0.88];
            const p3: [number, number] = [tipX, tipY];
            const spine = `M 0 0 C ${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]} ${p3[0]} ${p3[1]}`;
            const leaflets = Array.from({ length: 10 }, (_, k) => {
              const tt = 0.08 + k * 0.088;
              const point = cubicPoint(tt, p0, p1, p2, p3);
              const next = cubicPoint(tt + 0.015, p0, p1, p2, p3);
              const dx = next[0] - point[0];
              const dy = next[1] - point[1];
              const len = Math.hypot(dx, dy) || 1;
              return {
                point,
                nx: -dy / len,
                ny: dx / len,
                size: (15 - k * 0.95) * (0.92 + (k % 2) * 0.18),
              };
            });
            return (
              <g key={index}>
                {leaflets.map((leaflet, k) => (
                  <g key={k}>
                    <line
                      x1={leaflet.point[0]}
                      y1={leaflet.point[1]}
                      x2={leaflet.point[0] + leaflet.nx * leaflet.size + 2}
                      y2={leaflet.point[1] + leaflet.ny * leaflet.size}
                      stroke={index % 2 === 0 ? pal.olive : pal.oliveLight}
                      strokeWidth={2.4}
                      strokeLinecap="round"
                      opacity="0.92"
                    />
                    <line
                      x1={leaflet.point[0]}
                      y1={leaflet.point[1]}
                      x2={leaflet.point[0] - leaflet.nx * leaflet.size - 2}
                      y2={leaflet.point[1] - leaflet.ny * leaflet.size}
                      stroke={index % 2 === 0 ? pal.oliveLight : pal.olive}
                      strokeWidth={2.2}
                      strokeLinecap="round"
                      opacity="0.86"
                    />
                  </g>
                ))}
                <path
                  d={spine}
                  fill="none"
                  stroke={pal.olive}
                  strokeWidth={3}
                  strokeLinecap="round"
                />
              </g>
            );
          })}
          {dates && (
            <g transform="translate(0 6)">
              <path
                d="M0 0 C 2 12 4 24 6 34"
                stroke={pal.ink}
                strokeWidth={3}
                fill="none"
                strokeLinecap="round"
              />
              {Array.from({ length: 12 }, (_, index) => (
                <ellipse
                  key={index}
                  cx={(index % 4) * 14 - 21}
                  cy={14 + Math.floor(index / 4) * 15}
                  rx="6.4"
                  ry="8.4"
                  fill={index % 3 === 0 ? pal.saffron : pal.date}
                  stroke={pal.ink}
                  strokeWidth={1.8}
                />
              ))}
            </g>
          )}
        </g>
      </Pop>
    </g>
  );
};

export const GrapesCluster: React.FC<{
  pal: Palette;
  p: number;
  x: number;
  y: number;
  s: number;
}> = ({ pal, p, x, y, s }) => {
  const uid = useId().replace(/:/g, "");
  const rows = [
    { y: 0, count: 1 },
    { y: 26, count: 2 },
    { y: 52, count: 3 },
    { y: 78, count: 4 },
    { y: 104, count: 3 },
    { y: 130, count: 2 },
    { y: 152, count: 1 },
  ];

  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <radialGradient id={`grape-${uid}`} cx="35%" cy="28%" r="80%">
          <stop offset="0%" stopColor={pal.grapeLight} />
          <stop offset="55%" stopColor={pal.grape} />
          <stop offset="100%" stopColor="#3d1f2c" />
        </radialGradient>
        <linearGradient id={`gleaf-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.oliveLight} />
          <stop offset="100%" stopColor={pal.olive} />
        </linearGradient>
      </defs>
      <Pop p={p} delay={0.18} from={0.86}>
        <path
          d="M0 -46 C 0 -34 2 -20 2 -6"
          fill="none"
          stroke={pal.ink}
          strokeWidth={4}
          strokeLinecap="round"
        />
        <path
          d="M0 -40 C 22 -62 56 -52 64 -30 C 42 -16 12 -22 0 -40 Z"
          fill={`url(#gleaf-${uid})`}
          stroke={pal.ink}
          strokeWidth={3.4}
          strokeLinejoin="round"
        />
        <path
          d="M4 -36 C 22 -46 44 -42 56 -30"
          fill="none"
          stroke={pal.ink}
          strokeWidth={2}
          opacity={0.5}
        />
        {rows.map((row, rowIndex) =>
          Array.from({ length: row.count }, (_, index) => {
            const cx = (index - (row.count - 1) / 2) * 29;
            return (
              <g key={`${rowIndex}-${index}`}>
                <circle
                  cx={cx}
                  cy={row.y}
                  r="14"
                  fill={`url(#grape-${uid})`}
                  stroke={pal.ink}
                  strokeWidth={2.6}
                />
                <circle cx={cx - 4} cy={row.y - 4} r="3" fill={pal.cream} opacity={0.55} />
              </g>
            );
          }),
        )}
      </Pop>
    </g>
  );
};

export const DatesCluster: React.FC<{
  pal: Palette;
  p: number;
  x: number;
  y: number;
  s: number;
}> = ({ pal, p, x, y, s }) => {
  const dates = useMemo(() => {
    const rand = mulberry32(51);
    return Array.from({ length: 16 }, (_, index) => ({
      x: ((index % 4) - 1.5) * 30 + (Math.floor(index / 4) % 2) * 12,
      y: Math.floor(index / 4) * 34 + rand() * 8,
      rot: (rand() - 0.5) * 30,
    }));
  }, []);

  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Pop p={p} delay={0.18} from={0.86}>
        <path
          d="M0 -120 C 0 -90 2 -60 4 -34"
          fill="none"
          stroke={pal.ink}
          strokeWidth={6}
          strokeLinecap="round"
        />
        {dates.map((date, index) => (
          <ellipse
            key={index}
            cx={date.x}
            cy={date.y}
            rx="12"
            ry="16"
            fill={index % 4 === 0 ? pal.date : pal.saffron}
            stroke={pal.ink}
            strokeWidth={2.6}
            transform={`rotate(${date.rot} ${date.x} ${date.y})`}
          />
        ))}
      </Pop>
    </g>
  );
};

export const WheatSheaf: React.FC<{
  pal: Palette;
  p: number;
  x: number;
  y: number;
  s: number;
  t?: number;
}> = ({ pal, p, x, y, s, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Pop p={p} delay={0.14} from={0.9}>
      {Array.from({ length: 8 }, (_, index) => {
        const base = (index - 3.5) * 17;
        const lean = (index - 3.5) * 5;
        const height = 152 - Math.abs(index - 3.5) * 11;
        return (
          <g
            key={index}
            transform={`rotate(${Math.sin(t * 1.35 + index * 0.85) * 1.8} ${base} 0)`}
          >
            <path
              d={`M ${base} 0 C ${base + lean * 0.3} ${-height * 0.5}, ${base + lean * 0.8} ${-height * 0.8}, ${base + lean} ${-height}`}
              fill="none"
              stroke={pal.ink}
              strokeWidth={3.2}
              strokeLinecap="round"
            />
            {Array.from({ length: 6 }, (_, grain) => (
              <ellipse
                key={grain}
                cx={base + lean + (grain % 2 === 0 ? -5 : 5)}
                cy={-height + 10 + grain * 9}
                rx="4.6"
                ry="7.2"
                fill={grain % 2 === 0 ? pal.saffronLight : pal.saffron}
                stroke={pal.ink}
                strokeWidth={1.7}
              />
            ))}
            <path
              d={`M ${base + lean} ${-height - 2} C ${base + lean - 5} ${-height - 10}, ${base + lean - 7} ${-height - 16}, ${base + lean - 8} ${-height - 22}`}
              fill="none"
              stroke={pal.ink}
              strokeWidth={1.8}
              strokeLinecap="round"
            />
            <path
              d={`M ${base + lean} ${-height - 2} C ${base + lean + 5} ${-height - 9}, ${base + lean + 7} ${-height - 15}, ${base + lean + 8} ${-height - 21}`}
              fill="none"
              stroke={pal.ink}
              strokeWidth={1.8}
              strokeLinecap="round"
            />
          </g>
        );
      })}
    </Pop>
  </g>
);

export const Basket: React.FC<{
  pal: Palette;
  p: number;
  x: number;
  y: number;
  s: number;
}> = ({ pal, p, x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Pop p={p} delay={0.14} from={0.88}>
      <g transform="translate(0 -6)">
        <circle cx="-58" cy="-30" r="30" fill={pal.grape} stroke={pal.ink} strokeWidth={3} />
        <circle cx="-20" cy="-44" r="26" fill={pal.terracotta} stroke={pal.ink} strokeWidth={3} />
        <circle cx="24" cy="-42" r="28" fill={pal.date} stroke={pal.ink} strokeWidth={3} />
        <circle cx="62" cy="-26" r="24" fill={pal.grapeLight} stroke={pal.ink} strokeWidth={3} />
        <path
          d="M-20 -68 C -8 -88 10 -88 20 -68"
          fill={pal.olive}
          stroke={pal.ink}
          strokeWidth={3}
          strokeLinejoin="round"
        />
      </g>
      <path
        d="M-110 0 C-100 82 -52 118 0 118 C52 118 100 82 110 0 Z"
        fill={pal.wood}
        stroke={pal.ink}
        strokeWidth={INK}
        strokeLinejoin="round"
      />
      <path
        d="M-110 0 C-40 20 40 20 110 0"
        fill="none"
        stroke={pal.ink}
        strokeWidth={3}
      />
      {Array.from({ length: 4 }, (_, index) => (
        <path
          key={index}
          d={`M ${-96 + index * 12} ${22 + index * 6} C ${-44 + index * 8} ${80 + index * 6}, ${34 + index * 4} ${84}, ${96 - index * 10} ${24 + index * 6}`}
          fill="none"
          stroke={pal.ink}
          strokeWidth={2.2}
          opacity={0.35}
        />
      ))}
    </Pop>
  </g>
);

export const CoinStacks: React.FC<{
  pal: Palette;
  p: number;
  x: number;
  y: number;
  s: number;
}> = ({ pal, p, x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[
      { dx: -110, count: 5 },
      { dx: 0, count: 7 },
      { dx: 110, count: 4 },
    ].map((stack, stackIndex) => (
      <Pop key={stack.dx} p={p} delay={0.14 + stackIndex * 0.08} from={0.9}>
        <g transform={`translate(${stack.dx} 0)`}>
          {Array.from({ length: stack.count }, (_, index) => (
            <g key={index}>
              <ellipse
                cx="0"
                cy={-index * 18}
                rx="46"
                ry="15"
                fill={index % 2 === 0 ? pal.saffron : pal.saffronLight}
                stroke={pal.ink}
                strokeWidth={2.8}
              />
              <circle cx="0" cy={-index * 18} r="4" fill={pal.ink} opacity={0.35} />
            </g>
          ))}
        </g>
      </Pop>
    ))}
  </g>
);

export type Pose = "stand" | "point" | "chest" | "head" | "walk";

export const Figure: React.FC<{
  pal: Palette;
  p: number;
  x: number;
  y: number;
  s: number;
  robe?: string;
  pose?: Pose;
  flip?: boolean;
  delay?: number;
}> = ({ pal, p, x, y, s, robe = pal.teal, pose = "stand", flip = false, delay = 0.1 }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <Pop p={p} delay={delay} from={0.9}>
      <path
        d="M-26 -150 C-36 -120 -44 -62 -50 0 Q-26 10 0 10 Q26 10 50 0 C44 -62 36 -120 26 -150 Z"
        fill={robe}
        stroke={pal.ink}
        strokeWidth={INK}
        strokeLinejoin="round"
      />
      <circle cx="0" cy="-176" r="21" fill={pal.skin} stroke={pal.ink} strokeWidth={INK} />
      <path d="M-7 -156 L7 -156" stroke={pal.ink} strokeWidth={4} />

      {pose === "stand" && (
        <>
          <path
            d="M-24 -138 C-36 -116 -40 -92 -38 -68"
            fill="none"
            stroke={pal.ink}
            strokeWidth={22}
            strokeLinecap="round"
          />
          <path
            d="M-24 -138 C-36 -116 -40 -92 -38 -68"
            fill="none"
            stroke={robe}
            strokeWidth={14}
            strokeLinecap="round"
          />
          <path
            d="M24 -138 C36 -116 40 -92 38 -68"
            fill="none"
            stroke={pal.ink}
            strokeWidth={22}
            strokeLinecap="round"
          />
          <path
            d="M24 -138 C36 -116 40 -92 38 -68"
            fill="none"
            stroke={robe}
            strokeWidth={14}
            strokeLinecap="round"
          />
        </>
      )}

      {pose === "point" && (
        <>
          <path
            d="M24 -136 C42 -126 58 -118 68 -112"
            fill="none"
            stroke={pal.ink}
            strokeWidth={22}
            strokeLinecap="round"
          />
          <path
            d="M24 -136 C42 -126 58 -118 68 -112"
            fill="none"
            stroke={robe}
            strokeWidth={14}
            strokeLinecap="round"
          />
          <circle cx="74" cy="-110" r="9" fill={pal.skin} stroke={pal.ink} strokeWidth={3} />
          <path
            d="M-24 -138 C-34 -118 -36 -96 -34 -76"
            fill="none"
            stroke={pal.ink}
            strokeWidth={22}
            strokeLinecap="round"
          />
          <path
            d="M-24 -138 C-34 -118 -36 -96 -34 -76"
            fill="none"
            stroke={robe}
            strokeWidth={14}
            strokeLinecap="round"
          />
        </>
      )}

      {pose === "chest" && (
        <>
          <path
            d="M-22 -138 C-8 -126 4 -120 12 -112"
            fill="none"
            stroke={pal.ink}
            strokeWidth={22}
            strokeLinecap="round"
          />
          <path
            d="M-22 -138 C-8 -126 4 -120 12 -112"
            fill="none"
            stroke={robe}
            strokeWidth={14}
            strokeLinecap="round"
          />
          <circle cx="16" cy="-110" r="9" fill={pal.skin} stroke={pal.ink} strokeWidth={3} />
          <path
            d="M24 -138 C34 -118 36 -98 34 -78"
            fill="none"
            stroke={pal.ink}
            strokeWidth={22}
            strokeLinecap="round"
          />
          <path
            d="M24 -138 C34 -118 36 -98 34 -78"
            fill="none"
            stroke={robe}
            strokeWidth={14}
            strokeLinecap="round"
          />
        </>
      )}

      {pose === "head" && (
        <>
          <path
            d="M22 -138 C40 -148 36 -170 18 -178"
            fill="none"
            stroke={pal.ink}
            strokeWidth={22}
            strokeLinecap="round"
          />
          <path
            d="M22 -138 C40 -148 36 -170 18 -178"
            fill="none"
            stroke={robe}
            strokeWidth={14}
            strokeLinecap="round"
          />
          <circle cx="14" cy="-180" r="9" fill={pal.skin} stroke={pal.ink} strokeWidth={3} />
          <path
            d="M-24 -138 C-34 -118 -36 -96 -34 -76"
            fill="none"
            stroke={pal.ink}
            strokeWidth={22}
            strokeLinecap="round"
          />
          <path
            d="M-24 -138 C-34 -118 -36 -96 -34 -76"
            fill="none"
            stroke={robe}
            strokeWidth={14}
            strokeLinecap="round"
          />
        </>
      )}

      {pose === "walk" && (
        <>
          <path
            d="M-24 -138 C-40 -112 -42 -86 -40 -60"
            fill="none"
            stroke={pal.ink}
            strokeWidth={22}
            strokeLinecap="round"
          />
          <path
            d="M-24 -138 C-40 -112 -42 -86 -40 -60"
            fill="none"
            stroke={robe}
            strokeWidth={14}
            strokeLinecap="round"
          />
          <path
            d="M24 -138 C48 -132 62 -124 70 -118"
            fill="none"
            stroke={pal.ink}
            strokeWidth={22}
            strokeLinecap="round"
          />
          <path
            d="M24 -138 C48 -132 62 -124 70 -118"
            fill="none"
            stroke={robe}
            strokeWidth={14}
            strokeLinecap="round"
          />
        </>
      )}
    </Pop>
  </g>
);

export const Hands: React.FC<{
  pal: Palette;
  p: number;
  x: number;
  y: number;
  s: number;
  t: number;
}> = ({ pal, p, x, y, s, t }) => {
  const wobble = Math.sin(t * 1.4) * 3;

  const hand = (dx: number, tilt: number, tone: string) => (
    <g transform={`translate(${dx} 0) rotate(${tilt})`}>
      <path
        d="M-30 40 L-30 360 Q-30 382 0 382 Q30 382 30 360 L30 40 Z"
        fill={tone}
        stroke={pal.ink}
        strokeWidth={INK}
        strokeLinejoin="round"
      />
      <path
        d="M-52 52 C-64 24 -58 -14 -34 -28 L34 -28 C58 -14 64 24 52 52 Z"
        fill={tone}
        stroke={pal.ink}
        strokeWidth={INK}
        strokeLinejoin="round"
      />
      {[-44, -20, 4, 28].map((fx, index) => (
        <g key={fx} transform={`rotate(${(index - 1.5) * 5} ${fx + 9} -28`}>
          <rect
            x={fx}
            y={-128 - (index === 1 || index === 2 ? 10 : 0)}
            width="19"
            height={110 + (index === 1 || index === 2 ? 10 : 0)}
            rx="9.5"
            fill={tone}
            stroke={pal.ink}
            strokeWidth={3.4}
          />
        </g>
      ))}
      <g transform="rotate(-40 -56 10)">
        <rect x="-68" y="-58" width="23" height="92" rx="11.5" fill={tone} stroke={pal.ink} strokeWidth={3.4} />
      </g>
    </g>
  );

  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Pop p={p} delay={0.12} from={0.88}>
        <circle cy="40" r="300" fill={pal.sunGlow} opacity={0.22} />
        {hand(-72, -4 + wobble, pal.skin)}
        {hand(72, 4 - wobble, pal.skinDeep)}
      </Pop>
    </g>
  );
};

export const Drop: React.FC<{
  pal: Palette;
  p: number;
  x: number;
  y: number;
  s: number;
  t: number;
}> = ({ pal, p, x, y, s, t }) => {
  const bob = Math.sin(t * 1.1) * 6;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      <Pop p={p} delay={0.12} from={0.86}>
        <circle r="190" fill={pal.sunGlow} opacity={0.28} />
        <path
          d="M0 -150 C 58 -70 84 -10 84 40 A 84 84 0 0 1 -84 40 C -84 -10 -58 -70 0 -150 Z"
          fill={pal.water}
          stroke={pal.ink}
          strokeWidth={INK}
          strokeLinejoin="round"
        />
        <path
          d="M-28 26 C -34 46 -26 66 -8 74"
          fill="none"
          stroke={pal.cream}
          strokeWidth={7}
          strokeLinecap="round"
          opacity={0.8}
        />
      </Pop>
    </g>
  );
};

export const CelestialRings: React.FC<{
  pal: Palette;
  p: number;
  x: number;
  y: number;
  s: number;
  t: number;
}> = ({ pal, p, x, y, s, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[
      { r: 115, speed: 7, dash: "12 16" },
      { r: 175, speed: -4, dash: "8 20" },
      { r: 235, speed: 3, dash: "16 24" },
    ].map((ring, index) => (
      <g key={index} transform={`rotate(${t * ring.speed})`}>
        <Pop p={p} delay={0.1 + index * 0.08} from={1}>
          <circle
            r={ring.r}
            fill="none"
            stroke={pal.ink}
            strokeWidth={index === 1 ? 2.6 : 3.4}
            strokeDasharray={ring.dash}
            opacity={0.5}
          />
          <circle
            cx={ring.r}
            cy="0"
            r={index === 0 ? 6 : 5}
            fill={pal.saffron}
            stroke={pal.ink}
            strokeWidth={2}
          />
        </Pop>
      </g>
    ))}
    {Array.from({ length: 12 }, (_, index) => {
      const angle = (index / 12) * Math.PI * 2 + t * 0.04;
      const radius = 268;
      return (
        <circle
          key={index}
          cx={Math.cos(angle) * radius}
          cy={Math.sin(angle) * radius}
          r={index % 3 === 0 ? 4 : 2.6}
          fill={pal.ink}
          opacity={0.38}
        />
      );
    })}
  </g>
);

export const DustForm: React.FC<{
  pal: Palette;
  p: number;
  x: number;
  y: number;
  s: number;
  t: number;
}> = ({ pal, p, x, y, s, t }) => {
  const particles = useMemo(() => {
    const rand = mulberry32(77);
    return Array.from({ length: 64 }, () => {
      const angle = rand() * Math.PI * 2;
      const radius = 180 + rand() * 200;
      const ty = -10 - rand() * 230;
      const width = 26 + (1 - Math.abs(ty) / 240) * 40;
      return {
        sx: Math.cos(angle) * radius,
        sy: Math.sin(angle) * radius * 0.7,
        tx: (rand() - 0.5) * width * 2,
        ty,
        r: 2.4 + rand() * 4,
        delay: rand() * 0.4,
      };
    });
  }, []);

  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Pop p={p} delay={0.1} from={0.9}>
        <g opacity={0.5}>
          <path
            d="M-26 -150 C-36 -120 -44 -62 -50 0 Q-26 10 0 10 Q26 10 50 0 C44 -62 36 -120 26 -150 Z"
            fill="none"
            stroke={pal.ink}
            strokeWidth={3}
          />
          <circle cx="0" cy="-176" r="21" fill="none" stroke={pal.ink} strokeWidth={3} />
        </g>
      </Pop>
      {particles.map((particle, index) => {
        const local = clamp01((p - particle.delay) / 0.7);
        const eased = 1 - Math.pow(1 - local, 3);
        const px = particle.sx + (particle.tx - particle.sx) * eased;
        const py =
          particle.sy +
          (particle.ty - particle.sy) * eased +
          Math.sin(t * 1.3 + index) * 4 * (1 - eased);
        return (
          <circle
            key={index}
            cx={px}
            cy={py}
            r={particle.r * (1 - eased * 0.3)}
            fill={index % 4 === 0 ? pal.saffron : pal.inkSoft}
            opacity={(0.75 - eased * 0.2) * local}
          />
        );
      })}
    </g>
  );
};

export const Rain: React.FC<{ pal: Palette; p: number; t: number; intensity: number }> = ({
  pal,
  p,
  t,
  intensity,
}) => {
  const drops = useMemo(() => {
    const rand = mulberry32(91);
    return Array.from({ length: 70 }, () => ({
      x: rand() * 1180 - 50,
      y: rand() * 1000,
      len: 22 + rand() * 30,
      speed: 520 + rand() * 420,
      o: 0.2 + rand() * 0.35,
    }));
  }, []);

  return (
    <g opacity={intensity * p}>
      {drops.map((drop, index) => {
        const y = ((drop.y + t * drop.speed) % 1100) - 60;
        const x = drop.x + y * 0.12;
        return (
          <line
            key={index}
            x1={x}
            y1={y}
            x2={x - 6}
            y2={y + drop.len}
            stroke={pal.ink}
            strokeWidth={2.2}
            strokeLinecap="round"
            opacity={drop.o}
          />
        );
      })}
    </g>
  );
};

export const Lightning: React.FC<{ pal: Palette; p: number; t: number }> = ({
  pal,
  p,
  t,
}) => {
  const flash = Math.max(
    0,
    Math.sin(t * 3.1) + Math.sin(t * 7.3) - 1.7,
  );
  if (flash <= 0) return null;

  return (
    <g opacity={Math.min(0.9, flash * 0.7) * p}>
      <path
        d="M 620 120 L 586 300 L 626 296 L 574 470"
        fill="none"
        stroke={pal.saffron}
        strokeWidth={6}
        strokeLinejoin="round"
      />
      <path
        d="M 620 120 L 586 300 L 626 296 L 574 470"
        fill="none"
        stroke={pal.ink}
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </g>
  );
};

export const Cracks: React.FC<{ pal: Palette; p: number }> = ({ pal, p }) => {
  const cracks = useMemo(() => {
    const rand = mulberry32(101);
    return Array.from({ length: 8 }, () => {
      const x = 120 + rand() * 840;
      const y = 960 + rand() * 120;
      return `M ${x} ${y} L ${x + (rand() - 0.5) * 80} ${y + 34} L ${x + (rand() - 0.5) * 130} ${y + 66}`;
    });
  }, []);

  return (
    <Pop p={p} delay={0.18} from={1}>
      {cracks.map((crack, index) => (
        <path
          key={index}
          d={crack}
          fill="none"
          stroke={pal.ink}
          strokeWidth={3}
          strokeLinecap="round"
          opacity={0.55}
        />
      ))}
    </Pop>
  );
};

export const Clock: React.FC<{
  pal: Palette;
  x: number;
  y: number;
  s: number;
  t: number;
  intensity: number;
}> = ({ pal, x, y, s, t, intensity }) => {
  if (intensity <= 0.01) return null;

  const second = Math.floor(t) % 60;
  const minuteAngle = 60 + t * 0.05;
  const hourAngle = 300 + t * 0.008;

  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={clamp01(intensity)}>
      <circle r="118" fill={pal.sunGlow} opacity="0.12" />
      <circle r="100" fill="none" stroke={pal.ink} strokeWidth="1.4" opacity="0.25" strokeDasharray="2 8" />
      <circle r="92" fill={pal.paper} stroke={pal.ink} strokeWidth="5" />
      <circle r="81" fill="none" stroke={pal.ink} strokeWidth="1.6" opacity="0.35" />
      {Array.from({ length: 12 }, (_, index) => {
        const angle = (index / 12) * Math.PI * 2 - Math.PI / 2;
        const major = index % 3 === 0;
        return (
          <line
            key={index}
            x1={Math.cos(angle) * (major ? 64 : 70)}
            y1={Math.sin(angle) * (major ? 64 : 70)}
            x2={Math.cos(angle) * 78}
            y2={Math.sin(angle) * 78}
            stroke={pal.ink}
            strokeWidth={major ? 5 : 2.4}
            strokeLinecap="round"
          />
        );
      })}
      {[
        { n: "١٢", angle: -Math.PI / 2 },
        { n: "٣", angle: 0 },
        { n: "٦", angle: Math.PI / 2 },
        { n: "٩", angle: Math.PI },
      ].map((numeral) => (
        <text
          key={numeral.n}
          x={Math.cos(numeral.angle) * 48}
          y={Math.sin(numeral.angle) * 48}
          textAnchor="middle"
          dominantBaseline="central"
          fontFamily="'Cairo', sans-serif"
          fontSize="17"
          fontWeight="600"
          fill={pal.ink}
        >
          {numeral.n}
        </text>
      ))}
      <g transform={`rotate(${hourAngle})`}>
        <rect x="-4.5" y="-44" width="9" height="50" rx="4.5" fill={pal.ink} />
      </g>
      <g transform={`rotate(${minuteAngle})`}>
        <rect x="-3" y="-66" width="6" height="72" rx="3" fill={pal.ink} />
      </g>
      <g transform={`rotate(${second * 6})`}>
        <rect x="-1.3" y="-72" width="2.6" height="84" rx="1.3" fill={pal.terracotta} />
        <circle cx="0" cy="-72" r="3.4" fill={pal.terracotta} />
      </g>
      <circle r="6.5" fill={pal.terracotta} stroke={pal.ink} strokeWidth="2" />
    </g>
  );
};

export const River: React.FC<{
  pal: Palette;
  t: number;
  level?: number;
  dry?: boolean;
}> = ({ pal, t, level = 1, dry = false }) => {
  const uid = useId().replace(/:/g, "");
  const l = dry ? 0.08 : clamp01(level);
  if (l <= 0.01) return null;

  const top = 14 + 22 * l;
  const bottom = 60 + 190 * l;
  const shape = `M ${540 - top} 820
    C ${540 - top * 1.3} 920, ${540 - bottom * 0.52} 1050, ${540 - bottom} 1200
    L ${540 + bottom} 1200
    C ${540 + bottom * 0.52} 1050, ${540 + top * 1.3} 920, ${540 + top} 820 Z`;

  return (
    <g>
      <defs>
        <linearGradient id={`riverfill-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={pal.water} />
          <stop offset="100%" stopColor={pal.waterDeep} />
        </linearGradient>
      </defs>
      <path
        d={shape}
        fill={dry ? pal.groundDeep : `url(#riverfill-${uid})`}
        stroke={pal.ink}
        strokeWidth={3.2}
        strokeLinejoin="round"
        opacity={0.35 + 0.45 * l}
      />
      {!dry && (
        <>
          <path
            d={`M ${540 - top * 0.4} 835 C ${540 - top * 0.7} 920, ${540 - bottom * 0.3} 1050, ${540 - bottom * 0.45} 1190`}
            fill="none"
            stroke={pal.cream}
            strokeWidth={4}
            strokeLinecap="round"
            strokeDasharray="30 46"
            strokeDashoffset={-(t * 55) % 76}
            opacity={0.45}
          />
          <path
            d={`M ${540 + top * 0.25} 835 C ${540 + top * 0.5} 920, ${540 + bottom * 0.2} 1050, ${540 + bottom * 0.3} 1190`}
            fill="none"
            stroke={pal.cream}
            strokeWidth={3}
            strokeLinecap="round"
            strokeDasharray="16 50"
            strokeDashoffset={-(t * 40) % 66}
            opacity={0.35}
          />
        </>
      )}
    </g>
  );
};
