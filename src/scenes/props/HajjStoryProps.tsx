import React, { useId } from "react";
import type { PropProps } from "./types";

/**
 * Precarious, crumbling sandstone cliff promontory jutting over a deep misty abyss (Al-Hajj 22:11).
 */
export const CliffEdgeLedgeProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const tremor = Math.sin(t * 10) * 1.4;
  const fall1 = (t * 42) % 95;
  const fall2 = ((t + 0.55) * 36) % 95;
  const fall3 = ((t + 1.1) * 48) % 95;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`cel-abyss-${uid}`} x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#07050a" stopOpacity={0.94} />
          <stop offset="65%" stopColor="#0f0c14" stopOpacity={0.85} />
          <stop offset="100%" stopColor="#1b1622" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`cel-rock-${uid}`} x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0%" stopColor="#b45309" />
          <stop offset="38%" stopColor="#78350f" />
          <stop offset="76%" stopColor="#451a03" />
          <stop offset="100%" stopColor="#1c0a02" />
        </linearGradient>
        <linearGradient id={`cel-under-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#291206" />
          <stop offset="100%" stopColor="#090508" />
        </linearGradient>
        <linearGradient id={`cel-rim-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity={0.55} />
          <stop offset="75%" stopColor="#f59e0b" stopOpacity={0.85} />
          <stop offset="100%" stopColor="#fde68a" stopOpacity={0.95} />
        </linearGradient>
      </defs>

      {/* Deep chasm abyss void under and right of the promontory */}
      <path
        d="M -230 16 C -110 26 40 12 165 8 C 235 4 295 36 310 155 C 245 215 110 245 -80 225 C -195 210 -245 140 -230 16 Z"
        fill={`url(#cel-abyss-${uid})`}
      />

      {/* Receding lower cliff wall strata */}
      <path
        d="M -230 42 C -140 58 -55 48 25 68 C 18 118 4 172 -42 205 L -230 185 Z"
        fill={`url(#cel-under-${uid})`}
        stroke="#0f0704"
        strokeWidth={2}
      />

      {/* Pass 1: Main overhanging stratified sandstone ledge */}
      <path
        d={`M -235 -2
            C -175 -6 -110 -4 -45 -3
            C 28 -2 95 -7 148 ${-5 + tremor}
            C 164 ${-4 + tremor} 174 ${5 + tremor} 166 ${18 + tremor}
            C 155 ${34 + tremor} 138 42 122 52
            C 102 65 78 58 55 72
            C 25 90 -8 76 -48 92
            C -105 114 -165 88 -235 96 Z`}
        fill={`url(#cel-rock-${uid})`}
        stroke="#1c0a02"
        strokeWidth={3}
        strokeLinejoin="round"
      />

      {/* Pass 2: Deep underside shadow & stratified geological bands */}
      <path
        d={`M -228 32
            C -160 28 -90 42 -20 35
            C 38 30 92 24 146 ${22 + tremor}
            L 122 52
            C 102 65 78 58 55 72
            C 25 90 -8 76 -48 92
            C -105 114 -165 88 -235 96 Z`}
        fill="#190903"
        opacity={0.62}
      />
      <path
        d="M -215 16 C -130 12 -35 20 55 15 C 95 13 128 11 154 14"
        fill="none"
        stroke="#2a1106"
        strokeWidth={2.4}
        opacity={0.75}
      />
      <path
        d="M -195 50 C -115 44 -45 55 32 45 C 68 40 96 36 124 34"
        fill="none"
        stroke="#0c0402"
        strokeWidth={2}
        opacity={0.8}
      />

      {/* Pass 3: Sunlit/lightning beveled top edge highlight */}
      <path
        d={`M -230 -1
            C -165 -5 -95 -3 -30 -2
            C 38 -1 98 -6 147 ${-4 + tremor}
            C 158 ${-3 + tremor} 164 ${2 + tremor} 162 ${9 + tremor}`}
        fill="none"
        stroke={`url(#cel-rim-${uid})`}
        strokeWidth={3.5}
        strokeLinecap="round"
      />

      {/* Deep splitting fracture fissures near the crumbling tip */}
      <path
        d={`M 96 -2 C 90 12 82 22 88 38 C 92 48 86 58 80 65
            M 124 -3 C 118 8 122 18 114 30
            M 62 0 C 56 14 48 26 54 44`}
        fill="none"
        stroke="#090301"
        strokeWidth={2.5}
        strokeLinecap="round"
      />

      {/* Loose detaching stone slab at the very tip */}
      <path
        d={`M 146 ${-2 + tremor * 1.4} C 166 ${-4 + tremor * 1.4} 178 ${8 + tremor * 1.4} 168 ${24 + tremor * 1.4} C 156 ${28 + tremor * 1.4} 144 ${18 + tremor * 1.4} 146 ${-2 + tremor * 1.4} Z`}
        fill="#78350f"
        stroke="#1c0a02"
        strokeWidth={2}
      />

      {/* Animated tumbling pebbles & dust falling into the abyss */}
      <g opacity={Math.max(0, 1 - fall1 / 95)}>
        <path
          d={`M ${158 + fall1 * 0.18} ${26 + fall1} l 7 3 l -3 7 l -7 -3 z`}
          fill="#92400e"
          stroke="#1c0a02"
          strokeWidth={1.2}
        />
      </g>
      <g opacity={Math.max(0, 1 - fall2 / 95)}>
        <path
          d={`M ${136 + fall2 * 0.12} ${42 + fall2} l 5 2 l -2 5 l -5 -2 z`}
          fill="#78350f"
          stroke="#1c0a02"
          strokeWidth={1}
        />
      </g>
      <g opacity={Math.max(0, 1 - fall3 / 95)}>
        <circle cx={170 + fall3 * 0.22} cy={18 + fall3} r={2.8} fill="#b45309" />
      </g>

      {/* Rising chasm mist wisps */}
      <path
        d={`M 95 110 C 145 ${96 + Math.sin(t * 2.2) * 5} 205 118 255 102`}
        fill="none"
        stroke="#94a3b8"
        strokeWidth={8}
        strokeLinecap="round"
        opacity={0.1}
      />
    </g>
  );
};

