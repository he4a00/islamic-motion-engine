import React from "react";
import type { SceneSetProps } from "./types";

const BRICK_ROWS = [420, 452, 484, 516, 548, 580, 612, 644, 676, 708];
const STONES = [
  { x: 160, y: 912, r: 5 },
  { x: 300, y: 934, r: 3 },
  { x: 1010, y: 916, r: 4 },
  { x: 860, y: 940, r: 3 },
];

export const CourtyardSet: React.FC<SceneSetProps> = ({ pal, world, layer }) => (
  <>
    <g transform={layer(0.55)}>
      <path
        d="M-80 740 L-80 380 L1160 380 L1160 740 Z"
        fill={pal.groundDeep}
        stroke={pal.ink}
        strokeWidth={3}
      />

      {BRICK_ROWS.map((y, row) => {
        const offset = row % 2 === 0 ? 0 : 42;
        return (
          <g key={y}>
            <path
              d={`M-80 ${y} L1160 ${y}`}
              stroke={pal.ink}
              strokeWidth={1.3}
              opacity={0.18}
            />
            {Array.from({ length: 16 }, (_, column) => (
              <path
                key={column}
                d={`M${-80 + offset + column * 84} ${y - 32} L${-80 + offset + column * 84} ${y}`}
                stroke={pal.ink}
                strokeWidth={1.1}
                opacity={0.12}
              />
            ))}
          </g>
        );
      })}

      <rect
        x={-80}
        y={360}
        width={1240}
        height={26}
        fill={pal.wood}
        stroke={pal.ink}
        strokeWidth={3}
      />
      <path
        d="M-80 386 L1160 386"
        stroke={pal.ink}
        strokeWidth={1.4}
        opacity={0.28}
      />

      <g transform="translate(380 740)">
        <path
          d="M-98 0 L-98 -300 Q0 -370 98 -300 L98 0 Z"
          fill={pal.ink}
          opacity={0.94}
          stroke={pal.ink}
          strokeWidth={3}
        />
        <path
          d="M-94 0 L-94 -294 Q-32 -356 30 -300 L30 0 Z"
          fill={pal.wood}
          opacity={0.86}
          stroke={pal.ink}
          strokeWidth={3}
        />
        {[-62, -32, -2, 20].map((x) => (
          <path
            key={x}
            d={`M${x} -8 L${x} -296`}
            stroke={pal.ink}
            strokeWidth={1.5}
            opacity={0.34}
          />
        ))}
        <circle
          cx={-48}
          cy={-150}
          r={6}
          fill={pal.saffron}
          stroke={pal.ink}
          strokeWidth={1.6}
        />
        <path
          d="M-98 -56 L98 -56"
          stroke={pal.ink}
          strokeWidth={3}
          opacity={0.4}
        />
      </g>

      <g transform="translate(230 560)">
        <rect
          x={-52}
          y={-58}
          width={104}
          height={116}
          fill={pal.ink}
          stroke={pal.ink}
          strokeWidth={4}
        />
        <rect
          x={-44}
          y={-50}
          width={88}
          height={100}
          fill={pal.saffronLight}
          opacity={0.16 + world.glow * 0.7}
        />
        {[-30, -10, 10, 30].map((x) => (
          <path
            key={x}
            d={`M${x} -50 L${x} 50`}
            stroke={pal.wood}
            strokeWidth={3}
            opacity={0.8}
          />
        ))}
        {[-26, 0, 26].map((y) => (
          <path
            key={y}
            d={`M-44 ${y} L44 ${y}`}
            stroke={pal.wood}
            strokeWidth={3}
            opacity={0.8}
          />
        ))}
        <rect
          x={-58}
          y={-64}
          width={116}
          height={128}
          fill="none"
          stroke={pal.ink}
          strokeWidth={3}
        />
        <path
          d="M-72 74 L72 74"
          stroke={pal.ink}
          strokeWidth={3}
          opacity={0.3}
        />
      </g>

      <g transform="translate(930 600)">
        <path
          d="M-26 0 L-26 -44 Q0 -58 26 -44 L26 0 Z"
          fill={pal.ink}
          opacity={0.16}
        />
        <path
          d="M-18 0 L-18 -38 Q0 -48 18 -38 L18 0"
          fill="none"
          stroke={pal.ink}
          strokeWidth={2}
          opacity={0.55}
        />
      </g>
    </g>

    <g transform={layer(0.68)}>
      <path
        d="M-80 740 L1160 740 L1200 1000 L-120 1000 Z"
        fill={pal.ground}
        stroke="none"
      />
      <rect x={-80} y={740} width={1240} height={34} fill={pal.ink} opacity={0.1} />
      <path
        d="M-80 740 L1160 740"
        stroke={pal.ink}
        strokeWidth={2.4}
        opacity={0.3}
      />
      <ellipse cx={540} cy={752} rx={520} ry={18} fill={pal.ink} opacity={0.12} />
      <path
        d="M-80 826 L1160 826 M-80 908 L1160 908"
        stroke={pal.ink}
        strokeWidth={1.4}
        opacity={0.08}
      />
    </g>

    <g transform={layer(0.8)}>
      <g transform="translate(250 820)">
        <rect
          x={-72}
          y={-24}
          width={144}
          height={12}
          rx={3}
          fill={pal.wood}
          stroke={pal.ink}
          strokeWidth={2.6}
        />
        <path
          d="M-58 -12 L-58 4 M58 -12 L58 4"
          stroke={pal.ink}
          strokeWidth={5}
          strokeLinecap="round"
        />
        <path
          d="M-72 -12 L72 -12"
          stroke={pal.ink}
          strokeWidth={2}
          opacity={0.22}
        />
      </g>

      <g transform="translate(890 900)">
        <ellipse cx={0} cy={2} rx={34} ry={8} fill={pal.ink} opacity={0.15} />
        <path
          d="M-26 0 C-36 -30 -30 -62 -12 -76 L12 -76 C30 -62 36 -30 26 0 Z"
          fill={pal.terracotta}
          stroke={pal.ink}
          strokeWidth={3}
          strokeLinejoin="round"
        />
        <path
          d="M-12 -76 C-18 -86 -10 -94 0 -94 C10 -94 18 -86 12 -76"
          fill={pal.terracotta}
          stroke={pal.ink}
          strokeWidth={3}
        />
        <path
          d="M-20 -52 C-8 -46 8 -46 20 -52"
          fill="none"
          stroke={pal.cream}
          strokeWidth={3}
          opacity={0.6}
        />
        <path
          d="M-26 -34 C-10 -28 10 -28 26 -34"
          fill="none"
          stroke={pal.ink}
          strokeWidth={2}
          opacity={0.22}
        />
      </g>

      <g transform="translate(580 900)">
        <path
          d="M-30 -40 L-26 0 M30 -40 L26 0"
          stroke={pal.wood}
          strokeWidth={5}
          strokeLinecap="round"
        />
        <rect
          x={-38}
          y={-58}
          width={76}
          height={16}
          rx={3}
          fill={pal.wood}
          stroke={pal.ink}
          strokeWidth={2.6}
        />
        <path
          d="M-30 -50 L30 -50"
          stroke={pal.ink}
          strokeWidth={1.3}
          opacity={0.3}
        />
      </g>

      <g transform="translate(500 900)">
        <ellipse cx={0} cy={0} rx={58} ry={18} fill={pal.ink} opacity={0.16} />
        <ellipse
          cx={0}
          cy={-2}
          rx={50}
          ry={14}
          fill={pal.groundDeep}
          opacity={0.7}
        />
        <path
          d="M-38 0 L-22 -6 L-8 2 L8 -4 L24 2 L38 -2"
          fill="none"
          stroke={pal.ink}
          strokeWidth={1.8}
          opacity={0.4}
        />
        {world.crops > 0.01 && (
          <g transform={`translate(0 -6) scale(${0.4 + world.crops * 0.9})`}>
            <path
              d="M0 0 L0 -34"
              stroke={pal.olive}
              strokeWidth={4}
              strokeLinecap="round"
            />
            <path
              d="M0 -20 C-14 -26 -20 -20 -18 -12 C-8 -12 -2 -16 0 -20 Z"
              fill={pal.olive}
              stroke={pal.ink}
              strokeWidth={2}
              strokeLinejoin="round"
            />
            <path
              d="M0 -26 C12 -34 20 -28 18 -18 C8 -18 2 -22 0 -26 Z"
              fill={pal.oliveLight}
              stroke={pal.ink}
              strokeWidth={2}
              strokeLinejoin="round"
            />
          </g>
        )}
      </g>

      {STONES.map((stone, index) => (
        <ellipse
          key={index}
          cx={stone.x}
          cy={stone.y}
          rx={stone.r + 2}
          ry={stone.r}
          fill={pal.ink}
          opacity={0.18}
        />
      ))}
    </g>
  </>
);
