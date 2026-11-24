import React from "react";
import { Pollen } from "../effects";
import type { SceneSetProps } from "./types";

export const PortraitSet: React.FC<SceneSetProps> = ({
  pal,
  world,
  now,
  layer,
}) => {
  const pulse = Math.sin(now * 3.2);
  const breath = Math.sin(now * 1.6);
  const glow = Math.min(1, Math.max(0, world.glow));

  return (
    <>
      <defs>
        <radialGradient id="portrait-glow-dhariyat" cx="50%" cy="46%" r="65%">
          <stop
            offset="0%"
            stopColor={pal.saffronLight}
            stopOpacity={0.42 + 0.18 * pulse + 0.2 * glow}
          />
          <stop offset="45%" stopColor={pal.saffron} stopOpacity={0.16 + 0.08 * glow} />
          <stop offset="100%" stopColor={pal.paperDeep} stopOpacity={1} />
        </radialGradient>
        <radialGradient id="soul-aura-1" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={pal.cream} stopOpacity={0.7} />
          <stop offset="40%" stopColor={pal.saffronLight} stopOpacity={0.3} />
          <stop offset="100%" stopColor={pal.paper} stopOpacity={0} />
        </radialGradient>
      </defs>

      <g transform={layer(0.4)}>
        {/* Background parchment tone with spiritual inner aura */}
        <rect x={-80} y={-40} width={1240} height={1060} fill={pal.paperDeep} />
        <rect
          x={-80}
          y={-40}
          width={1240}
          height={1060}
          fill="url(#portrait-glow-dhariyat)"
        />

        {/* Pulsating concentric rings of divine insight and spirit behind the souls */}
        {[500, 760].map((cx) => (
          <g key={cx} transform={`translate(${cx} 740)`}>
            {/* Heartbeat ripple waves */}
            <circle
              r={120 + 25 * pulse}
              fill="none"
              stroke={pal.saffronLight}
              strokeWidth={1.8}
              opacity={0.35 + 0.15 * pulse}
            />
            <circle
              r={160 + 20 * breath}
              fill="none"
              stroke={pal.saffron}
              strokeWidth={1.4}
              opacity={0.25}
            />
            <circle
              r={210 + 15 * pulse}
              fill="none"
              stroke={pal.saffronLight}
              strokeWidth={1.2}
              opacity={0.16}
            />

            {/* Concentric luminous halo rings */}
            <g
              stroke={pal.saffronLight}
              strokeWidth={1.6}
              fill="none"
              opacity={0.38}
            >
              <circle r={78} strokeWidth={1.2} />
              <circle r={58} strokeWidth={1.2} strokeDasharray="5 5" opacity={0.75} />
              <circle r={38} strokeWidth={1} opacity={0.6} />
            </g>

            {/* Soft inner aura core */}
            <circle cx={0} cy={-10} r={90} fill="url(#soul-aura-1)" opacity={0.45} />
          </g>
        ))}

        {/* Ambient floating light motes / breath of life */}
        {Array.from({ length: 16 }, (_, i) => {
          const x = 320 + (i * 47) % 460 + Math.sin(now * 1.8 + i) * 14;
          const y = 620 + (i * 31) % 260 - ((now * 24 + i * 35) % 180);
          const r = 1.8 + (i % 3);
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={r}
              fill={pal.cream}
              opacity={0.3 + 0.45 * Math.sin(now * 2.5 + i)}
            />
          );
        })}

        {/* Stage ground shadow line */}
        <path
          d="M-80 900 L1160 900"
          stroke={pal.ink}
          strokeWidth={2}
          opacity={0.12}
        />
        <ellipse cx={540} cy={902} rx={520} ry={40} fill={pal.ink} opacity={0.06} />
        <Pollen t={now} intensity={0.22} color={pal.saffronLight} />
      </g>
    </>
  );
};
