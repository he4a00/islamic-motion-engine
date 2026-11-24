import React from "react";
import { random } from "remotion";
import type { PropProps } from "./types";

/**
 * Babylonian stone-carver's workbench with unfinished basalt idol,
 * iron chisel, wooden mallet, and stone dust chips (Surah Maryam 19:45-46).
 */
export const BabylonianIdolWorkbench: React.FC<PropProps & { seed?: number }> = ({
  x,
  y,
  scale = 1,
  t = 0,
  seed = 32,
}) => {
  const dustDrift = Math.sin(t * 2.1 + seed) * 2.5;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Contact shadow */}
      <ellipse cx={0} cy={14} rx={118} ry={18} fill="#090604" opacity={0.55} />

      {/* Heavy timber & mud-brick legs */}
      <path d="M-92 -42 L-72 -42 L-76 12 L-96 12 Z" fill="#3b2314" stroke="#1e1108" strokeWidth={2} />
      <path d="M72 -42 L92 -42 L96 12 L76 12 Z" fill="#2c190d" stroke="#1e1108" strokeWidth={2} />

      {/* Thick carved cedar tabletop */}
      <path
        d="M-108 -56 L108 -56 L116 -38 L-116 -38 Z"
        fill="#5c361e"
        stroke="#27150a"
        strokeWidth={2.2}
      />
      <path d="M-108 -56 L108 -56 L104 -49 L-104 -49 Z" fill="#85512d" opacity={0.7} />

      {/* Half-carved stone idol emerging from rough basalt block */}
      <path
        d="M-38 -56 L-34 -94 L-24 -102 L-20 -132 Q-26 -146 -18 -154 Q-8 -144 0 -146 Q8 -144 18 -154 Q26 -146 20 -132 L24 -102 L34 -94 L38 -56 Z"
        fill="#334155"
        stroke="#0f172a"
        strokeWidth={2.2}
      />
      {/* Lit carved stone facet & chisel grooves */}
      <path
        d="M-30 -58 L-27 -92 L-18 -100 L-16 -128 Q-6 -140 2 -136 L2 -58 Z"
        fill="#475569"
        opacity={0.7}
      />
      <ellipse cx={-6} cy={-124} rx={2.6} ry={1.7} fill="#0f172a" />
      <ellipse cx={6} cy={-124} rx={2.6} ry={1.7} fill="#0f172a" />
      <path d="M-14 -92 L14 -92 M-10 -78 L10 -78" stroke="#1e293b" strokeWidth={2.8} strokeLinecap="round" />

      {/* Smaller finished terracotta idol figurine on the left of the bench */}
      <g transform="translate(-82, -56)">
        <path
          d="M-12 0 L-10 -34 Q-12 -46 0 -48 Q12 -46 10 -34 L12 0 Z"
          fill="#9a3412"
          stroke="#431407"
          strokeWidth={1.8}
        />
        <path d="M-7 -38 L-11 -46 M7 -38 L11 -46" stroke="#c2410c" strokeWidth={2.2} strokeLinecap="round" />
        <circle cx={-3} cy={-35} r={1.4} fill="#270e05" />
        <circle cx={3} cy={-35} r={1.4} fill="#270e05" />
      </g>

      {/* Iron chisel & wooden mallet */}
      <g transform="translate(56, -58) rotate(-14)">
        <rect x={-4} y={-28} width={8} height={28} rx={2} fill="#64748b" stroke="#1e293b" strokeWidth={1.5} />
        <path d="M-5 0 L5 0 L0 10 Z" fill="#94a3b8" />
      </g>
      <g transform="translate(-62, -55) rotate(18)">
        <rect x={-3} y={-24} width={6} height={26} rx={2} fill="#78350f" />
        <rect x={-14} y={-34} width={28} height={14} rx={3} fill="#92400e" stroke="#451a03" strokeWidth={1.5} />
      </g>

      {/* Stone dust chips */}
      {[0, 1, 2, 3, 4].map((i) => {
        const cx = -42 + i * 22 + (random(seed + i) - 0.5) * 10;
        const cy = -52 + (i % 2) * 3;
        return <circle key={i} cx={cx + dustDrift * 0.15} cy={cy} r={2.2} fill="#94a3b8" opacity={0.75} />;
      })}
    </g>
  );
};

/**
 * Stepped Mesopotamian basalt idol plinth with carved relief & ominous idol.
 */
