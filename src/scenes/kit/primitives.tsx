import React, { useId, useMemo } from "react";
import { interpolateColors } from "remotion";
import { clamp01 } from "../../engine/theme";
import type { Palette } from "../palette";
import { mulberry32 } from "../random";
import { computeShadowGeometry, useLight } from "./LightRig";

const shade = (color: string, target: string, amount: number): string =>
  interpolateColors(clamp01(amount), [0, 1], [color, target]);

/* ============================================================================
 * 1. StoneArch — Pointed, horseshoe, or round historical arch with masonry
 * ============================================================================ */

export type StoneArchProps = {
  pal: Palette;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  variant?: "pointed" | "horseshoe" | "round";
  /** Optional wall spandrel thickness around the arch opening */
  spandrelPadding?: number;
  strokeWidth?: number;
  masonry?: boolean;
  shadowDepth?: number;
  opacity?: number;
  seed?: number;
};

export const StoneArch: React.FC<StoneArchProps> = ({
  pal,
  x = 540,
  y = 860,
  width = 320,
  height = 420,
  variant = "pointed",
  spandrelPadding = 56,
  strokeWidth = 2.6,
  masonry = true,
  shadowDepth = 0.48,
  opacity = 1,
  seed = 101,
}) => {
  const uid = useId().replace(/:/g, "");
  const light = useLight();
  const halfW = width / 2;
  const outerHalfW = halfW + spandrelPadding;
  const outerH = height + spandrelPadding * 0.9;
  const springY = -height * 0.56;
  const apexY = -height;

  const stoneLight = shade(pal.paper, pal.cream, 0.35);
  const stoneMid = pal.paperDeep;
  const stoneWarm = shade(pal.ground, pal.paperDeep, 0.55);
  const stoneDark = shade(pal.groundDeep, pal.ink, 0.36);
  const mortarColor = shade(pal.inkSoft, pal.groundDeep, 0.35);

  const openingPath = useMemo(() => {
    if (variant === "horseshoe") {
      const pinch = halfW * 0.84;
      const bulge = halfW * 1.08;
      return [
        `M ${-pinch} 0`,
        `L ${-pinch} ${springY + 26}`,
        `C ${-bulge} ${springY - 12}, ${-bulge * 0.96} ${apexY + 34}, 0 ${apexY}`,
        `C ${bulge * 0.96} ${apexY + 34}, ${bulge} ${springY - 12}, ${pinch} ${springY + 26}`,
        `L ${pinch} 0 Z`,
      ].join(" ");
    }
    if (variant === "round") {
      return [
        `M ${-halfW} 0`,
        `L ${-halfW} ${springY}`,
        `C ${-halfW} ${apexY + 12}, ${-halfW * 0.55} ${apexY}, 0 ${apexY}`,
        `C ${halfW * 0.55} ${apexY}, ${halfW} ${apexY + 12}, ${halfW} ${springY}`,
        `L ${halfW} 0 Z`,
      ].join(" ");
    }
    // Pointed two-center Islamic ogival arch
    return [
      `M ${-halfW} 0`,
      `L ${-halfW} ${springY}`,
      `Q ${-halfW} ${apexY + (springY - apexY) * 0.28} 0 ${apexY}`,
      `Q ${halfW} ${apexY + (springY - apexY) * 0.28} ${halfW} ${springY}`,
      `L ${halfW} 0 Z`,
    ].join(" ");
  }, [variant, halfW, springY, apexY]);

  const voussoirs = useMemo(() => {
    const count = 13;
    const archH = Math.abs(springY - apexY);
    return Array.from({ length: count }, (_, idx) => {
      const a0 = Math.PI + (idx / count) * Math.PI;
      const a1 = Math.PI + ((idx + 1) / count) * Math.PI;
      const aMid = (a0 + a1) * 0.5;
      const rInX = halfW * (variant === "horseshoe" ? 1.03 : 1);
      const rInY = archH * (variant === "pointed" ? 1.02 : 0.98);
      const thickness = Math.max(16, spandrelPadding * 0.48);
      const pointOffset = (a: number) =>
        variant === "pointed" ? Math.pow(Math.abs(Math.sin(a)), 1.35) * 14 : 0;

      const x0i = Math.cos(a0) * rInX;
      const y0i = springY + Math.sin(a0) * rInY - pointOffset(a0);
      const x1i = Math.cos(a1) * rInX;
      const y1i = springY + Math.sin(a1) * rInY - pointOffset(a1);
      const x0o = Math.cos(a0) * (rInX + thickness);
      const y0o = springY + Math.sin(a0) * (rInY + thickness) - pointOffset(a0);
      const x1o = Math.cos(a1) * (rInX + thickness);
      const y1o = springY + Math.sin(a1) * (rInY + thickness) - pointOffset(a1);
      return {
        idx,
        isKeystone: idx === Math.floor(count / 2),
        isAlt: idx % 2 === 1,
        angle: aMid,
        d: `M ${x0i.toFixed(1)} ${y0i.toFixed(1)} L ${x0o.toFixed(1)} ${y0o.toFixed(1)} L ${x1o.toFixed(1)} ${y1o.toFixed(1)} L ${x1i.toFixed(1)} ${y1i.toFixed(1)} Z`,
      };
    });
  }, [halfW, springY, apexY, spandrelPadding, variant]);

  const masonryJoints = useMemo(() => {
    const rand = mulberry32(seed);
    const rows = Math.max(4, Math.floor(outerH / 42));
    const lines: Array<{
      y: number;
      joints: number[];
    }> = [];
    for (let r = 1; r < rows; r++) {
      const rowY = -r * (outerH / rows);
      const offset = (r % 2) * 28;
      const joints: number[] = [];
      for (let jx = -outerHalfW + 30 + offset; jx < outerHalfW - 20; jx += 58) {
        joints.push(jx + (rand() - 0.5) * 6);
      }
      lines.push({ y: rowY, joints });
    }
    return lines;
  }, [outerH, outerHalfW, seed]);

  const outerFramePath = `M ${-outerHalfW} 0 L ${-outerHalfW} ${-outerH} L ${outerHalfW} ${-outerH} L ${outerHalfW} 0 Z`;
  const frameWithCutout = `${outerFramePath} ${openingPath}`;

  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity}>
      <defs>
        <linearGradient
          id={`arch-stone-${uid}`}
          x1={light.castX > 0 ? "0" : "1"}
          y1="0"
          x2={light.castX > 0 ? "1" : "0"}
          y2="1"
        >
          <stop offset="0%" stopColor={stoneLight} />
          <stop offset="55%" stopColor={stoneMid} />
          <stop offset="100%" stopColor={stoneWarm} />
        </linearGradient>
        <linearGradient id={`arch-recess-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={light.shadowColor} stopOpacity={shadowDepth} />
          <stop offset="45%" stopColor={stoneDark} stopOpacity={shadowDepth * 0.55} />
          <stop offset="100%" stopColor={light.shadowColor} stopOpacity={0} />
        </linearGradient>
        <clipPath id={`arch-opening-clip-${uid}`}>
          <path d={openingPath} />
        </clipPath>
        <clipPath id={`arch-spandrel-clip-${uid}`}>
          <path d={frameWithCutout} clipRule="evenodd" />
        </clipPath>
      </defs>

      {/* Inner depth shadow soffit inside the arch opening */}
      <g clipPath={`url(#arch-opening-clip-${uid})`}>
        <rect
          x={-halfW - 20}
          y={apexY - 12}
          width={width + 40}
          height={height + 20}
          fill={`url(#arch-recess-${uid})`}
        />
        <path
          d={openingPath}
          transform={`translate(${(light.castX * 14).toFixed(1)} ${(8 + light.castY * 10).toFixed(1)})`}
          fill="none"
          stroke={light.shadowColor}
          strokeWidth={18}
          opacity={shadowDepth * (0.35 + light.intensity * 0.25)}
        />
      </g>

      {/* Main spandrel and pier stone mass with even-odd cutout */}
      <path
        d={frameWithCutout}
        fill={`url(#arch-stone-${uid})`}
        fillRule="evenodd"
      />

      {/* Running-bond masonry joints clipped to stone spandrel */}
      {masonry && (
        <g clipPath={`url(#arch-spandrel-clip-${uid})`} opacity={0.28}>
          {masonryJoints.map((row, rIdx) => (
            <g key={rIdx}>
              <line
                x1={-outerHalfW}
                y1={row.y}
                x2={outerHalfW}
                y2={row.y}
                stroke={mortarColor}
                strokeWidth={1.3}
              />
              {row.joints.map((jx, jIdx) => (
                <line
                  key={jIdx}
                  x1={jx}
                  y1={row.y}
                  x2={jx}
                  y2={row.y + outerH / masonryJoints.length}
                  stroke={mortarColor}
                  strokeWidth={1.1}
                />
              ))}
            </g>
          ))}
        </g>
      )}

      {/* Radiating voussoir stones with subtle ablaq alternation */}
      <g clipPath={`url(#arch-spandrel-clip-${uid})`}>
        {voussoirs.map((v) => (
          <path
            key={v.idx}
            d={v.d}
            fill={
              v.isKeystone
                ? shade(pal.saffronLight, pal.paperDeep, 0.45)
                : v.isAlt
                  ? stoneWarm
                  : stoneLight
            }
            stroke={pal.ink}
            strokeWidth={1.3}
            strokeLinejoin="round"
            opacity={v.isKeystone ? 0.92 : 0.78}
          />
        ))}
      </g>

      {/* Impost capitals at the arch springing line */}
      {[-1, 1].map((side) => {
        const capX = side < 0 ? -outerHalfW - 4 : halfW - 6;
        const capW = spandrelPadding + 10;
        return (
          <g key={side}>
            <rect
              x={capX}
              y={springY - 6}
              width={capW}
              height={14}
              rx={2}
              fill={stoneLight}
              stroke={pal.ink}
              strokeWidth={strokeWidth * 0.78}
            />
            <line
              x1={capX + 3}
              y1={springY + 12}
              x2={capX + capW - 3}
              y2={springY + 12}
              stroke={pal.ink}
              strokeWidth={1.5}
              opacity={0.45}
            />
          </g>
        );
      })}

      {/* Outer cornice trim & inner crisp arch outline */}
      <rect
        x={-outerHalfW - 6}
        y={-outerH - 10}
        width={(outerHalfW + 6) * 2}
        height={14}
        rx={2}
        fill={stoneLight}
        stroke={pal.ink}
        strokeWidth={strokeWidth * 0.85}
      />
      <path
        d={outerFramePath}
        fill="none"
        stroke={pal.ink}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
      <path
        d={openingPath}
        fill="none"
        stroke={pal.ink}
        strokeWidth={strokeWidth * 1.08}
        strokeLinejoin="round"
      />
      {/* Subtle inner highlight fillet along arch intrados */}
      <path
        d={openingPath}
        fill="none"
        stroke={light.color}
        strokeWidth={1.5}
        opacity={0.22 + light.intensity * 0.22}
        transform={`translate(${(-light.castX * 1.8).toFixed(1)} -1.5)`}
      />
    </g>
  );
};