/**
 * Abundant golden wheat sheaves and an ornate overflowing orchard platter (Al-Hajj 22:11).
 */
export const ProsperityHarvestProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const uid = useId().replace(/:/g, "");
  const sway = Math.sin(t * 2.1) * 3.5;

  const stalks = [
    { bx: -26, tx: -62, ty: -102, tilt: -26 },
    { bx: -20, tx: -46, ty: -124, tilt: -17 },
    { bx: -14, tx: -28, ty: -136, tilt: -9 },
    { bx: -8, tx: -10, ty: -142, tilt: -2 },
    { bx: -2, tx: 10, ty: -134, tilt: 8 },
    { bx: 4, tx: 28, ty: -122, tilt: 16 },
    { bx: 10, tx: 46, ty: -104, tilt: 25 },
  ];

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`ph-gold-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="48%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        <linearGradient id={`ph-bowl-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="45%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
      </defs>

      {/* Ground contact shadow */}
      <ellipse cx={6} cy={4} rx={82} ry={13} fill="#000" opacity={0.28} />

      {/* Natural curving wheat stalks with curling leaves */}
      {stalks.map((s, idx) => {
        const endX = s.tx + sway * (0.6 + idx * 0.08);
        const endY = s.ty;
        const ctrlX = (s.bx + endX) * 0.5 - s.tilt * 0.2;
        const ctrlY = s.ty * 0.45;
        return (
          <g key={idx}>
            <path
              d={`M ${s.bx} 0 C ${s.bx} -32 ${ctrlX} ${ctrlY} ${endX} ${endY}`}
              fill="none"
              stroke="#ca8a04"
              strokeWidth={3.2}
              strokeLinecap="round"
            />
            <path
              d={`M ${s.bx} 0 C ${s.bx} -32 ${ctrlX} ${ctrlY} ${endX} ${endY}`}
              fill="none"
              stroke="#fef08a"
              strokeWidth={1.1}
              strokeLinecap="round"
              opacity={0.65}
            />
            {/* Organic leaf blade */}
            {idx % 2 === 0 && (
              <path
                d={`M ${s.bx + (idx < 3 ? -3 : 3)} -36 C ${s.bx + (idx < 3 ? -26 : 26)} -52 ${s.bx + (idx < 3 ? -38 : 38)} -44 ${s.bx + (idx < 3 ? -46 : 46)} -28 C ${s.bx + (idx < 3 ? -32 : 32)} -40 ${s.bx + (idx < 3 ? -16 : 16)} -36 ${s.bx} -30 Z`}
                fill="#eab308"
                stroke="#854d0e"
                strokeWidth={1.2}
              />
            )}
            {/* Multi-grain wheat ear */}
            <g transform={`translate(${endX} ${endY}) rotate(${s.tilt + sway * 0.45})`}>
              {[-18, -12, -6, 0].map((gy, gi) => (
                <g key={gi}>
                  <path
                    d={`M 0 ${gy} C -6 ${gy - 4} -8 ${gy - 11} -2 ${gy - 14} C 2 ${gy - 10} 2 ${gy - 4} 0 ${gy} Z`}
                    fill={`url(#ph-gold-${uid})`}
                    stroke="#92400e"
                    strokeWidth={1}
                  />
                  <path
                    d={`M 0 ${gy} C 6 ${gy - 4} 8 ${gy - 11} 2 ${gy - 14} C -2 ${gy - 10} -2 ${gy - 4} 0 ${gy} Z`}
                    fill={`url(#ph-gold-${uid})`}
                    stroke="#92400e"
                    strokeWidth={1}
                  />
                </g>
              ))}
              {/* Slender wheat awns */}
              <path
                d="M -2 -28 L -7 -46 M 0 -30 L 0 -50 M 2 -28 L 7 -46"
                stroke="#fde68a"
                strokeWidth={0.9}
                opacity={0.75}
              />
            </g>
          </g>
        );
      })}

      {/* Tied sheaf base & woven hemp binding */}
      <path
        d="M -32 0 C -26 -24 -18 -38 -10 -38 C -2 -38 8 -24 14 0 Z"
        fill="#d97706"
        stroke="#78350f"
        strokeWidth={1.8}
      />
      <path
        d="M -25 -32 C -14 -28 -2 -28 9 -32 C 11 -26 9 -22 7 -20 C -4 -17 -16 -17 -26 -20 C -28 -24 -27 -28 -25 -32 Z"
        fill="#92400e"
        stroke="#451a03"
        strokeWidth={1.6}
      />

      {/* Ornate overflowing bronze fruit platter */}
      <g transform="translate(46, 0)">
        {/* Pedestal foot */}
        <path
          d="M -18 0 C -12 -6 -10 -12 -8 -16 L 8 -16 C 10 -12 12 -6 18 0 Z"
          fill="#92400e"
          stroke="#451a03"
          strokeWidth={2}
        />
        {/* Hammered bronze bowl */}
        <path
          d="M -38 -28 C -34 -12 -18 -10 0 -10 C 18 -10 34 -12 38 -28 C 22 -32 -22 -32 -38 -28 Z"
          fill={`url(#ph-bowl-${uid})`}
          stroke="#451a03"
          strokeWidth={2.2}
        />
        <path
          d="M -36 -27 C -16 -23 16 -23 36 -27"
          fill="none"
          stroke="#fef3c7"
          strokeWidth={1.6}
          opacity={0.7}
        />

        {/* Pomegranates with crowns */}
        <g transform="translate(-14, -36)">
          <path
            d="M 0 -12 C 9 -12 13 -4 11 4 C 9 10 -9 10 -11 4 C -13 -4 -9 -12 0 -12 Z"
            fill="#dc2626"
            stroke="#7f1d1d"
            strokeWidth={1.6}
          />
          <path d="M -4 -12 L -2 -17 L 0 -13 L 2 -17 L 4 -12 Z" fill="#b91c1c" />
          <ellipse cx={-3} cy={-4} rx={3} ry={2} fill="#fca5a5" opacity={0.55} />
        </g>

        {/* Figs & grapes cluster */}
        <g transform="translate(13, -34)">
          <circle cx={-4} cy={0} r={6} fill="#6b21a8" stroke="#3b0764" strokeWidth={1.3} />
          <circle cx={5} cy={1} r={6} fill="#7e22ce" stroke="#3b0764" strokeWidth={1.3} />
          <circle cx={0} cy={-7} r={6} fill="#581c87" stroke="#3b0764" strokeWidth={1.3} />
          <circle cx={9} cy={-5} r={5} fill="#6b21a8" stroke="#3b0764" strokeWidth={1.3} />
        </g>

        {/* Golden dates & olive sprig */}
        <ellipse cx={0} cy={-29} rx={6} ry={4} fill="#b45309" stroke="#451a03" strokeWidth={1.2} />
        <ellipse cx={8} cy={-28} rx={5.5} ry={3.5} fill="#d97706" stroke="#451a03" strokeWidth={1.2} />
        <path
          d="M -28 -30 C -36 -38 -42 -40 -46 -38 C -40 -34 -34 -30 -28 -30 Z"
          fill="#65a30d"
          stroke="#365314"
          strokeWidth={1}
        />
      </g>
    </g>
  );
};

