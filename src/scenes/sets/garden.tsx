import React from "react";
import { Creation } from "../effects";
import { PalmIllustration, Tree } from "../flora";
import {
  Basket,
  CoinStacks,
  GardenWall,
  GrapesCluster,
  WheatSheaf,
} from "../motifs";
import type { Palette } from "../palette";
import { Puppet } from "../puppet";
import type { SceneSetProps } from "./types";

const Crowd: React.FC<{
  pal: Palette;
  t: number;
  intensity: number;
  base: number;
}> = ({ pal, t, intensity, base }) => {
  if (intensity <= 0.01) return null;
  const people = [
    { x: 886, s: 0.52, robe: pal.olive, sash: pal.cream },
    { x: 952, s: 0.56, robe: pal.tealLight, sash: pal.saffron },
  ];

  return (
    <g opacity={Math.max(0, Math.min(1, intensity))}>
      {people.map((person, index) => (
        <Puppet
          key={index}
          pal={pal}
          x={person.x}
          y={base - 4}
          scale={person.s}
          robe={person.robe}
          sash={person.sash}
          wrap={person.robe}
          pose="stand"
          prevPose="stand"
          blend={1}
          flip
          visible={1}
          t={t + index}
        />
      ))}
    </g>
  );
};

const Ruin: React.FC<{
  pal: Palette;
  base: number;
  opacity: number;
}> = ({ pal, base, opacity }) => {
  if (opacity <= 0.01) return null;
  const fruit = [
    { x: 214, y: base - 2, c: pal.grape },
    { x: 236, y: base + 6, c: pal.date },
    { x: 286, y: base + 8, c: pal.grape },
    { x: 470, y: base + 4, c: pal.date },
    { x: 560, y: base + 10, c: pal.grape },
    { x: 700, y: base + 2, c: pal.date },
    { x: 822, y: base + 6, c: pal.grape },
    { x: 880, y: base - 2, c: pal.date },
  ];
  const rubble = [
    { x: 420, y: base + 4, rx: 9, ry: 4 },
    { x: 452, y: base + 10, rx: 6, ry: 3 },
    { x: 636, y: base + 6, rx: 8, ry: 4 },
    { x: 668, y: base + 12, rx: 5, ry: 3 },
  ];

  return (
    <g opacity={Math.min(1, opacity)}>
      <ellipse
        cx={540}
        cy={base + 8}
        rx={525}
        ry={58}
        fill={pal.groundDeep}
        opacity={0.38}
      />
      <g
        stroke={pal.ink}
        strokeWidth={2.2}
        opacity={0.4}
        fill="none"
        strokeLinecap="round"
      >
        <path d={`M160 ${base + 8} L196 ${base - 6} L226 ${base + 8} L258 ${base - 2}`} />
        <path d={`M352 ${base + 14} L384 ${base - 4} L418 ${base + 10} L448 ${base - 2}`} />
        <path d={`M604 ${base + 10} L636 ${base - 4} L666 ${base + 8} L700 ${base - 2}`} />
        <path d={`M756 ${base + 14} L790 ${base - 4} L826 ${base + 8} L858 ${base - 2}`} />
      </g>

      <path
        d={`M492 ${base - 2} C 508 ${base - 34} 530 ${base - 54} 552 ${base - 60} C 574 ${base - 54} 594 ${base - 32} 606 ${base - 2} Z`}
        fill={pal.groundDeep}
        stroke={pal.inkSoft}
        strokeWidth={2.4}
        opacity={0.7}
      />
      <path
        d={`M516 ${base - 10} C 530 ${base - 30} 542 ${base - 44} 552 ${base - 50}`}
        fill="none"
        stroke={pal.ink}
        strokeWidth={1.6}
        opacity={0.4}
      />

      {[1, -1].map((dir) => (
        <g
          key={dir}
          transform={`translate(${dir > 0 ? 300 : 780} ${base}) scale(${dir} 1)`}
        >
          <path
            d="M-92 0 L-82 -42 L-60 -32 L-42 -56 L-18 -38 L4 -48 L22 -16 L44 -28 L64 -8 L86 0 Z"
            fill={pal.inkSoft}
            stroke={pal.ink}
            strokeWidth={2.6}
            strokeLinejoin="round"
            opacity={0.55}
          />
          <rect
            x={-58}
            y={-18}
            width={20}
            height={14}
            fill={pal.paperDeep}
            stroke={pal.ink}
            strokeWidth={2}
            opacity={0.8}
          />
          <rect
            x={34}
            y={-14}
            width={16}
            height={12}
            fill={pal.paperDeep}
            stroke={pal.ink}
            strokeWidth={2}
            opacity={0.8}
          />
        </g>
      ))}

      {[
        { x: 262, rot: 6 },
        { x: 818, rot: -7 },
      ].map((spot) => (
        <g
          key={spot.x}
          transform={`translate(${spot.x} ${base - 2}) rotate(${spot.rot})`}
        >
          <path
            d="M-58 0 L58 -16 M-58 -16 L58 0"
            stroke={pal.wood}
            strokeWidth={7}
            strokeLinecap="round"
          />
          <path
            d="M-34 -4 L-34 -13 M0 -8 L0 -17 M34 -4 L34 -13"
            stroke={pal.wood}
            strokeWidth={3.5}
            strokeLinecap="round"
          />
          <path
            d="M-20 0 C -14 -10 -8 -14 0 -16"
            fill="none"
            stroke={pal.olive}
            strokeWidth={3}
            opacity={0.6}
          />
        </g>
      ))}

      {[
        { x: 218, flip: 1 },
        { x: 862, flip: -1 },
      ].map((spot) => (
        <g
          key={spot.x}
          transform={`translate(${spot.x} ${base}) scale(${spot.flip} 1)`}
        >
          <path
            d="M0 0 C -8 -54 4 -96 28 -126"
            fill="none"
            stroke={pal.wood}
            strokeWidth={10}
            strokeLinecap="round"
          />
          <path
            d="M28 -126 C 12 -132 -2 -126 -12 -114"
            fill="none"
            stroke={pal.olive}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <path
            d="M28 -126 C 34 -142 48 -146 60 -138"
            fill="none"
            stroke={pal.olive}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <path
            d="M28 -126 C 30 -108 22 -96 12 -90"
            fill="none"
            stroke={pal.olive}
            strokeWidth={5}
            strokeLinecap="round"
          />
          <path
            d="M28 -126 C 40 -116 48 -106 50 -94"
            fill="none"
            stroke={pal.olive}
            strokeWidth={5}
            strokeLinecap="round"
          />
        </g>
      ))}

      {fruit.map((item, index) => (
        <circle
          key={index}
          cx={item.x}
          cy={item.y}
          r={5}
          fill={item.c}
          stroke={pal.ink}
          strokeWidth={1.2}
          opacity={0.85}
        />
      ))}
      {rubble.map((stone, index) => (
        <ellipse
          key={index}
          cx={stone.x}
          cy={stone.y}
          rx={stone.rx}
          ry={stone.ry}
          fill={pal.inkSoft}
          opacity={0.45}
        />
      ))}
    </g>
  );
};