/* ============================================================================
 * 2. SandDunes — Multi-layered wind-sculpted desert ridges with highlight crests
 * ============================================================================ */

export type SandDunesProps = {
  pal: Palette;
  yBase?: number;
  xOffset?: number;
  width?: number;
  layers?: number;
  height?: number;
  windDrift?: number;
  t?: number;
  seed?: number;
  opacity?: number;
};

export const SandDunes: React.FC<SandDunesProps> = ({
  pal,
  yBase = 860,
  xOffset = -220,
  width = 1520,
  layers = 3,
  height = 220,
  windDrift = 0.25,
  t = 0,
  seed = 203,
  opacity = 1,
}) => {
  const uid = useId().replace(/:/g, "");
  const light = useLight();
  const shadowDir = light.castX < -0.1 ? -1 : 1;
  const layerCount = Math.max(1, Math.min(5, layers));

  const duneLayers = useMemo(() => {
    const rand = mulberry32(seed);
    return Array.from({ length: layerCount }, (_, idx) => {
      const depthNorm = layerCount === 1 ? 1 : idx / (layerCount - 1);
      const ridgeY = yBase - height * (1 - depthNorm * 0.62);
      const p1x = xOffset + width * (0.2 + rand() * 0.14);
      const p1y = ridgeY - (22 + rand() * 44) * (1 - depthNorm * 0.35);
      const p2x = xOffset + width * (0.52 + rand() * 0.16);
      const p2y = ridgeY + (10 + rand() * 24) - 24 * (1 - depthNorm * 0.4);
      const p3x = xOffset + width * (0.8 + rand() * 0.12);
      const p3y = ridgeY - (18 + rand() * 38) * (1 - depthNorm * 0.35);
      const bottomY = yBase + 260;

      const crestPath = [
        `M ${xOffset} ${(ridgeY + 26).toFixed(1)}`,
        `Q ${(xOffset + p1x) * 0.5} ${(p1y - 16).toFixed(1)} ${p1x.toFixed(1)} ${p1y.toFixed(1)}`,
        `C ${(p1x + p2x) * 0.46} ${(p1y + 38).toFixed(1)}, ${(p1x + p2x) * 0.58} ${(p2y - 26).toFixed(1)}, ${p2x.toFixed(1)} ${p2y.toFixed(1)}`,
        `Q ${(p2x + p3x) * 0.52} ${(p3y - 22).toFixed(1)} ${p3x.toFixed(1)} ${p3y.toFixed(1)}`,
        `T ${(xOffset + width).toFixed(1)} ${(ridgeY + 22).toFixed(1)}`,
      ].join(" ");

      const bodyPath = `${crestPath} L ${xOffset + width} ${bottomY} L ${xOffset} ${bottomY} Z`;

      // Slip-face shadow polygons cascading down from the two primary peaks along light azimuth
      const shadowPathA = `M ${p1x.toFixed(1)} ${p1y.toFixed(1)} C ${(p1x + shadowDir * 70).toFixed(1)} ${(p1y + 42).toFixed(1)}, ${(p1x + shadowDir * 150).toFixed(1)} ${(p1y + 85).toFixed(1)}, ${(p1x + shadowDir * 240).toFixed(1)} ${(ridgeY + 130).toFixed(1)} L ${(p1x - shadowDir * 18).toFixed(1)} ${(ridgeY + 125).toFixed(1)} Q ${(p1x - shadowDir * 8).toFixed(1)} ${(p1y + 48).toFixed(1)} ${p1x.toFixed(1)} ${p1y.toFixed(1)} Z`;
      const shadowPathB = `M ${p3x.toFixed(1)} ${p3y.toFixed(1)} C ${(p3x + shadowDir * 64).toFixed(1)} ${(p3y + 40).toFixed(1)}, ${(p3x + shadowDir * 145).toFixed(1)} ${(p3y + 88).toFixed(1)}, ${(p3x + shadowDir * 220).toFixed(1)} ${(ridgeY + 135).toFixed(1)} L ${(p3x - shadowDir * 24).toFixed(1)} ${(ridgeY + 130).toFixed(1)} Q ${(p3x - shadowDir * 10).toFixed(1)} ${(p3y + 46).toFixed(1)} ${p3x.toFixed(1)} ${p3y.toFixed(1)} Z`;

      const ripples = Array.from({ length: 7 }, () => ({
        x: xOffset + 120 + rand() * (width - 240),
        y: ridgeY + 28 + rand() * 75,
        len: 48 + rand() * 92,
        amp: 3 + rand() * 5,
      }));

      return {
        idx,
        depthNorm,
        crestPath,
        bodyPath,
        shadowPathA,
        shadowPathB,
        ripples,
      };
    });
  }, [layerCount, yBase, xOffset, width, height, seed, shadowDir]);

  const highlightColor = shade(light.color, pal.cream, 0.35);

  return (
    <g opacity={opacity}>
      <defs>
        {duneLayers.map((d) => {
          const topCol =
            d.depthNorm < 0.4
              ? shade(pal.hillFar, pal.skyBottom, 0.3)
              : d.depthNorm < 0.8
                ? shade(pal.ground, pal.saffronLight, 0.22)
                : pal.ground;
          const botCol =
            d.depthNorm < 0.4
              ? shade(pal.hillFar, pal.groundDeep, 0.35)
              : shade(pal.groundDeep, pal.ink, 0.14 * d.depthNorm);
          return (
            <linearGradient
              key={d.idx}
              id={`dune-grad-${d.idx}-${uid}`}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor={topCol} />
              <stop offset="100%" stopColor={botCol} />
            </linearGradient>
          );
        })}
      </defs>

      {duneLayers.map((d) => {
        const valleyColor = shade(pal.groundDeep, light.shadowColor, 0.24 + d.depthNorm * 0.16);
        const crestOpacity = (0.28 + d.depthNorm * 0.38) * (0.65 + light.intensity * 0.35);
        const driftX = Math.sin(t * 0.5 + d.idx * 1.4) * windDrift * 14;
        return (
          <g key={d.idx}>
            <path d={d.bodyPath} fill={`url(#dune-grad-${d.idx}-${uid})`} />
            <path
              d={d.shadowPathA}
              fill={valleyColor}
              opacity={0.28 + d.depthNorm * 0.18}
            />
            <path
              d={d.shadowPathB}
              fill={valleyColor}
              opacity={0.26 + d.depthNorm * 0.16}
            />
            {/* Sunlit highlight crest */}
            <path
              d={d.crestPath}
              fill="none"
              stroke={highlightColor}
              strokeWidth={2.4 + d.depthNorm * 1.4}
              strokeLinecap="round"
              opacity={crestOpacity}
            />
            <path
              d={d.crestPath}
              fill="none"
              stroke={pal.ink}
              strokeWidth={1.2 + d.depthNorm * 1.1}
              strokeLinecap="round"
              opacity={0.18 + d.depthNorm * 0.22}
            />
            {/* Wind-sculpted surface ripples on nearer dunes */}
            {d.depthNorm >= 0.45 &&
              d.ripples.map((rp, rIdx) => (
                <path
                  key={rIdx}
                  d={`M ${(rp.x + driftX * 0.35).toFixed(1)} ${rp.y.toFixed(1)} Q ${(rp.x + rp.len * 0.5 + driftX * 0.35).toFixed(1)} ${(rp.y - rp.amp).toFixed(1)} ${(rp.x + rp.len + driftX * 0.35).toFixed(1)} ${rp.y.toFixed(1)}`}
                  fill="none"
                  stroke={rIdx % 2 === 0 ? highlightColor : valleyColor}
                  strokeWidth={1.5}
                  strokeLinecap="round"
                  opacity={0.22 + d.depthNorm * 0.12}
                />
              ))}
          </g>
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 3. PalmCluster — Multi-depth stylized date palms swaying gently with t
 * ============================================================================ */

export type PalmClusterProps = {
  pal: Palette;
  x?: number;
  y?: number;
  scale?: number;
  count?: number;
  t?: number;
  wind?: number;
  withDates?: boolean;
  seed?: number;
  opacity?: number;
};

export const PalmCluster: React.FC<PalmClusterProps> = ({
  pal,
  x = 240,
  y = 870,
  scale = 1,
  count = 3,
  t = 0,
  wind = 1,
  withDates = true,
  seed = 307,
  opacity = 1,
}) => {
  const uid = useId().replace(/:/g, "");
  const light = useLight();
  const shadowGeo = computeShadowGeometry(light);
  const elevNorm = clamp01((light.elevation - 5) / 80);
  const palmCount = Math.max(1, Math.min(5, count));

  const palms = useMemo(() => {
    const rand = mulberry32(seed);
    const presets = [
      { dx: -44, dy: -8, s: 0.72, lean: -28, h: 250, depth: 0 },
      { dx: 0, dy: 0, s: 1.0, lean: 22, h: 310, depth: 2 },
      { dx: 62, dy: 6, s: 0.84, lean: 44, h: 268, depth: 1 },
      { dx: -82, dy: 4, s: 0.66, lean: -48, h: 226, depth: 0 },
      { dx: 102, dy: -4, s: 0.62, lean: 58, h: 215, depth: 0 },
    ];
    return presets.slice(0, palmCount).map((p, idx) => {
      const frondCount = 11;
      const fronds = Array.from({ length: frondCount }, (_, fIdx) => ({
        angle: -Math.PI * 0.96 + (fIdx / (frondCount - 1)) * Math.PI * 1.08,
        length: 84 + rand() * 36,
        droop: 10 + rand() * 16,
        phase: rand() * Math.PI * 2,
      }));
      return {
        ...p,
        idx,
        phase: rand() * Math.PI * 2,
        fronds,
      };
    });
  }, [palmCount, seed]);

  const trunkLight = shade(pal.wood, pal.cream, 0.28);
  const trunkDark = shade(pal.wood, pal.ink, 0.34);
  const frondDark = shade(pal.olive, pal.ink, 0.32);

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <defs>
        <linearGradient
          id={`palm-trunk-${uid}`}
          x1={light.castX > 0 ? "0" : "1"}
          y1="0"
          x2={light.castX > 0 ? "1" : "0"}
          y2="0"
        >
          <stop offset="0%" stopColor={trunkLight} />
          <stop offset="50%" stopColor={pal.wood} />
          <stop offset="100%" stopColor={trunkDark} />
        </linearGradient>
        <linearGradient
          id={`palm-frond-${uid}`}
          x1={light.castX > 0 ? "0" : "1"}
          y1="0"
          x2={light.castX > 0 ? "1" : "0"}
          y2="1"
        >
          <stop offset="0%" stopColor={frondDark} />
          <stop offset="55%" stopColor={pal.olive} />
          <stop offset="100%" stopColor={pal.oliveLight} />
        </linearGradient>
      </defs>

      {/* Shared oasis ground shadow */}
      <ellipse
        cx={shadowGeo.contactOffsetX * 1.15}
        cy={6 + shadowGeo.contactOffsetY * 0.45}
        rx={(56 + palmCount * 18) * (0.9 + (1 - elevNorm) * 0.32)}
        ry={13}
        fill={light.shadowColor}
        opacity={clamp01(0.12 + light.intensity * 0.14)}
      />

      {palms
        .slice()
        .sort((a, b) => a.depth - b.depth)
        .map((palm) => {
          const sway = Math.sin(t * 0.9 + palm.phase) * 4.5 * wind;
          const topX = palm.lean + sway;
          const topY = -palm.h;
          const midX = palm.lean * 0.42 + sway * 0.35;
          const midY = -palm.h * 0.52;
          const dimOpacity = palm.depth === 0 ? 0.78 : 1;

          return (
            <g
              key={palm.idx}
              transform={`translate(${palm.dx} ${palm.dy}) scale(${palm.s})`}
              opacity={dimOpacity}
            >
              {/* Tapered curved trunk */}
              <path
                d={`M -13 0 Q ${midX - 8} ${midY} ${topX - 5} ${topY} L ${topX + 5} ${topY} Q ${midX + 10} ${midY} 13 0 Z`}
                fill={`url(#palm-trunk-${uid})`}
                stroke={pal.ink}
                strokeWidth={2.6}
                strokeLinejoin="round"
              />

              {/* Trunk bark rings */}
              {Array.from({ length: 8 }, (_, rIdx) => {
                const frac = (rIdx + 1) / 9;
                const rx =
                  (1 - frac) * (1 - frac) * 0 +
                  2 * (1 - frac) * frac * midX +
                  frac * frac * topX;
                const ry = -palm.h * frac;
                const half = 11 - frac * 5.5;
                return (
                  <path
                    key={rIdx}
                    d={`M ${(rx - half).toFixed(1)} ${ry.toFixed(1)} Q ${rx.toFixed(1)} ${(ry + 4).toFixed(1)} ${(rx + half).toFixed(1)} ${ry.toFixed(1)}`}
                    fill="none"
                    stroke={pal.ink}
                    strokeWidth={1.3}
                    opacity={0.28}
                  />
                );
              })}

              {/* Crown fronds */}
              <g transform={`translate(${topX.toFixed(1)} ${topY.toFixed(1)})`}>
                <ellipse cx={0} cy={3} rx={18} ry={11} fill={frondDark} opacity={0.8} />
                {palm.fronds.map((frond, fIdx) => {
                  const localSway = Math.sin(t * 1.15 + frond.phase) * 0.032 * wind;
                  const ang = frond.angle + localSway;
                  const tipX = Math.cos(ang) * frond.length;
                  const tipY = Math.sin(ang) * frond.length * 0.76 + frond.droop;
                  const cx1 = Math.cos(ang - 0.28) * frond.length * 0.52;
                  const cy1 = Math.sin(ang - 0.28) * frond.length * 0.42;
                  const cx2 = tipX * 0.76;
                  const cy2 = tipY * 0.84;
                  const leafPath = `M 0 0 C ${cx1.toFixed(1)} ${cy1.toFixed(1)} ${cx2.toFixed(1)} ${cy2.toFixed(1)} ${tipX.toFixed(1)} ${tipY.toFixed(1)} C ${(tipX * 0.68).toFixed(1)} ${(tipY * 0.72 + 12).toFixed(1)} ${(cx1 * 0.48).toFixed(1)} ${(cy1 * 0.52 + 10).toFixed(1)} 0 0 Z`;

                  return (
                    <g key={fIdx}>
                      <path
                        d={leafPath}
                        fill={`url(#palm-frond-${uid})`}
                        stroke={pal.ink}
                        strokeWidth={1.8}
                        strokeLinejoin="round"
                      />
                      <path
                        d={`M 0 0 Q ${cx1.toFixed(1)} ${cy1.toFixed(1)} ${tipX.toFixed(1)} ${tipY.toFixed(1)}`}
                        fill="none"
                        stroke={pal.oliveLight}
                        strokeWidth={1.1}
                        opacity={0.55}
                      />
                    </g>
                  );
                })}

                {/* Hanging golden-amber date clusters */}
                {withDates && palm.depth > 0 && (
                  <g transform="translate(0 8)">
                    {[-14, 12].map((dx, cIdx) => (
                      <g key={cIdx} transform={`translate(${dx} 0)`}>
                        <line
                          x1={0}
                          y1={-4}
                          x2={0}
                          y2={14}
                          stroke={pal.ink}
                          strokeWidth={1.8}
                        />
                        {Array.from({ length: 6 }, (_, dIdx) => (
                          <ellipse
                            key={dIdx}
                            cx={((dIdx % 3) - 1) * 6.5}
                            cy={12 + Math.floor(dIdx / 3) * 9}
                            rx={4.2}
                            ry={5.6}
                            fill={dIdx % 2 === 0 ? pal.date : pal.saffron}
                            stroke={pal.ink}
                            strokeWidth={1.1}
                          />
                        ))}
                      </g>
                    ))}
                  </g>
                )}
              </g>
            </g>
          );
        })}
    </g>
  );
};

/* ============================================================================
 * 4. VolumetricBeam — Soft angled god-ray / Noor light shaft
 * ============================================================================ */

export type VolumetricBeamProps = {
  pal: Palette;
  x?: number;
  y?: number;
  width?: number;
  length?: number;
  /** Angle in degrees (positive tilts beam to the right as it descends) */
  angle?: number;
  intensity?: number;
  t?: number;
  motes?: boolean;
  seed?: number;
  color?: string;
};

export const VolumetricBeam: React.FC<VolumetricBeamProps> = ({
  pal,
  x = 540,
  y = -40,
  width = 240,
  length = 1020,
  angle = -16,
  intensity = 0.65,
  t = 0,
  motes = true,
  seed = 401,
  color,
}) => {
  const uid = useId().replace(/:/g, "");
  const beamColor = color ?? pal.sunGlow;
  const coreColor = shade(beamColor, pal.cream, 0.55);
  const clampedIntensity = clamp01(intensity);

  const particles = useMemo(() => {
    const rand = mulberry32(seed);
    return Array.from({ length: 18 }, () => ({
      u: (rand() - 0.5) * 1.4,
      v: rand(),
      r: 1.4 + rand() * 2.6,
      speed: 0.04 + rand() * 0.06,
      phase: rand() * Math.PI * 2,
    }));
  }, [seed]);

  if (clampedIntensity <= 0.01) return null;

  const pulse = 0.88 + 0.12 * Math.sin(t * 0.85 + seed * 0.1);
  const topHalf = width * 0.24;
  const botHalf = width * 0.78;

  return (
    <g
      transform={`translate(${x} ${y}) rotate(${angle})`}
      opacity={clampedIntensity * pulse}
      pointerEvents="none"
    >
      <defs>
        <linearGradient id={`beam-outer-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={beamColor} stopOpacity={0.34} />
          <stop offset="55%" stopColor={pal.saffronLight} stopOpacity={0.14} />
          <stop offset="100%" stopColor={beamColor} stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`beam-core-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={coreColor} stopOpacity={0.48} />
          <stop offset="48%" stopColor={beamColor} stopOpacity={0.22} />
          <stop offset="100%" stopColor={beamColor} stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Wide atmospheric outer light cone */}
      <polygon
        points={`${-topHalf * 1.45},0 ${topHalf * 1.45},0 ${botHalf * 1.45},${length} ${-botHalf * 1.45},${length}`}
        fill={`url(#beam-outer-${uid})`}
      />
      {/* Mid volumetric shaft */}
      <polygon
        points={`${-topHalf},0 ${topHalf},0 ${botHalf},${length} ${-botHalf},${length}`}
        fill={`url(#beam-core-${uid})`}
      />
      {/* Bright luminous heart beam */}
      <polygon
        points={`${-topHalf * 0.42},0 ${topHalf * 0.42},0 ${botHalf * 0.36},${length * 0.88} ${-botHalf * 0.36},${length * 0.88}`}
        fill={`url(#beam-core-${uid})`}
        opacity={0.72}
      />

      {/* Floating illuminated dust / Noor motes inside the shaft */}
      {motes &&
        particles.map((pt, idx) => {
          const vPos = ((pt.v + t * pt.speed) % 1 + 1) % 1;
          const halfSpan = topHalf + (botHalf - topHalf) * vPos;
          const px = pt.u * halfSpan * 0.72 + Math.sin(t * 0.9 + pt.phase) * 10;
          const py = vPos * length * 0.9;
          const fade = Math.sin(vPos * Math.PI);
          return (
            <circle
              key={idx}
              cx={px}
              cy={py}
              r={pt.r}
              fill={coreColor}
              opacity={fade * 0.78}
            />
          );
        })}
    </g>
  );
};

/* ============================================================================
 * 5. WaterRipple — Shimmering animated water surface plane and specular lines
 * ============================================================================ */

export type WaterRippleProps = {
  pal: Palette;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  t?: number;
  speed?: number;
  waveAmplitude?: number;
  seed?: number;
  opacity?: number;
};

export const WaterRipple: React.FC<WaterRippleProps> = ({
  pal,
  x = -120,
  y = 760,
  width = 1320,
  height = 240,
  t = 0,
  speed = 1,
  waveAmplitude = 4,
  seed = 509,
  opacity = 1,
}) => {
  const uid = useId().replace(/:/g, "");

  const ripples = useMemo(() => {
    const rand = mulberry32(seed);
    return Array.from({ length: 24 }, (_, idx) => {
      const depth = idx / 23;
      return {
        x: rand() * width,
        y: 12 + depth * (height - 26),
        len: 36 + depth * 96 + rand() * 34,
        thickness: 1.4 + depth * 2.1,
        phase: rand() * Math.PI * 2,
        drift: 16 + depth * 26,
        isShimmer: rand() > 0.42,
      };
    });
  }, [width, height, seed]);

  const shimmerColor = shade(pal.cream, pal.sunGlow, 0.35);

  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity}>
      <defs>
        <linearGradient id={`water-surf-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={shade(pal.water, pal.skyBottom, 0.25)} />
          <stop offset="45%" stopColor={pal.water} />
          <stop offset="100%" stopColor={pal.waterDeep} />
        </linearGradient>
        <linearGradient id={`water-glint-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={shimmerColor} stopOpacity={0} />
          <stop offset="50%" stopColor={shimmerColor} stopOpacity={0.28} />
          <stop offset="100%" stopColor={shimmerColor} stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Main water surface plane */}
      <rect x={0} y={0} width={width} height={height} fill={`url(#water-surf-${uid})`} />

      {/* Center sunlit reflection band */}
      <rect
        x={width * 0.2}
        y={4}
        width={width * 0.6}
        height={height * 0.85}
        fill={`url(#water-glint-${uid})`}
      />

      {/* Horizon shoreline contour */}
      <line
        x1={0}
        y1={1}
        x2={width}
        y2={1}
        stroke={shimmerColor}
        strokeWidth={2}
        opacity={0.42}
      />

      {/* Drifting shimmering surface ripples */}
      {ripples.map((rp, idx) => {
        const rx = ((rp.x + t * rp.drift * speed) % (width + rp.len)) - rp.len;
        const bob = Math.sin(t * 1.8 * speed + rp.phase) * waveAmplitude;
        const twinkle = 0.45 + 0.55 * Math.abs(Math.sin(t * 1.4 + rp.phase));
        return (
          <path
            key={idx}
            d={`M ${rx.toFixed(1)} ${rp.y.toFixed(1)} Q ${(rx + rp.len * 0.28).toFixed(1)} ${(rp.y - bob).toFixed(1)} ${(rx + rp.len * 0.54).toFixed(1)} ${rp.y.toFixed(1)} T ${(rx + rp.len).toFixed(1)} ${rp.y.toFixed(1)}`}
            fill="none"
            stroke={rp.isShimmer ? shimmerColor : pal.waterDeep}
            strokeWidth={rp.thickness}
            strokeLinecap="round"
            opacity={(rp.isShimmer ? 0.58 : 0.34) * twinkle}
          />
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 6. CloudBank — Layered painterly drifting clouds
 * ============================================================================ */

export type CloudBankProps = {
  pal: Palette;
  y?: number;
  xOffset?: number;
  width?: number;
  count?: number;
  scale?: number;
  t?: number;
  speed?: number;
  seed?: number;
  opacity?: number;
};

export const CloudBank: React.FC<CloudBankProps> = ({
  pal,
  y = 210,
  xOffset = -180,
  width = 1440,
  count = 5,
  scale = 1,
  t = 0,
  speed = 12,
  seed = 613,
  opacity = 0.82,
}) => {
  const uid = useId().replace(/:/g, "");
  const cloudCount = Math.max(1, Math.min(10, count));

  const clouds = useMemo(() => {
    const rand = mulberry32(seed);
    return Array.from({ length: cloudCount }, (_, idx) => ({
      baseX: (idx / cloudCount) * width + rand() * 140,
      dy: (rand() - 0.5) * 140,
      s: (0.68 + rand() * 0.56) * scale,
      speedMul: 0.72 + rand() * 0.55,
      op: 0.65 + rand() * 0.32,
    }));
  }, [cloudCount, width, scale, seed]);

  const litTop = shade(pal.cream, pal.sunGlow, 0.22);
  const bodyTone = shade(pal.cream, pal.skyBottom, 0.38);
  const bellyTone = shade(pal.skyBottom, pal.hillFar, 0.42);

  return (
    <g opacity={opacity} pointerEvents="none">
      <defs>
        <linearGradient id={`cloud-body-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={litTop} />
          <stop offset="68%" stopColor={bodyTone} />
          <stop offset="100%" stopColor={bellyTone} />
        </linearGradient>
      </defs>

      {clouds.map((c, idx) => {
        const span = width + 360;
        const cx = xOffset - 180 + (((c.baseX + t * speed * c.speedMul) % span + span) % span);
        const cy = y + c.dy;
        return (
          <g
            key={idx}
            transform={`translate(${cx.toFixed(1)} ${cy.toFixed(1)}) scale(${c.s.toFixed(2)})`}
            opacity={c.op}
          >
            {/* Soft flat shaded base */}
            <ellipse cx={0} cy={18} rx={118} ry={22} fill={bellyTone} opacity={0.55} />
            {/* Painterly cloud billows */}
            <circle cx={-62} cy={4} r={34} fill={`url(#cloud-body-${uid})`} opacity={0.86} />
            <circle cx={64} cy={8} r={30} fill={`url(#cloud-body-${uid})`} opacity={0.84} />
            <circle cx={-24} cy={-8} r={44} fill={`url(#cloud-body-${uid})`} />
            <circle cx={24} cy={-4} r={38} fill={`url(#cloud-body-${uid})`} />
            {/* Sunlit upper rim highlights */}
            <ellipse cx={-20} cy={-26} rx={32} ry={12} fill={litTop} opacity={0.62} />
            <ellipse cx={26} cy={-20} rx={24} ry={9} fill={litTop} opacity={0.52} />
          </g>
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 7. LanternGlow — Hanging brass/clay lantern with flickering warm radial halo
 * ============================================================================ */

export type LanternGlowProps = {
  pal: Palette;
  x?: number;
  y?: number;
  scale?: number;
  chainLength?: number;
  t?: number;
  flicker?: number;
  variant?: "brass" | "clay";
  opacity?: number;
  seed?: number;
};

export const LanternGlow: React.FC<LanternGlowProps> = ({
  pal,
  x = 220,
  y = 140,
  scale = 1,
  chainLength = 90,
  t = 0,
  flicker = 1,
  variant = "brass",
  opacity = 1,
  seed = 709,
}) => {
  const uid = useId().replace(/:/g, "");
  const light = useLight();
  const metalHighlightStop =
    light.castX > 0.15 ? "28%" : light.castX < -0.15 ? "72%" : "48%";
  const swayDeg = Math.sin(t * 1.15 + seed * 0.37) * 2.4;
  const flickerWave =
    1 +
    (Math.sin(t * 7.3 + seed) * 0.055 + Math.cos(t * 11.7 + seed * 1.3) * 0.035) *
      clamp01(flicker);

  const metalBody =
    variant === "clay"
      ? pal.terracotta
      : shade(pal.saffron, pal.wood, 0.45);
  const metalShade = shade(metalBody, pal.ink, 0.38);
  const haloInner = shade(pal.cream, pal.sunGlow, 0.35);

  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale}) rotate(${swayDeg.toFixed(2)})`}
      opacity={opacity}
    >
      <defs>
        <radialGradient id={`lantern-halo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={haloInner} stopOpacity={0.82} />
          <stop offset="28%" stopColor={pal.sunGlow} stopOpacity={0.44} />
          <stop offset="65%" stopColor={pal.saffron} stopOpacity={0.14} />
          <stop offset="100%" stopColor={pal.saffron} stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`lantern-metal-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={metalShade} />
          <stop offset={metalHighlightStop} stopColor={metalBody} />
          <stop offset="100%" stopColor={metalShade} />
        </linearGradient>
      </defs>

      {/* Suspension chain */}
      <line
        x1={0}
        y1={0}
        x2={0}
        y2={chainLength}
        stroke={pal.ink}
        strokeWidth={2.4}
        strokeDasharray="6 4"
      />
      <circle
        cx={0}
        cy={chainLength}
        r={5}
        fill="none"
        stroke={pal.ink}
        strokeWidth={2.2}
      />

      {/* Lantern assembly positioned at end of chain */}
      <g transform={`translate(0 ${chainLength + 8})`}>
        {/* Flickering ambient warm radial glow */}
        <circle
          cx={0}
          cy={38}
          r={138 * flickerWave}
          fill={`url(#lantern-halo-${uid})`}
          pointerEvents="none"
        />

        {variant === "brass" ? (
          <>
            {/* Pointed pierced brass dome cap */}
            <path
              d="M 0 -4 Q 16 10 22 20 L -22 20 Q -16 10 0 -4 Z"
              fill={`url(#lantern-metal-${uid})`}
              stroke={pal.ink}
              strokeWidth={2.2}
              strokeLinejoin="round"
            />
            {/* Pierced hexagonal lantern chamber */}
            <path
              d="M -20 20 L -15 58 L 15 58 L 20 20 Z"
              fill={pal.sunGlow}
              stroke={pal.ink}
              strokeWidth={2.4}
              strokeLinejoin="round"
            />
            {/* Inner flickering flame core */}
            <ellipse
              cx={0}
              cy={40}
              rx={7 * flickerWave}
              ry={12 * flickerWave}
              fill={pal.cream}
              opacity={0.95}
            />
            {/* Vertical brass mullions & filigree arch */}
            <path
              d="M -9 20 L -7 58 M 9 20 L 7 58 M -18 32 Q 0 22 18 32"
              fill="none"
              stroke={metalShade}
              strokeWidth={2}
            />
            {/* Base collar and finial drop */}
            <path
              d="M -18 58 L 18 58 L 10 68 L -10 68 Z"
              fill={`url(#lantern-metal-${uid})`}
              stroke={pal.ink}
              strokeWidth={2}
              strokeLinejoin="round"
            />
            <path
              d="M 0 68 L 0 78"
              stroke={pal.ink}
              strokeWidth={2.2}
              strokeLinecap="round"
            />
            <circle cx={0} cy={80} r={3.2} fill={metalBody} stroke={pal.ink} strokeWidth={1.6} />
          </>
        ) : (
          <>
            {/* Clay vessel lantern */}
            <path
              d="M -14 8 C -24 22 -24 50 -14 64 L 14 64 C 24 50 24 22 14 8 Z"
              fill={`url(#lantern-metal-${uid})`}
              stroke={pal.ink}
              strokeWidth={2.4}
              strokeLinejoin="round"
            />
            {/* Arched clay cutout window */}
            <path
              d="M -9 52 L -9 30 Q 0 18 9 30 L 9 52 Z"
              fill={pal.sunGlow}
              stroke={pal.ink}
              strokeWidth={1.6}
            />
            <ellipse
              cx={0}
              cy={40}
              rx={5.5 * flickerWave}
              ry={9.5 * flickerWave}
              fill={pal.cream}
            />
            <rect
              x={-16}
              y={4}
              width={32}
              height={7}
              rx={3}
              fill={metalShade}
              stroke={pal.ink}
              strokeWidth={1.8}
            />
          </>
        )}
      </g>
    </g>
  );
};

/* ============================================================================
 * 8. StarField — Twinkling deterministic multi-tier starfield + crescent moon
 * ============================================================================ */

export type StarFieldProps = {
  pal: Palette;
  xOffset?: number;
  yOffset?: number;
  width?: number;
  height?: number;
  count?: number;
  t?: number;
  intensity?: number;
  seed?: number;
  crescentMoon?: boolean;
  moonX?: number;
  moonY?: number;
  moonRadius?: number;
};

export const StarField: React.FC<StarFieldProps> = ({
  pal,
  xOffset = -80,
  yOffset = 20,
  width = 1240,
  height = 520,
  count = 64,
  t = 0,
  intensity = 1,
  seed = 811,
  crescentMoon = false,
  moonX = 830,
  moonY = 175,
  moonRadius = 38,
}) => {
  const uid = useId().replace(/:/g, "");
  const clampedIntensity = clamp01(intensity);

  const stars = useMemo(() => {
    const rand = mulberry32(seed);
    return Array.from({ length: count }, (_, idx) => {
      const tier = idx % 11 === 0 ? 2 : idx % 3 === 0 ? 1 : 0;
      return {
        x: xOffset + rand() * width,
        y: yOffset + rand() * height,
        r: tier === 2 ? 2.4 + rand() * 1.4 : tier === 1 ? 1.4 + rand() * 1.1 : 0.7 + rand() * 0.8,
        tier,
        phase: rand() * Math.PI * 2,
        speed: 0.65 + rand() * 1.4,
        warm: rand() > 0.65,
      };
    });
  }, [count, xOffset, yOffset, width, height, seed]);

  if (clampedIntensity <= 0.01) return null;

  return (
    <g opacity={clampedIntensity} pointerEvents="none">
      <defs>
        <radialGradient id={`moon-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={pal.cream} stopOpacity={0.42} />
          <stop offset="45%" stopColor={pal.sunGlow} stopOpacity={0.18} />
          <stop offset="100%" stopColor={pal.sunGlow} stopOpacity={0} />
        </radialGradient>
        {crescentMoon && (
          <mask id={`crescent-mask-${uid}`}>
            <rect
              x={moonX - moonRadius * 2}
              y={moonY - moonRadius * 2}
              width={moonRadius * 4}
              height={moonRadius * 4}
              fill="white"
            />
            <circle
              cx={moonX - moonRadius * 0.38}
              cy={moonY - moonRadius * 0.16}
              r={moonRadius * 0.88}
              fill="black"
            />
          </mask>
        )}
      </defs>

      {stars.map((s, idx) => {
        const twinkle = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
        const fill = s.warm ? pal.saffronLight : pal.cream;
        return (
          <g key={idx} opacity={twinkle}>
            <circle cx={s.x} cy={s.y} r={s.r} fill={fill} />
            {s.tier === 2 && (
              <path
                d={`M ${s.x - s.r * 3.2} ${s.y} L ${s.x + s.r * 3.2} ${s.y} M ${s.x} ${s.y - s.r * 3.2} L ${s.x} ${s.y + s.r * 3.2}`}
                stroke={fill}
                strokeWidth={1.1}
                strokeLinecap="round"
                opacity={0.75}
              />
            )}
          </g>
        );
      })}

      {crescentMoon && (
        <g>
          <circle
            cx={moonX}
            cy={moonY}
            r={moonRadius * 2.8}
            fill={`url(#moon-glow-${uid})`}
          />
          <circle
            cx={moonX}
            cy={moonY}
            r={moonRadius}
            fill={pal.cream}
            mask={`url(#crescent-mask-${uid})`}
          />
        </g>
      )}
    </g>
  );
};

/* ============================================================================
 * 9. ArchitecturalWall — Textured sandstone/plaster wall with masonry & niches
 * ============================================================================ */

export type ArchitecturalWallProps = {
  pal: Palette;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  niches?: number;
  courses?: number;
  coping?: boolean;
  seed?: number;
  opacity?: number;
};

export const ArchitecturalWall: React.FC<ArchitecturalWallProps> = ({
  pal,
  x = -80,
  y = 480,
  width = 1240,
  height = 420,
  niches = 3,
  courses = 9,
  coping = true,
  seed = 919,
  opacity = 1,
}) => {
  const uid = useId().replace(/:/g, "");
  const light = useLight();
  const nicheShadowLeft = light.castX >= 0;

  const plasterLight = shade(pal.paper, pal.cream, 0.3);
  const plasterMid = pal.paperDeep;
  const plasterWarm = shade(pal.ground, pal.paperDeep, 0.5);
  const mortarColor = shade(pal.inkSoft, pal.groundDeep, 0.3);
  const nicheRecess = shade(pal.groundDeep, pal.ink, 0.44);

  const masonry = useMemo(() => {
    const rand = mulberry32(seed);
    const courseH = height / Math.max(2, courses);
    const blocks: Array<{
      x: number;
      y: number;
      w: number;
      h: number;
      tint: number;
    }> = [];
    for (let row = 0; row < courses; row++) {
      const rowY = row * courseH;
      const offset = (row % 2) * 38;
      let cursor = -offset;
      while (cursor < width) {
        const bw = 66 + rand() * 32;
        if (rand() > 0.62) {
          blocks.push({
            x: cursor,
            y: rowY,
            w: bw,
            h: courseH,
            tint: rand(),
          });
        }
        cursor += bw;
      }
    }
    return { courseH, blocks };
  }, [width, height, courses, seed]);

  const nichePositions = useMemo(() => {
    if (niches <= 0) return [];
    const span = width / (niches + 1);
    return Array.from({ length: niches }, (_, idx) => span * (idx + 1));
  }, [niches, width]);

  const nicheW = Math.min(72, width / Math.max(4, niches * 3.2));
  const nicheH = Math.min(138, height * 0.42);
  const nicheTopY = height * 0.22;

  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity}>
      <defs>
        <linearGradient id={`wall-face-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={plasterLight} />
          <stop offset="65%" stopColor={plasterMid} />
          <stop offset="100%" stopColor={plasterWarm} />
        </linearGradient>
        <linearGradient id={`wall-ao-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={light.shadowColor} stopOpacity={0} />
          <stop offset="100%" stopColor={light.shadowColor} stopOpacity={0.32} />
        </linearGradient>
        <linearGradient id={`wall-niche-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={light.shadowColor} stopOpacity={0.48} />
          <stop offset="55%" stopColor={nicheRecess} stopOpacity={0.34} />
          <stop offset="100%" stopColor={plasterWarm} stopOpacity={0.18} />
        </linearGradient>
        <clipPath id={`wall-clip-${uid}`}>
          <rect x={0} y={0} width={width} height={height} />
        </clipPath>
      </defs>

      {/* Base wall surface */}
      <rect
        x={0}
        y={0}
        width={width}
        height={height}
        fill={`url(#wall-face-${uid})`}
        stroke={pal.ink}
        strokeWidth={2.4}
      />

      {/* Running-bond masonry texture & subtle weathered stone patches */}
      <g clipPath={`url(#wall-clip-${uid})`}>
        {masonry.blocks.map((blk, idx) => (
          <rect
            key={idx}
            x={blk.x}
            y={blk.y}
            width={blk.w}
            height={blk.h}
            fill={blk.tint > 0.5 ? plasterLight : plasterWarm}
            opacity={0.26}
          />
        ))}
        {Array.from({ length: courses }, (_, rIdx) => {
          const ly = rIdx * masonry.courseH;
          return (
            <line
              key={rIdx}
              x1={0}
              y1={ly}
              x2={width}
              y2={ly}
              stroke={mortarColor}
              strokeWidth={1.2}
              opacity={0.22}
            />
          );
        })}

        {/* Recessed pointed niche alcoves */}
        {nichePositions.map((nx, idx) => {
          const halfNW = nicheW * 0.5;
          const archSpring = nicheTopY + nicheH * 0.36;
          const nicheBottom = nicheTopY + nicheH;
          const nichePath = `M ${nx - halfNW} ${nicheBottom} L ${nx - halfNW} ${archSpring} Q ${nx - halfNW} ${nicheTopY + 8} ${nx} ${nicheTopY} Q ${nx + halfNW} ${nicheTopY + 8} ${nx + halfNW} ${archSpring} L ${nx + halfNW} ${nicheBottom} Z`;
          return (
            <g key={idx}>
              <path
                d={nichePath}
                fill={`url(#wall-niche-${uid})`}
                stroke={pal.ink}
                strokeWidth={2}
                strokeLinejoin="round"
              />
              {/* Inner directional cast shadow for recessed relief */}
              <path
                d={
                  nicheShadowLeft
                    ? `M ${nx - halfNW + 2} ${nicheBottom - 2} L ${nx - halfNW + 2} ${archSpring} Q ${nx - halfNW + 2} ${nicheTopY + 12} ${nx} ${nicheTopY + 3}`
                    : `M ${nx + halfNW - 2} ${nicheBottom - 2} L ${nx + halfNW - 2} ${archSpring} Q ${nx + halfNW - 2} ${nicheTopY + 12} ${nx} ${nicheTopY + 3}`
                }
                fill="none"
                stroke={light.shadowColor}
                strokeWidth={4}
                opacity={0.16 + light.intensity * 0.14}
              />
              {/* Carved sill ledge */}
              <rect
                x={nx - halfNW - 5}
                y={nicheBottom - 2}
                width={nicheW + 10}
                height={7}
                rx={1.5}
                fill={plasterLight}
                stroke={pal.ink}
                strokeWidth={1.6}
              />
            </g>
          );
        })}

        {/* Ground-contact ambient occlusion gradient */}
        <rect
          x={0}
          y={height * 0.72}
          width={width}
          height={height * 0.28}
          fill={`url(#wall-ao-${uid})`}
        />
      </g>

      {/* Upper coping stone cornice */}
      {coping && (
        <g>
          <rect
            x={-6}
            y={-12}
            width={width + 12}
            height={16}
            rx={2}
            fill={plasterLight}
            stroke={pal.ink}
            strokeWidth={2.2}
          />
          <line
            x1={-4}
            y1={7 + light.castY * 3}
            x2={width + 4}
            y2={7 + light.castY * 3}
            stroke={light.shadowColor}
            strokeWidth={1.6}
            opacity={0.22 + light.intensity * 0.12}
          />
        </g>
      )}
    </g>
  );
};

/* ============================================================================
 * 10. MountainRidge — Parallax mountain ridges with LightRig lit/shaded facets
 * ============================================================================ */

export type MountainRidgeProps = {
  pal: Palette;
  y?: number;
  height?: number;
  layers?: number;
  seed?: number;
  opacity?: number;
  snowCaps?: boolean;
};

export const MountainRidge: React.FC<MountainRidgeProps> = ({
  pal,
  y = 660,
  height = 220,
  layers = 3,
  seed = 1103,
  opacity = 1,
  snowCaps = false,
}) => {
  const uid = useId().replace(/:/g, "");
  const light = useLight();
  const layerCount = Math.max(1, Math.min(4, Math.round(layers)));
  const litLeft = light.rimSide < 0;

  const ridges = useMemo(() => {
    const rand = mulberry32(seed);
    return Array.from({ length: layerCount }, (_, li) => {
      const ratio = layerCount === 1 ? 1 : li / (layerCount - 1);
      const peaks = 4 + (li % 3);
      const baseY = y - (layerCount - 1 - li) * (height * 0.24);
      const maxPeakH = height * (0.48 + ratio * 0.52);
      const pts: { x: number; y: number }[] = [];
      for (let i = 0; i <= peaks; i++) {
        const px = -40 + (i / peaks) * 1160 + (i > 0 && i < peaks ? (rand() - 0.5) * 90 : 0);
        const isValley = i % 2 === 0;
        const py = isValley
          ? baseY - maxPeakH * (0.15 + rand() * 0.18)
          : baseY - maxPeakH * (0.65 + rand() * 0.35);
        pts.push({ x: px, y: py });
      }
      return { li, ratio, baseY, pts };
    });
  }, [layerCount, y, height, seed]);

  return (
    <g opacity={opacity}>
      <defs>
        {ridges.map((r) => {
          const baseCol = shade(pal.skyBottom, pal.groundDeep, 0.25 + r.ratio * 0.45);
          const litCol = shade(baseCol, pal.paper, 0.22 + light.warmth * 0.14);
          return (
            <linearGradient
              key={r.li}
              id={`ridge-grad-${uid}-${r.li}`}
              x1={litLeft ? "0" : "1"}
              y1="0"
              x2={litLeft ? "1" : "0"}
              y2="0.8"
            >
              <stop offset="0%" stopColor={litCol} />
              <stop offset="100%" stopColor={baseCol} />
            </linearGradient>
          );
        })}
      </defs>
      {ridges.map((r) => {
        const bottom = y + 180;
        const d = [
          `M -40 ${bottom}`,
          ...r.pts.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`),
          `L 1120 ${bottom} Z`,
        ].join(" ");
        return (
          <g key={r.li}>
            <path
              d={d}
              fill={`url(#ridge-grad-${uid}-${r.li})`}
              stroke={pal.ink}
              strokeOpacity={0.28 + r.ratio * 0.25}
              strokeWidth={1.6}
              strokeLinejoin="round"
            />
            {r.pts.map((p, pi) => {
              if (pi % 2 === 0 || pi === 0 || pi === r.pts.length - 1) return null;
              const prev = r.pts[pi - 1];
              const next = r.pts[pi + 1];
              const shadePt = litLeft ? next : prev;
              const ridgeLine = `M ${p.x.toFixed(1)} ${p.y.toFixed(1)} L ${((p.x + shadePt.x) * 0.5).toFixed(1)} ${(r.baseY - 12).toFixed(1)} L ${shadePt.x.toFixed(1)} ${shadePt.y.toFixed(1)} Z`;
              return (
                <g key={pi}>
                  <path
                    d={ridgeLine}
                    fill={light.shadowColor}
                    opacity={0.12 + r.ratio * 0.1}
                  />
                  {snowCaps && (
                    <path
                      d={`M ${(p.x - 16).toFixed(1)} ${(p.y + 18).toFixed(1)} L ${p.x.toFixed(1)} ${p.y.toFixed(1)} L ${(p.x + 18).toFixed(1)} ${(p.y + 20).toFixed(1)} Q ${p.x.toFixed(1)} ${(p.y + 14).toFixed(1)} ${(p.x - 16).toFixed(1)} ${(p.y + 18).toFixed(1)} Z`}
                      fill={pal.cream}
                      opacity={0.48}
                    />
                  )}
                </g>
              );
            })}
          </g>
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 11. OliveGroveTree — Gnarled silver-green olive tree with swaying canopy
 * ============================================================================ */

export type OliveGroveTreeProps = {
  pal: Palette;
  x?: number;
  y?: number;
  scale?: number;
  flip?: boolean;
  wind?: number;
  t?: number;
  seed?: number;
  opacity?: number;
};

export const OliveGroveTree: React.FC<OliveGroveTreeProps> = ({
  pal,
  x = 540,
  y = 860,
  scale = 1,
  flip = false,
  wind = 0.25,
  t = 0,
  seed = 1201,
  opacity = 1,
}) => {
  const uid = useId().replace(/:/g, "");
  const light = useLight();
  const shadowGeo = computeShadowGeometry(light);

  const barkMain = shade(pal.groundDeep, pal.ink, 0.25);
  const barkHighlight = shade(pal.ground, pal.paper, 0.35);
  const foliageBase = pal.olive;
  const foliageLit = shade(pal.olive, pal.cream, 0.32);
  const foliageDark = shade(pal.olive, pal.ink, 0.38);

  const clusters = useMemo(() => {
    const rand = mulberry32(seed);
    return [
      { cx: -46, cy: -146, rx: 44, ry: 28, phase: rand() * 6 },
      { cx: 42, cy: -140, rx: 42, ry: 26, phase: rand() * 6 },
      { cx: -6, cy: -178, rx: 54, ry: 32, phase: rand() * 6 },
      { cx: 16, cy: -158, rx: 38, ry: 24, phase: rand() * 6 },
    ];
  }, [seed]);

  const sway = Math.sin(t * 1.45 + seed * 0.05) * (2.5 + wind * 7);
  const scaleX = flip ? -scale : scale;
  const localLitSign = (flip ? -1 : 1) * (light.rimSide >= 0 ? 1 : -1);

  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity}>
      <defs>
        <radialGradient id={`olive-canopy-${uid}`} cx="40%" cy="30%" r="70%">
          <stop offset="0%" stopColor={foliageLit} />
          <stop offset="60%" stopColor={foliageBase} />
          <stop offset="100%" stopColor={foliageDark} />
        </radialGradient>
      </defs>

      <ellipse
        cx={shadowGeo.contactOffsetX * scale * 1.4}
        cy={6 * scale + shadowGeo.contactOffsetY * 0.25}
        rx={76 * scale * (shadowGeo.contactRx / 40)}
        ry={14 * scale}
        fill={light.shadowColor}
        opacity={Math.min(0.42, shadowGeo.contactOpacity * 0.72)}
      />

      <g transform={`scale(${scaleX} ${scale})`}>
        {/* Gnarled twisted olive trunk */}
        <path
          d="M -18 0 C -14 -38, -22 -64, -10 -106 C -6 -122, -26 -134, -44 -144 L -34 -150 C -14 -138, -2 -124, -2 -106 C 6 -128, 22 -140, 38 -144 L 44 -136 C 24 -128, 12 -114, 12 -96 C 18 -60, 14 -30, 20 0 Z"
          fill={barkMain}
          stroke={pal.ink}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
        <path
          d={`M ${localLitSign * 6} -6 C ${localLitSign * 5} -44, ${localLitSign * 8} -76, ${localLitSign * 4} -104`}
          fill="none"
          stroke={barkHighlight}
          strokeWidth={2.6}
          opacity={0.45}
          strokeLinecap="round"
        />

        {/* Multi-tier silver-green olive foliage clusters */}
        <g transform={`translate(${sway * 0.45} 0) rotate(${sway * 0.22} 0 -145)`}>
          {clusters.map((c, idx) => (
            <g key={idx}>
              <ellipse
                cx={c.cx + Math.sin(t * 1.6 + c.phase) * (1.2 + wind * 2)}
                cy={c.cy}
                rx={c.rx}
                ry={c.ry}
                fill={`url(#olive-canopy-${uid})`}
                stroke={pal.ink}
                strokeWidth={2}
              />
              <path
                d={`M ${c.cx - c.rx * 0.55} ${c.cy - 4} Q ${c.cx} ${c.cy - c.ry * 0.72} ${c.cx + c.rx * 0.55} ${c.cy - 2}`}
                fill="none"
                stroke={foliageLit}
                strokeWidth={2.2}
                opacity={0.48}
                strokeLinecap="round"
              />
            </g>
          ))}
        </g>
      </g>
    </g>
  );
};

/* ============================================================================
 * 12. PapyrusReeds — Nile riverbank swaying reeds with feathered umbels
 * ============================================================================ */

export type PapyrusReedsProps = {
  pal: Palette;
  x?: number;
  y?: number;
  width?: number;
  count?: number;
  height?: number;
  wind?: number;
  t?: number;
  seed?: number;
  opacity?: number;
};

export const PapyrusReeds: React.FC<PapyrusReedsProps> = ({
  pal,
  x = 220,
  y = 890,
  width = 160,
  count = 9,
  height = 175,
  wind = 0.35,
  t = 0,
  seed = 1307,
  opacity = 1,
}) => {
  const light = useLight();
  const stalkColor = shade(pal.olive, pal.ink, 0.28);
  const umbelColor = shade(pal.olive, pal.saffron, 0.3);

  const stalks = useMemo(() => {
    const rand = mulberry32(seed);
    return Array.from({ length: count }, (_, idx) => {
      const frac = count <= 1 ? 0.5 : idx / (count - 1);
      return {
        dx: (frac - 0.5) * width + (rand() - 0.5) * 14,
        h: height * (0.65 + rand() * 0.45),
        lean: (rand() - 0.5) * 26 + light.castX * 6,
        phase: rand() * Math.PI * 2,
        headR: 15 + rand() * 9,
      };
    });
  }, [count, width, height, seed, light.castX]);

  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity}>
      {stalks.map((s, idx) => {
        const sway = Math.sin(t * 1.9 + s.phase) * (5 + wind * 14);
        const topX = s.dx + s.lean + sway;
        const topY = -s.h;
        return (
          <g key={idx}>
            <path
              d={`M ${s.dx} 0 Q ${s.dx + (s.lean + sway) * 0.45} ${-s.h * 0.55} ${topX} ${topY}`}
              fill="none"
              stroke={stalkColor}
              strokeWidth={3.2}
              strokeLinecap="round"
            />
            {[-2.4, -1.5, -0.7, 0, 0.7, 1.5, 2.4].map((ang, fIdx) => {
              const fx = topX + Math.sin(ang) * s.headR;
              const fy = topY - Math.cos(ang * 0.55) * s.headR * 0.85;
              return (
                <line
                  key={fIdx}
                  x1={topX}
                  y1={topY + 2}
                  x2={fx}
                  y2={fy}
                  stroke={umbelColor}
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  opacity={0.85}
                />
              );
            })}
          </g>
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 13. MarketAwning — Woven souq canopy with LightRig shadow & wind billow
 * ============================================================================ */

export type MarketAwningProps = {
  pal: Palette;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  stripes?: number;
  wind?: number;
  t?: number;
  seed?: number;
  opacity?: number;
};

export const MarketAwning: React.FC<MarketAwningProps> = ({
  pal,
  x = 540,
  y = 660,
  width = 210,
  height = 76,
  stripes = 6,
  wind = 0.3,
  t = 0,
  seed = 1409,
  opacity = 1,
}) => {
  const light = useLight();
  const halfW = width * 0.5;
  const flutter = Math.sin(t * 2.4 + seed * 0.03) * (2.5 + wind * 6);
  const clothA = pal.terracotta;
  const clothB = pal.paper;
  const woodColor = shade(pal.groundDeep, pal.ink, 0.32);
  const stripeW = width / Math.max(2, stripes);

  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity}>
      {/* Support timber poles */}
      <line x1={-halfW + 8} y1={4} x2={-halfW + 8} y2={height + 110} stroke={woodColor} strokeWidth={6} strokeLinecap="round" />
      <line x1={halfW - 8} y1={4} x2={halfW - 8} y2={height + 110} stroke={woodColor} strokeWidth={6} strokeLinecap="round" />

      {/* Directional cast shadow under canopy */}
      <polygon
        points={`${-halfW + 6},${height} ${halfW - 6},${height} ${halfW - 6 + light.castX * 26},${height + 34} ${-halfW + 6 + light.castX * 26},${height + 34}`}
        fill={light.shadowColor}
        opacity={0.18 + light.intensity * 0.14}
      />

      {/* Striped canopy */}
      {Array.from({ length: stripes }, (_, idx) => {
        const sx = -halfW + idx * stripeW;
        const ex = sx + stripeW;
        const sag = Math.sin(t * 2.2 + idx * 0.7) * (1.2 + wind * 2.5);
        return (
          <path
            key={idx}
            d={`M ${sx} 0 L ${ex} 0 L ${ex + flutter * 0.45} ${height + sag} Q ${(sx + ex) * 0.5 + flutter * 0.45} ${height + 12 + sag} ${sx + flutter * 0.45} ${height + sag} Z`}
            fill={idx % 2 === 0 ? clothA : clothB}
            stroke={pal.ink}
            strokeWidth={1.6}
            strokeLinejoin="round"
          />
        );
      })}

      {/* Crossbeam pole */}
      <rect
        x={-halfW - 6}
        y={-5}
        width={width + 12}
        height={9}
        rx={3}
        fill={woodColor}
        stroke={pal.ink}
        strokeWidth={1.8}
      />
    </g>
  );
};

/* ============================================================================
 * 14. TorchBrazier — Bronze tripod brazier with animated flame & ember wisps
 * ============================================================================ */

export type TorchBrazierProps = {
  pal: Palette;
  x?: number;
  y?: number;
  scale?: number;
  t?: number;
  seed?: number;
  glowIntensity?: number;
  opacity?: number;
};

export const TorchBrazier: React.FC<TorchBrazierProps> = ({
  pal,
  x = 540,
  y = 850,
  scale = 1,
  t = 0,
  seed = 1511,
  glowIntensity = 0.85,
  opacity = 1,
}) => {
  const uid = useId().replace(/:/g, "");
  const light = useLight();
  const metalBase = shade(pal.groundDeep, pal.ink, 0.42);
  const metalTrim = pal.saffron;
  const flicker = Math.sin(t * 8.5 + seed * 0.1) * 4;
  const scaleFlicker = 1 + Math.sin(t * 11 + seed * 0.2) * 0.08;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <defs>
        <radialGradient id={`brazier-halo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={pal.saffronLight} stopOpacity={0.78 * glowIntensity} />
          <stop offset="45%" stopColor={pal.saffron} stopOpacity={0.28 * glowIntensity} />
          <stop offset="100%" stopColor={pal.terracotta} stopOpacity={0} />
        </radialGradient>
      </defs>

      <ellipse cx={light.castX * 14} cy={6} rx={24} ry={6} fill={light.shadowColor} opacity={0.32} />

      {/* Warm fire glow halo */}
      <circle cx={0} cy={-64} r={54 * scaleFlicker} fill={`url(#brazier-halo-${uid})`} />

      {/* Iron tripod legs & bronze bowl */}
      <line x1={-15} y1={-36} x2={-20} y2={4} stroke={metalBase} strokeWidth={4.5} strokeLinecap="round" />
      <line x1={15} y1={-36} x2={20} y2={4} stroke={metalBase} strokeWidth={4.5} strokeLinecap="round" />
      <line x1={0} y1={-34} x2={0} y2={6} stroke={metalBase} strokeWidth={4} strokeLinecap="round" />
      <path
        d="M -22 -48 Q 0 -30 22 -48 L 16 -34 Q 0 -24 -16 -34 Z"
        fill={metalBase}
        stroke={pal.ink}
        strokeWidth={2}
      />
      <rect x={-24} y={-52} width={48} height={6} rx={2} fill={metalTrim} stroke={pal.ink} strokeWidth={1.6} />

      {/* Animated layered flames */}
      <path
        d={`M -12 -52 C -14 -72, ${-6 + flicker * 0.5} -88, ${flicker} -102 C ${8 + flicker * 0.5} -84, 14 -70, 12 -52 Z`}
        fill={pal.terracotta}
      />
      <path
        d={`M -7 -52 C -8 -66, ${-2 + flicker * 0.4} -78, ${flicker * 0.7} -88 C ${4 + flicker * 0.4} -76, 8 -64, 7 -52 Z`}
        fill={pal.saffron}
      />
      <path
        d={`M -3 -52 C -3 -60, ${flicker * 0.2} -68, ${flicker * 0.4} -74 C 3 -66, 3 -58, 3 -52 Z`}
        fill={pal.cream}
      />
    </g>
  );
};

/* ============================================================================
 * 15. BirdFlock — Distant soaring birds with phased deterministic wingbeats
 * ============================================================================ */

export type BirdFlockProps = {
  pal: Palette;
  x?: number;
  y?: number;
  span?: number;
  count?: number;
  t?: number;
  seed?: number;
  color?: string;
  opacity?: number;
};

export const BirdFlock: React.FC<BirdFlockProps> = ({
  pal,
  x = 540,
  y = 260,
  span = 260,
  count = 6,
  t = 0,
  seed = 1607,
  color,
  opacity = 0.72,
}) => {
  const strokeCol = color ?? pal.inkSoft;
  const birds = useMemo(() => {
    const rand = mulberry32(seed);
    return Array.from({ length: count }, (_, idx) => {
      const side = idx === 0 ? 0 : idx % 2 === 1 ? -1 : 1;
      const tier = Math.ceil(idx / 2);
      return {
        dx: side * tier * (span / Math.max(2, count)) + (rand() - 0.5) * 28,
        dy: tier * 16 + (rand() - 0.5) * 22,
        scale: 0.65 + rand() * 0.55,
        phase: rand() * Math.PI * 2,
        speed: 4.5 + rand() * 2.5,
      };
    });
  }, [count, span, seed]);

  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity}>
      {birds.map((b, idx) => {
        const wingY = Math.sin(t * b.speed + b.phase) * 7 * b.scale;
        const bx = b.dx + Math.sin(t * 0.5 + b.phase) * 6;
        const by = b.dy + Math.cos(t * 0.7 + b.phase) * 4;
        const w = 13 * b.scale;
        return (
          <path
            key={idx}
            d={`M ${bx - w} ${by - wingY} Q ${bx - w * 0.45} ${by - Math.abs(wingY) * 0.5 - 4} ${bx} ${by} Q ${bx + w * 0.45} ${by - Math.abs(wingY) * 0.5 - 4} ${bx + w} ${by - wingY}`}
            fill="none"
            stroke={strokeCol}
            strokeWidth={2 * b.scale}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 16. CrowdBand — Depth-staggered faceless background crowd silhouettes
 * ============================================================================ */

export type CrowdBandProps = {
  pal: Palette;
  y?: number;
  count?: number;
  spread?: number;
  minX?: number;
  maxX?: number;
  scale?: number;
  seed?: number;
  t?: number;
  variant?: "pilgrims" | "market" | "council" | "caravan";
  opacity?: number;
};

export const CrowdBand: React.FC<CrowdBandProps> = ({
  pal,
  y = 820,
  count = 9,
  minX = 140,
  maxX = 940,
  scale = 0.52,
  seed = 1709,
  t = 0,
  variant = "pilgrims",
  opacity = 0.88,
}) => {
  const light = useLight();
  const shadowGeo = computeShadowGeometry(light);

  const figures = useMemo(() => {
    const rand = mulberry32(seed);
    const items = Array.from({ length: count }, (_, idx) => {
      const row = idx % 3;
      const frac = count <= 1 ? 0.5 : idx / (count - 1);
      const x = minX + frac * (maxX - minX) + (rand() - 0.5) * 46;
      const rowScale = scale * (0.78 + row * 0.14);
      const fy = y - (2 - row) * 18 + (rand() - 0.5) * 6;
      const paletteChoices =
        variant === "council"
          ? [pal.inkSoft, pal.terracotta, pal.teal]
          : variant === "caravan"
            ? [pal.groundDeep, pal.terracotta, pal.olive]
            : variant === "market"
              ? [pal.teal, pal.terracotta, pal.olive, pal.ground]
              : [pal.paperDeep, pal.cream, pal.olive];
      return {
        row,
        x,
        y: fy,
        s: rowScale,
        robe: paletteChoices[idx % paletteChoices.length],
        wrap: idx % 2 === 0 ? pal.cream : pal.paperDeep,
        hasStaff: variant === "caravan" && idx % 3 === 0,
        phase: rand() * Math.PI * 2,
      };
    });
    return items.sort((a, b) => a.row - b.row);
  }, [count, minX, maxX, scale, y, seed, variant, pal.cream, pal.ground, pal.groundDeep, pal.inkSoft, pal.olive, pal.paperDeep, pal.teal, pal.terracotta]);

  return (
    <g opacity={opacity}>
      {figures.map((fig, idx) => {
        const sway = Math.sin(t * 1.1 + fig.phase) * 1.4;
        const figColor = shade(fig.robe, pal.skyBottom, 0.25 + (2 - fig.row) * 0.15);
        return (
          <g key={idx} transform={`translate(${fig.x} ${fig.y}) scale(${fig.s})`}>
            <ellipse
              cx={shadowGeo.contactOffsetX * 0.45}
              cy={4}
              rx={24 * (shadowGeo.contactRx / 40)}
              ry={6}
              fill={light.shadowColor}
              opacity={0.22 + fig.row * 0.06}
            />
            <g transform={`translate(${sway} 0)`}>
              {/* Faceless background figure robe & turban/hood silhouette */}
              <path
                d="M -18 -96 C -22 -64, -25 -24, -28 2 L 28 2 C 25 -24, 22 -64, 18 -96 Q 0 -104 -18 -96 Z"
                fill={figColor}
                stroke={pal.ink}
                strokeOpacity={0.5}
                strokeWidth={2.2}
              />
              <circle
                cx={0}
                cy={-118}
                r={14}
                fill={shade(fig.wrap, pal.skyBottom, 0.2)}
                stroke={pal.ink}
                strokeOpacity={0.45}
                strokeWidth={2}
              />
              {fig.hasStaff && (
                <line x1={22} y1={-124} x2={26} y2={2} stroke={pal.ink} strokeWidth={3} strokeOpacity={0.55} />
              )}
            </g>
          </g>
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 17. CypressTree — Tapering Mediterranean cypress silhouette with LightRig shadow
 * ============================================================================ */

export type CypressTreeProps = {
  pal: Palette;
  x?: number;
  y?: number;
  scale?: number;
  wind?: number;
  t?: number;
  seed?: number;
  opacity?: number;
};

export const CypressTree: React.FC<CypressTreeProps> = ({
  pal,
  x = 540,
  y = 860,
  scale = 1,
  wind = 0.25,
  t = 0,
  seed = 1801,
  opacity = 1,
}) => {
  const uid = useId().replace(/:/g, "");
  const light = useLight();
  const shadowGeo = computeShadowGeometry(light);
  const foliageDark = shade(pal.olive, pal.ink, 0.45);
  const foliageLit = shade(pal.olive, pal.oliveLight, 0.35);
  const trunk = shade(pal.wood, pal.ink, 0.35);
  const sway = Math.sin(t * 1.4 + seed * 0.04) * (2 + wind * 6);
  const litLeft = light.rimSide < 0;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <defs>
        <linearGradient
          id={`cyp-fol-${uid}`}
          x1={litLeft ? "0" : "1"}
          y1="0"
          x2={litLeft ? "1" : "0"}
          y2="0.4"
        >
          <stop offset="0%" stopColor={foliageLit} />
          <stop offset="55%" stopColor={pal.olive} />
          <stop offset="100%" stopColor={foliageDark} />
        </linearGradient>
      </defs>
      <ellipse
        cx={shadowGeo.contactOffsetX * 0.7}
        cy={5}
        rx={26}
        ry={7}
        fill={light.shadowColor}
        opacity={0.3}
      />
      <rect x={-5} y={-46} width={10} height={46} fill={trunk} stroke={pal.ink} strokeWidth={1.8} />
      <path
        d={`M -22 -40 C -30 -95, -24 -168, ${sway} -245 C 24 -168, 30 -95, 22 -40 Q 0 -30 -22 -40 Z`}
        fill={`url(#cyp-fol-${uid})`}
        stroke={pal.ink}
        strokeWidth={2}
        strokeLinejoin="round"
      />
      <path
        d={`M ${litLeft ? -11 : 11} -52 C ${litLeft ? -14 : 14} -112, ${litLeft ? -10 : 10} -170, ${sway * 0.6} -224`}
        fill="none"
        stroke={foliageLit}
        strokeWidth={2.2}
        opacity={0.48}
        strokeLinecap="round"
      />
    </g>
  );
};

/* ============================================================================
 * 18. WheatField — Sunlit golden seven-ear wheat waves
 * ============================================================================ */

export type WheatFieldProps = {
  pal: Palette;
  y?: number;
  width?: number;
  count?: number;
  height?: number;
  wind?: number;
  t?: number;
  seed?: number;
  opacity?: number;
};

export const WheatField: React.FC<WheatFieldProps> = ({
  pal,
  y = 890,
  width = 1080,
  count = 32,
  height = 125,
  wind = 0.35,
  t = 0,
  seed = 1903,
  opacity = 1,
}) => {
  const light = useLight();
  const stalkCol = shade(pal.saffron, pal.wood, 0.38);
  const grainCol = shade(pal.saffronLight, pal.saffron, 0.35);

  const stalks = useMemo(() => {
    const rand = mulberry32(seed);
    return Array.from({ length: count }, (_, idx) => ({
      x: (idx / Math.max(1, count - 1)) * width + (rand() - 0.5) * 18,
      h: height * (0.68 + rand() * 0.4),
      lean: 10 + rand() * 14 + light.castX * 8,
      phase: rand() * Math.PI * 2 + idx * 0.18,
    }));
  }, [count, width, height, seed, light.castX]);

  return (
    <g transform={`translate(0 ${y})`} opacity={opacity}>
      {stalks.map((s, idx) => {
        const sway = Math.sin(t * 1.9 + s.phase) * (5 + wind * 14);
        const topX = s.x + s.lean + sway;
        const topY = -s.h;
        return (
          <g key={idx}>
            <path
              d={`M ${s.x} 0 Q ${s.x + (s.lean + sway) * 0.4} ${-s.h * 0.55} ${topX} ${topY}`}
              fill="none"
              stroke={stalkCol}
              strokeWidth={2.2}
              strokeLinecap="round"
            />
            {[0, 1, 2].map((g) => (
              <ellipse
                key={g}
                cx={topX + g * 4}
                cy={topY + g * 6}
                rx={4}
                ry={7.5}
                transform={`rotate(22 ${topX + g * 4} ${topY + g * 6})`}
                fill={grainCol}
                stroke={stalkCol}
                strokeWidth={1.1}
              />
            ))}
          </g>
        );
      })}
    </g>
  );
};

/* ============================================================================
 * 19. VineTrellis — Timber vineyard arbor draped with foliage & grape clusters
 * ============================================================================ */

export type VineTrellisProps = {
  pal: Palette;
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  wind?: number;
  t?: number;
  seed?: number;
  opacity?: number;
};

export const VineTrellis: React.FC<VineTrellisProps> = ({
  pal,
  x = 540,
  y = 860,
  width = 320,
  height = 240,
  wind = 0.25,
  t = 0,
  seed = 2005,
  opacity = 1,
}) => {
  const light = useLight();
  const wood = shade(pal.wood, pal.ink, 0.3);
  const foliage = pal.olive;
  const foliageLit = pal.oliveLight;
  const halfW = width * 0.5;
  const sway = Math.sin(t * 1.6 + seed * 0.05) * (2 + wind * 5);

  const grapes = useMemo(() => {
    const rand = mulberry32(seed);
    return Array.from({ length: 4 }, (_, idx) => ({
      dx: -halfW * 0.65 + idx * ((width * 0.65) / 1.5) + (rand() - 0.5) * 14,
      dy: -height + 34 + (idx % 2) * 12,
      col: idx % 2 === 0 ? pal.grape : pal.grapeLight,
    }));
  }, [halfW, width, height, seed, pal.grape, pal.grapeLight]);

  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity}>
      <ellipse cx={-halfW + 12 + light.castX * 8} cy={4} rx={18} ry={5} fill={light.shadowColor} opacity={0.28} />
      <ellipse cx={halfW - 12 + light.castX * 8} cy={4} rx={18} ry={5} fill={light.shadowColor} opacity={0.28} />
      <rect x={-halfW + 8} y={-height} width={11} height={height} fill={wood} stroke={pal.ink} strokeWidth={1.8} />
      <rect x={halfW - 19} y={-height} width={11} height={height} fill={wood} stroke={pal.ink} strokeWidth={1.8} />
      <rect x={-halfW - 14} y={-height - 10} width={width + 28} height={14} rx={3} fill={wood} stroke={pal.ink} strokeWidth={2} />

      {/* Leaf canopy across arbor roof */}
      {[-0.36, -0.14, 0.1, 0.34].map((frac, idx) => (
        <ellipse
          key={idx}
          cx={frac * width + sway * 0.4}
          cy={-height - 4}
          rx={width * 0.16}
          ry={24}
          fill={idx % 2 === 0 ? foliage : foliageLit}
          stroke={pal.ink}
          strokeWidth={1.8}
        />
      ))}

      {/* Hanging grape clusters */}
      {grapes.map((c, idx) => (
        <g key={idx} transform={`translate(${c.dx + sway * 0.5} ${c.dy})`}>
          <circle cx={-6} cy={0} r={5.5} fill={c.col} stroke={pal.ink} strokeWidth={1.3} />
          <circle cx={6} cy={0} r={5.5} fill={c.col} stroke={pal.ink} strokeWidth={1.3} />
          <circle cx={0} cy={8} r={5.5} fill={c.col} stroke={pal.ink} strokeWidth={1.3} />
          <circle cx={0} cy={17} r={4.5} fill={c.col} stroke={pal.ink} strokeWidth={1.3} />
        </g>
      ))}
    </g>
  );
};

/* ============================================================================
 * 20. CrescentHorizon — Luminous crescent moon with radial atmospheric halo
 * ============================================================================ */

export type CrescentHorizonProps = {
  pal: Palette;
  x?: number;
  y?: number;
  radius?: number;
  glow?: number;
  t?: number;
  opacity?: number;
};

export const CrescentHorizon: React.FC<CrescentHorizonProps> = ({
  pal,
  x = 760,
  y = 210,
  radius = 44,
  glow = 0.85,
  t = 0,
  opacity = 1,
}) => {
  const uid = useId().replace(/:/g, "");
  const pulse = 1 + Math.sin(t * 0.9) * 0.04;
  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity}>
      <defs>
        <radialGradient id={`cr-halo-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={pal.cream} stopOpacity={0.72 * glow} />
          <stop offset="45%" stopColor={pal.saffronLight} stopOpacity={0.28 * glow} />
          <stop offset="100%" stopColor={pal.saffronLight} stopOpacity={0} />
        </radialGradient>
        <mask id={`cr-mask-${uid}`}>
          <rect x={-radius * 2} y={-radius * 2} width={radius * 4} height={radius * 4} fill="#000000" />
          <circle cx={0} cy={0} r={radius} fill="#ffffff" />
          <circle cx={radius * 0.42} cy={-radius * 0.22} r={radius * 0.84} fill="#000000" />
        </mask>
      </defs>
      <circle cx={0} cy={0} r={radius * 3.1 * pulse} fill={`url(#cr-halo-${uid})`} />
      <circle cx={0} cy={0} r={radius} fill={pal.cream} mask={`url(#cr-mask-${uid})`} />
    </g>
  );
};

/* ============================================================================
 * 21. StoneColonade — Rhythmic multi-bay historical arched arcade
 * ============================================================================ */

export type StoneColonadeProps = {
  pal: Palette;
  x?: number;
  y?: number;
  count?: number;
  archWidth?: number;
  archHeight?: number;
  variant?: "pointed" | "horseshoe" | "round";
  seed?: number;
  opacity?: number;
};

export const StoneColonade: React.FC<StoneColonadeProps> = ({
  pal,
  x = 540,
  y = 770,
  count = 3,
  archWidth = 175,
  archHeight = 250,
  variant = "pointed",
  seed = 2107,
  opacity = 1,
}) => {
  const step = archWidth + 32;
  const startX = x - ((count - 1) * step) / 2;

  return (
    <g opacity={opacity}>
      {Array.from({ length: count }, (_, idx) => (
        <StoneArch
          key={idx}
          pal={pal}
          x={startX + idx * step}
          y={y}
          width={archWidth}
          height={archHeight}
          spandrelPadding={24}
          variant={variant}
          seed={seed + idx * 7}
        />
      ))}
    </g>
  );
};

/* ============================================================================
 * 22. CampfireGlow — Desert stone-ring campfire with warm ground wash
 * ============================================================================ */

export type CampfireGlowProps = {
  pal: Palette;
  x?: number;
  y?: number;
  scale?: number;
  t?: number;
  seed?: number;
  opacity?: number;
};

export const CampfireGlow: React.FC<CampfireGlowProps> = ({
  pal,
  x = 540,
  y = 875,
  scale = 1,
  t = 0,
  seed = 2209,
  opacity = 1,
}) => {
  const uid = useId().replace(/:/g, "");
  const flicker = Math.sin(t * 9.5 + seed * 0.1) * 4.5;
  const scalePulse = 1 + Math.sin(t * 12 + seed * 0.2) * 0.08;

  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <defs>
        <radialGradient id={`cf-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={pal.saffronLight} stopOpacity={0.78} />
          <stop offset="48%" stopColor={pal.saffron} stopOpacity={0.32} />
          <stop offset="100%" stopColor={pal.terracotta} stopOpacity={0} />
        </radialGradient>
      </defs>
      <ellipse cx={0} cy={-8} rx={96 * scalePulse} ry={42 * scalePulse} fill={`url(#cf-glow-${uid})`} />
      {/* Charred timber logs & ring stones */}
      <line x1={-28} y1={-4} x2={26} y2={6} stroke={pal.wood} strokeWidth={8} strokeLinecap="round" />
      <line x1={26} y1={-4} x2={-28} y2={6} stroke={shade(pal.wood, pal.ink, 0.35)} strokeWidth={8} strokeLinecap="round" />
      {[-28, -12, 6, 24].map((sx, idx) => (
        <ellipse
          key={idx}
          cx={sx}
          cy={8 + (idx % 2) * 3}
          rx={9}
          ry={5.5}
          fill={shade(pal.groundDeep, pal.ink, 0.3)}
          stroke={pal.ink}
          strokeWidth={1.5}
        />
      ))}
      <path
        d={`M -16 0 C -18 -24, ${-8 + flicker * 0.5} -46, ${flicker} -64 C ${10 + flicker * 0.5} -42, 18 -22, 16 0 Z`}
        fill={pal.terracotta}
      />
      <path
        d={`M -9 0 C -10 -18, ${-3 + flicker * 0.4} -34, ${flicker * 0.7} -48 C ${5 + flicker * 0.4} -32, 10 -16, 9 0 Z`}
        fill={pal.saffron}
      />
      <path
        d={`M -4 0 C -4 -10, ${flicker * 0.2} -22, ${flicker * 0.4} -30 C 4 -20, 4 -10, 4 0 Z`}
        fill={pal.cream}
      />
    </g>
  );
};