/**
 * Ancient carved basalt pagan idol on a cracked stepped altar (Al-Hajj 22:12-13).
 * Replaces generic obelisk with sculpted horned crown, blank stone gaze, pleated robe & ash bowls.
 */
export const SilentStoneIdolProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
}) => {
  const uid = useId().replace(/:/g, "");

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`ssi-stone-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="48%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id={`ssi-altar-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
      </defs>

      {/* Ground contact shadow */}
      <ellipse cx={0} cy={5} rx={86} ry={16} fill="#000" opacity={0.45} />

      {/* Pass 1: Cracked 2-tier stepped stone altar */}
      <path
        d="M -78 0 C -76 -16 -74 -26 -70 -28 L 70 -28 C 74 -26 76 -16 78 0 Z"
        fill={`url(#ssi-altar-${uid})`}
        stroke="#020617"
        strokeWidth={2.5}
      />
      <path
        d="M -60 -28 C -58 -44 -56 -56 -52 -58 L 52 -58 C 56 -56 58 -44 60 -28 Z"
        fill={`url(#ssi-altar-${uid})`}
        stroke="#020617"
        strokeWidth={2.5}
      />

      {/* Extinguished cold bronze incense bowls on altar flanks */}
      {[-56, 56].map((bx, i) => (
        <g key={i} transform={`translate(${bx}, -58)`}>
          <path
            d="M -11 0 C -9 -8 -6 -10 0 -10 C 6 -10 9 -8 11 0 Z"
            fill="#475569"
            stroke="#020617"
            strokeWidth={1.6}
          />
          <ellipse cx={0} cy={-10} rx={10} ry={2.5} fill="#1e293b" />
        </g>
      ))}

      {/* Carved basalt idol torso & pleated ceremonial stone robe */}
      <path
        d="M -42 -58
           C -44 -105 -42 -152 -36 -184
           C -30 -196 -18 -200 0 -200
           C 18 -200 30 -196 36 -184
           C 42 -152 44 -105 42 -58 Z"
        fill={`url(#ssi-stone-${uid})`}
        stroke="#020617"
        strokeWidth={2.8}
      />

      {/* Sculpted folded stone arms across chest */}
      <path
        d="M -38 -174 C -46 -152 -44 -132 -28 -124 L -4 -126 L -4 -144 L -22 -148 C -26 -156 -26 -168 -24 -176 Z"
        fill="#475569"
        stroke="#0f172a"
        strokeWidth={2}
      />
      <path
        d="M 38 -174 C 46 -152 44 -132 28 -124 L 4 -126 L 4 -144 L 22 -148 C 26 -156 26 -168 24 -176 Z"
        fill="#334155"
        stroke="#0f172a"
        strokeWidth={2}
      />

      {/* Tiered stone robe pleats */}
      <path
        d="M -32 -112 C -12 -106 12 -106 32 -112
           M -35 -86 C -14 -80 14 -80 35 -86
           M -14 -110 L -16 -60 M 0 -108 L 0 -60 M 14 -110 L 16 -60"
        fill="none"
        stroke="#0f172a"
        strokeWidth={2}
        opacity={0.78}
      />

      {/* Sculpted idol head & archaic horned crown */}
      <path
        d="M -24 -198
           C -28 -218 -24 -240 -16 -248
           C -8 -254 8 -254 16 -248
           C 24 -240 28 -218 24 -198 Z"
        fill={`url(#ssi-stone-${uid})`}
        stroke="#020617"
        strokeWidth={2.5}
      />
      {/* Horned pagan headdress */}
      <path
        d="M -22 -240 C -40 -244 -48 -258 -42 -272 C -34 -260 -24 -254 -14 -252
           M 22 -240 C 40 -244 48 -258 42 -272 C 34 -260 24 -254 14 -252"
        fill="#334155"
        stroke="#020617"
        strokeWidth={2.4}
        strokeLinecap="round"
      />
      <path
        d="M -16 -250 C -10 -266 10 -266 16 -250 Z"
        fill="#475569"
        stroke="#020617"
        strokeWidth={2.2}
      />

      {/* Wide blank lifeless stone eyes & rigid carved beard */}
      <ellipse cx={-9} cy={-224} rx={5} ry={3.2} fill="#0f172a" stroke="#94a3b8" strokeWidth={0.8} />
      <ellipse cx={9} cy={-224} rx={5} ry={3.2} fill="#0f172a" stroke="#94a3b8" strokeWidth={0.8} />
      <path
        d="M -12 -208 C -10 -194 -6 -184 0 -182 C 6 -184 10 -194 12 -208 Z"
        fill="#1e293b"
        stroke="#020617"
        strokeWidth={1.6}
      />

      {/* Deep weathering cracks across stone face & altar */}
      <path
        d="M 18 -238 L 10 -220 L 16 -204 M -22 -144 L -10 -128 L -18 -106 M -36 -56 L -28 -34 L -34 -10 M 28 -28 L 22 -12"
        fill="none"
        stroke="#020617"
        strokeWidth={2.2}
        strokeLinecap="round"
      />

      {/* Moonlight rim highlight on left edge */}
      <path
        d="M -35 -182 C -40 -145 -40 -100 -38 -62 M -23 -236 C -25 -222 -24 -210 -22 -200"
        fill="none"
        stroke="#94a3b8"
        strokeWidth={1.6}
        opacity={0.45}
      />
    </g>
  );
};