export const GardenSet: React.FC<SceneSetProps> = ({
  pal,
  world,
  now,
  uid,
  base,
  layer,
}) => (
  <g transform={layer(0.85)}>
    <g opacity={Math.min(1, world.trees)}>
      <Tree pal={pal} x={10} y={base + 4} s={1.05} t={now} seed={3} />
      <Tree pal={pal} x={1070} y={base + 6} s={1.15} t={now + 2} seed={9} />
    </g>

    {world.palms > 0.12 && (
      <g
        transform={`translate(0 ${base}) scale(${Math.max(0.02, world.palms)}) translate(0 ${-base})`}
      >
        <PalmIllustration pal={pal} x={218} y={base} s={1.02} t={now} />
        <PalmIllustration
          pal={pal}
          x={862}
          y={base}
          s={1.08}
          t={now + 1}
          dates
        />
      </g>
    )}

    <g
      opacity={world.walls}
      transform={`translate(0 ${base}) scale(1 ${Math.max(0.02, world.garden)}) translate(0 ${-base})`}
    >
      <GardenWall pal={pal} p={1} x={300} y={base} s={0.94} />
      <GardenWall pal={pal} p={1} x={780} y={base} s={0.94} mirror />
    </g>

    <g
      opacity={world.crops}
      transform={`translate(0 ${base}) scale(1 ${Math.max(0.02, world.crops)}) translate(0 ${-base})`}
    >
      <WheatSheaf pal={pal} p={1} x={508} y={base} s={0.8} t={now} />
      <WheatSheaf pal={pal} p={1} x={576} y={base + 4} s={0.86} t={now} />
    </g>

    <g
      opacity={world.grapes}
      transform={`translate(0 ${base}) scale(${Math.max(0.02, world.grapes)}) translate(0 ${-base})`}
    >
      {[
        { x: 262, y: 852, s: 0.7 },
        { x: 818, y: 856, s: 0.72 },
      ].map((spot) => (
        <g
          key={spot.x}
          transform={`rotate(${Math.sin(now * 1.25 + spot.x * 0.02) * 1.8} ${spot.x} 758)`}
        >
          <path
            d={`M${spot.x} 758 C ${spot.x - 8} 792, ${spot.x + 8} ${spot.y - 34}, ${spot.x} ${spot.y + 4}`}
            fill="none"
            stroke={pal.ink}
            strokeWidth={4}
            strokeLinecap="round"
          />
          <GrapesCluster pal={pal} p={1} x={spot.x} y={spot.y} s={spot.s} />
        </g>
      ))}
    </g>

    <g opacity={world.wealth}>
      <Basket pal={pal} p={1} x={648} y={base + 2} s={0.8} />
      <CoinStacks pal={pal} p={1} x={748} y={base} s={0.75} />
    </g>

    <Crowd pal={pal} t={now} intensity={world.crowd} base={base} />

    <Creation
      uid={`${uid}c`}
      t={now}
      progress={world.creation}
      x={700}
      y={base}
      pal={pal}
    />

    <Ruin pal={pal} base={base} opacity={world.ruin} />
  </g>
);