export const BabylonianIdolPlinth: React.FC<PropProps & { seed?: number }> = ({
  x,
  y,
  scale = 1,
  seed = 19,
}) => {
  const hueShift = random(seed) > 0.5 ? "#334155" : "#3f3f46";
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={12} rx={68} ry={13} fill="#070504" opacity={0.52} />
      {/* Stepped mud-brick & basalt pedestal */}
      <rect x={-56} y={-14} width={112} height={22} rx={2} fill="#44403c" stroke="#1c1917" strokeWidth={2} />
      <rect x={-44} y={-46} width={88} height={34} rx={2} fill="#57534e" stroke="#1c1917" strokeWidth={2} />
      <rect x={-36} y={-56} width={72} height={12} rx={2} fill="#78716c" stroke="#1c1917" strokeWidth={1.8} />

      {/* Carved stone idol */}
      <path
        d="M-24 -56 L-20 -138 Q-24 -168 0 -176 Q24 -168 20 -138 L24 -56 Z"
        fill={hueShift}
        stroke="#0f172a"
        strokeWidth={2.4}
      />
      {/* Rim highlight */}
      <path
        d="M-18 -60 L-15 -134 Q-16 -160 -2 -168"
        fill="none"
        stroke="#94a3b8"
        strokeWidth={2.2}
        opacity={0.45}
      />
      {/* Stylized horned crown */}
      <path
        d="M-20 -152 Q-34 -168 -24 -182 Q-12 -168 0 -174 Q12 -168 24 -182 Q34 -168 20 -152"
        fill="#475569"
        stroke="#0f172a"
        strokeWidth={2}
      />
      {/* Hollow stone eyes */}
      <ellipse cx={-7} cy={-144} rx={3.2} ry={2} fill="#0f172a" />
      <ellipse cx={7} cy={-144} rx={3.2} ry={2} fill="#0f172a" />
    </g>
  );
};

/**
 * Jagged limestone rock for Azar's stoning threat (19:46).
 */
export const ThreateningStone: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  t = 0,
}) => {
  const tremor = Math.sin(t * 14) * 1.6;
  return (
    <g transform={`translate(${x + tremor}, ${y}) scale(${scale})`}>
      <ellipse cx={0} cy={18} rx={22} ry={6} fill="#090604" opacity={0.35} />
      <path
        d="M-18 4 L-22 -10 L-8 -22 L12 -18 L22 -4 L14 12 L-6 14 Z"
        fill="#78716c"
        stroke="#292524"
        strokeWidth={2}
      />
      <path d="M-14 -8 L-6 -18 L8 -14 L2 -2 Z" fill="#a8a29e" opacity={0.65} />
      <path d="M-4 0 L12 -4 L10 9 L-4 10 Z" fill="#44403c" opacity={0.7} />
    </g>
  );
};

/**
 * Ascending golden Noor ribbons & radiant light-motes representing
 * prophetic lineage and lasting honorable mention (19:49-50).
 */
export const PropheticLineageNoor: React.FC<PropProps & { seed?: number }> = ({
  x,
  y,
  scale = 1,
  t = 0,
  seed = 50,
}) => {
  const pulse = 0.78 + 0.22 * Math.sin(t * 2.6);
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} pointerEvents="none">
      {/* Soft radial aura */}
      <ellipse cx={0} cy={-120} rx={260} ry={180} fill="#fef08a" opacity={0.14 * pulse} />
      <ellipse cx={0} cy={-140} rx={170} ry={120} fill="#fde047" opacity={0.16 * pulse} />

      {/* Ascending golden Noor ribbons */}
      {[-1, 0, 1].map((lane) => {
        const drift = Math.sin(t * 1.4 + lane * 1.8) * 16;
        return (
          <path
            key={lane}
            d={`M${lane * 95} 40 Q${lane * 115 + drift} -110 ${lane * 70 - drift * 0.5} -260 T${lane * 45} -460`}
            fill="none"
            stroke="#fef08a"
            strokeWidth={lane === 0 ? 5.5 : 3.2}
            strokeLinecap="round"
            opacity={(lane === 0 ? 0.52 : 0.34) * pulse}
          />
        );
      })}

      {/* Rising light motes */}
      {Array.from({ length: 14 }).map((_, i) => {
        const rx = (random(seed + i * 3) - 0.5) * 440;
        const speed = 36 + random(seed + i * 7) * 42;
        const ry = 30 - ((t * speed + i * 38) % 440);
        const r = 2.5 + random(seed + i * 11) * 3.5;
        return (
          <circle
            key={i}
            cx={rx + Math.sin(t * 1.5 + i) * 8}
            cy={ry}
            r={r}
            fill="#fef9c3"
            opacity={0.55 * pulse}
          />
        );
      })}
    </g>
  );
};