/**
 * Ornate shattered brass balance scales of loss — snapped beam, tangled chains, spilled weights (Al-Hajj 22:11).
 */
export const ShatteredScalesProp: React.FC<PropProps> = ({
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
}) => {
  const uid = useId().replace(/:/g, "");

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        <linearGradient id={`ss-brass-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="50%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
      </defs>

      <ellipse cx={0} cy={5} rx={72} ry={12} fill="#000" opacity={0.38} />

      {/* Cracked stepped bronze & stone pedestal */}
      <path
        d="M -42 0 C -38 -12 -32 -18 -24 -20 L 24 -20 C 32 -18 38 -12 42 0 Z"
        fill="#475569"
        stroke="#0f172a"
        strokeWidth={2.2}
      />
      <path
        d="M -26 -20 C -20 -30 -12 -34 0 -34 C 12 -34 20 -30 26 -20 Z"
        fill={`url(#ss-brass-${uid})`}
        stroke="#451a03"
        strokeWidth={2}
      />

      {/* Bent central pillar */}
      <path
        d="M -6 -34 C -5 -68 -8 -98 -2 -124 L 6 -124 C 1 -98 4 -68 6 -34 Z"
        fill={`url(#ss-brass-${uid})`}
        stroke="#451a03"
        strokeWidth={2}
      />
      <circle cx={2} cy={-126} r={7} fill="#fbbf24" stroke="#451a03" strokeWidth={2} />

      {/* Snapped, steeply tilted balance beam */}
      <g transform="translate(2, -124) rotate(24)">
        <path
          d="M -58 -4 C -32 -7 24 -7 52 -3 L 58 2 C 26 5 -32 5 -58 2 Z"
          fill={`url(#ss-brass-${uid})`}
          stroke="#451a03"
          strokeWidth={2}
        />
        {/* Fracture notch in the beam */}
        <path d="M 14 -6 L 10 0 L 18 4" fill="none" stroke="#1c0a02" strokeWidth={2.2} />
      </g>

      {/* Left pan hanging crooked, spilling coins */}
      <g transform="translate(-52, -148)">
        <path
          d="M 0 0 L -14 54 M 0 0 L 14 54 M 0 0 L 2 56"
          stroke="#b45309"
          strokeWidth={1.6}
          strokeDasharray="4 2"
        />
        <g transform="translate(0, 56) rotate(-18)">
          <path
            d="M -22 0 C -18 14 18 14 22 0 Z"
            fill={`url(#ss-brass-${uid})`}
            stroke="#451a03"
            strokeWidth={2}
          />
        </g>
      </g>

      {/* Right pan snapped off and lying overturned on the ground */}
      <g transform="translate(52, -6) rotate(16)">
        <path
          d="M -24 0 C -20 -15 20 -15 24 0 Z"
          fill="#b45309"
          stroke="#451a03"
          strokeWidth={2}
        />
        {/* Snapped chain links trailing */}
        <path
          d="M -18 -6 C -26 -14 -32 -12 -38 -18"
          fill="none"
          stroke="#92400e"
          strokeWidth={1.6}
          strokeDasharray="3 2"
        />
      </g>

      {/* Scattered fallen bronze coins & stone weights */}
      <ellipse cx={-48} cy={2} rx={6} ry={3} fill="#fbbf24" stroke="#78350f" strokeWidth={1.2} />
      <ellipse cx={-34} cy={5} rx={5.5} ry={2.8} fill="#d97706" stroke="#78350f" strokeWidth={1.2} />
      <path d="M 22 4 l 8 -10 l 9 0 l 5 10 z" fill="#334155" stroke="#0f172a" strokeWidth={1.5} />
    </g>
  );
};
