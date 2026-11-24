import React, { useId } from "react";
import type { PropProps } from "./types";

export interface GoodPalmTreeProps extends PropProps {
  showFruit?: boolean;
  glowIntensity?: number;
  trunkHeight?: number;
}

export const GoodPalmTree: React.FC<GoodPalmTreeProps> = ({
  pal: _pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
  showFruit = true,
  glowIntensity = 0.8,
  trunkHeight = 420,
}) => {
  const uid = useId().replace(/:/g, "");
  if (opacity <= 0.01) return null;

  const crownX = 18;
  const crownY = -trunkHeight;

  // Generate fronds with distinct angles, lengths, curvatures, and wind sway
  const frondConfigs = [
    // Back layer (darker shade, behind crown)
    { angle: -165, len: 170, droop: 45, depth: "back", swaySpeed: 1.1, phase: 0.2 },
    { angle: -140, len: 190, droop: 55, depth: "back", swaySpeed: 1.3, phase: 0.8 },
    { angle: -115, len: 210, droop: 48, depth: "back", swaySpeed: 1.0, phase: 1.4 },
    { angle: -65, len: 215, droop: 50, depth: "back", swaySpeed: 1.2, phase: 2.1 },
    { angle: -40, len: 195, droop: 54, depth: "back", swaySpeed: 1.4, phase: 2.7 },
    { angle: -15, len: 175, droop: 46, depth: "back", swaySpeed: 1.1, phase: 3.3 },

    // Middle layer (lush vibrant green)
    { angle: -155, len: 210, droop: 65, depth: "mid", swaySpeed: 1.2, phase: 0.5 },
    { angle: -130, len: 235, droop: 75, depth: "mid", swaySpeed: 1.5, phase: 1.1 },
    { angle: -105, len: 250, droop: 68, depth: "mid", swaySpeed: 1.3, phase: 1.7 },
    { angle: -90, len: 260, droop: 60, depth: "mid", swaySpeed: 1.1, phase: 2.3 }, // Upright leader frond
    { angle: -75, len: 255, droop: 70, depth: "mid", swaySpeed: 1.4, phase: 2.9 },
    { angle: -50, len: 230, droop: 76, depth: "mid", swaySpeed: 1.6, phase: 3.5 },
    { angle: -25, len: 205, droop: 64, depth: "mid", swaySpeed: 1.2, phase: 4.1 },

    // Front layer (sunlit, lime accents, drooping outward)
    { angle: -170, len: 185, droop: 80, depth: "front", swaySpeed: 1.7, phase: 0.3 },
    { angle: -135, len: 220, droop: 88, depth: "front", swaySpeed: 1.8, phase: 1.5 },
    { angle: -45, len: 225, droop: 86, depth: "front", swaySpeed: 1.9, phase: 2.8 },
    { angle: -10, len: 180, droop: 82, depth: "front", swaySpeed: 1.7, phase: 3.9 },
  ];

  // Number of leaf scar rings along trunk
  const ringCount = 18;
  const rings = Array.from({ length: ringCount }, (_, i) => {
    const progress = (i + 1) / ringCount;
    // Tapering width from 52px at base to 26px near crown
    const currentY = -progress * trunkHeight + 15;
    const trunkCurve = Math.sin(progress * Math.PI * 0.9) * 16;
    const width = 52 - progress * 24;
    return { y: currentY, xOffset: trunkCurve, width, index: i };
  });

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        {/* Trunk primary wood and bark gradient */}
        <linearGradient id={`trunkGrad-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4a2e15" />
          <stop offset="25%" stopColor="#7a4f2b" />
          <stop offset="60%" stopColor="#a37243" />
          <stop offset="85%" stopColor="#cba06f" />
          <stop offset="100%" stopColor="#5c3819" />
        </linearGradient>

        {/* Leaf scar notch diamond gradient */}
        <linearGradient id={`scarGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2c1a0c" />
          <stop offset="45%" stopColor="#6e4624" />
          <stop offset="100%" stopColor="#996a3e" />
        </linearGradient>

        {/* Frond deep back gradient */}
        <linearGradient id={`frondBack-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1e4832" />
          <stop offset="70%" stopColor="#2a6344" />
          <stop offset="100%" stopColor="#3d8258" />
        </linearGradient>

        {/* Frond mid vibrant gradient */}
        <linearGradient id={`frondMid-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#245a3c" />
          <stop offset="50%" stopColor="#3d8f58" />
          <stop offset="85%" stopColor="#65b86f" />
          <stop offset="100%" stopColor="#a4de7b" />
        </linearGradient>

        {/* Frond sunlit front gradient */}
        <linearGradient id={`frondFront-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3d8f58" />
          <stop offset="60%" stopColor="#72c46e" />
          <stop offset="100%" stopColor="#d2f28b" />
        </linearGradient>

        {/* Date fruit honey amber gradient */}
        <radialGradient id={`dateGrad-${uid}`} cx="38%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#ffd875" />
          <stop offset="35%" stopColor="#e89832" />
          <stop offset="75%" stopColor="#a85312" />
          <stop offset="100%" stopColor="#542404" />
        </radialGradient>

        {/* Fruiting stalk (العرجون) yellow-ochre */}
        <linearGradient id={`stalkGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fae07a" />
          <stop offset="50%" stopColor="#d99b26" />
          <stop offset="100%" stopColor="#87570e" />
        </linearGradient>

        {/* Divine Barakah light glow filter */}
        <filter id={`barakahGlow-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Ground shadow beneath palm base */}
      <ellipse cx="14" cy="8" rx="88" ry="18" fill="#1b1208" opacity="0.32" />
      <ellipse cx="16" cy="6" rx="60" ry="12" fill="#2d1c0c" opacity="0.45" />

      {/* BACK LAYER FRONDS */}
      <g>
        {frondConfigs
          .filter((f) => f.depth === "back")
          .map((frond, idx) => {
            const windSway = Math.sin(t * frond.swaySpeed + frond.phase) * 3.5;
            const effAngle = frond.angle + windSway;
            const rad = (effAngle * Math.PI) / 180;
            const endX = crownX + Math.cos(rad) * frond.len;
            const endY = crownY + Math.sin(rad) * frond.len + frond.droop;
            const ctrlX = crownX + Math.cos(rad) * (frond.len * 0.55);
            const ctrlY = crownY + Math.sin(rad) * (frond.len * 0.55) - 15;

            return (
              <g key={`fback-${idx}`}>
                {/* Main central frond rib */}
                <path
                  d={`M${crownX} ${crownY} Q${ctrlX} ${ctrlY} ${endX} ${endY}`}
                  fill="none"
                  stroke={`url(#frondBack-${uid})`}
                  strokeWidth={5}
                  strokeLinecap="round"
                />
                {/* Individual pinnate leaflets */}
                {Array.from({ length: 22 }, (_, lIdx) => {
                  const factor = (lIdx + 1) / 23;
                  const lx = (1 - factor) * (1 - factor) * crownX + 2 * (1 - factor) * factor * ctrlX + factor * factor * endX;
                  const ly = (1 - factor) * (1 - factor) * crownY + 2 * (1 - factor) * factor * ctrlY + factor * factor * endY;
                  const leafletLen = Math.sin(factor * Math.PI) * 28 + 6;
                  const wave = Math.sin(t * 3 + lIdx * 0.4 + idx) * 3;
                  return (
                    <line
                      key={lIdx}
                      x1={lx}
                      y1={ly}
                      x2={lx + Math.sin(rad) * leafletLen + wave}
                      y2={ly - Math.cos(rad) * leafletLen + 4}
                      stroke="#225337"
                      strokeWidth={2.4}
                      strokeLinecap="round"
                    />
                  );
                })}
              </g>
            );
          })}
      </g>

      {/* PALM TRUNK WITH DIAMOND LEAF BASES (الكرناف والليف) */}
      <g id="palm-trunk">
        {/* Core trunk curved silhouette */}
        <path
          d={`M-24 4
             C-20 -100 -12 -220 2 -320
             C8 -370 12 -400 16 ${crownY}
             L28 ${crownY}
             C30 -400 32 -370 34 -320
             C36 -220 44 -100 52 4
             Z`}
          fill={`url(#trunkGrad-${uid})`}
          stroke="#261609"
          strokeWidth={3}
          strokeLinejoin="round"
        />

        {/* Fibrous root collar at soil base */}
        <path
          d="M-28 6 C-10 -4 30 -4 56 6 L52 14 L-24 14 Z"
          fill="#442813"
          stroke="#1a0e05"
          strokeWidth={2.5}
        />

        {/* Detailed diamond leaf scars (الكرناف) stacked along the trunk */}
        {rings.map((ring) => {
          const hw = ring.width * 0.5;
          const rx = ring.xOffset + 12;
          const ry = ring.y;
          return (
            <g key={ring.index} transform={`translate(${rx} ${ry})`}>
              {/* Coir mesh shadow under scar */}
              <ellipse cx="0" cy="5" rx={hw * 1.05} ry={4.5} fill="#241407" opacity="0.65" />
              {/* Diamond-cut leaf base facet */}
              <polygon
                points={`0,-6 ${hw},0 0,6 ${-hw},0`}
                fill={`url(#scarGrad-${uid})`}
                stroke="#1c0f05"
                strokeWidth={1.5}
              />
              {/* Golden rim highlight on top edge of leaf scar */}
              <path
                d={`M${-hw} 0 L0 -6 L${hw} 0`}
                fill="none"
                stroke="#dfb683"
                strokeWidth={1.2}
                opacity={0.7}
              />
              {/* Fine fibrous texture lines (الليف) */}
              <line x1={-hw * 0.5} y1="1" x2={-hw * 0.3} y2="5" stroke="#3d220e" strokeWidth={1} />
              <line x1={0} y1="0" x2={2} y2="6" stroke="#3d220e" strokeWidth={1} />
              <line x1={hw * 0.4} y1="1" x2={hw * 0.6} y2="5" stroke="#3d220e" strokeWidth={1} />
            </g>
          );
        })}
      </g>

      {/* MIDDLE & FRONT LAYER FRONDS */}
      <g>
        {frondConfigs
          .filter((f) => f.depth !== "back")
          .map((frond, idx) => {
            const windSway = Math.sin(t * frond.swaySpeed + frond.phase) * 4.2;
            const effAngle = frond.angle + windSway;
            const rad = (effAngle * Math.PI) / 180;
            const endX = crownX + Math.cos(rad) * frond.len;
            const endY = crownY + Math.sin(rad) * frond.len + frond.droop;
            const ctrlX = crownX + Math.cos(rad) * (frond.len * 0.52);
            const ctrlY = crownY + Math.sin(rad) * (frond.len * 0.52) - 18;

            const isFront = frond.depth === "front";
            const gradId = isFront ? `frondFront-${uid}` : `frondMid-${uid}`;

            return (
              <g key={`fmid-${idx}`}>
                {/* Leaflets on both sides of frond rib */}
                {Array.from({ length: 28 }, (_, lIdx) => {
                  const factor = (lIdx + 1) / 29;
                  const lx = (1 - factor) * (1 - factor) * crownX + 2 * (1 - factor) * factor * ctrlX + factor * factor * endX;
                  const ly = (1 - factor) * (1 - factor) * crownY + 2 * (1 - factor) * factor * ctrlY + factor * factor * endY;
                  const leafletLen = Math.sin(factor * Math.PI) * 34 + 8;
                  const flutter = Math.sin(t * 3.8 + lIdx * 0.35 + idx) * 4;

                  return (
                    <g key={lIdx}>
                      {/* Left-side leaflet */}
                      <line
                        x1={lx}
                        y1={ly}
                        x2={lx - Math.sin(rad) * leafletLen + flutter * 0.6}
                        y2={ly + Math.cos(rad) * leafletLen + 6}
                        stroke={isFront ? "#80d66d" : "#439655"}
                        strokeWidth={2.6}
                        strokeLinecap="round"
                      />
                      {/* Right-side leaflet */}
                      <line
                        x1={lx}
                        y1={ly}
                        x2={lx + Math.sin(rad) * leafletLen - flutter * 0.6}
                        y2={ly - Math.cos(rad) * leafletLen + 6}
                        stroke={isFront ? "#abed80" : "#5eb56e"}
                        strokeWidth={2.4}
                        strokeLinecap="round"
                      />
                    </g>
                  );
                })}

                {/* Central main frond rib */}
                <path
                  d={`M${crownX} ${crownY} Q${ctrlX} ${ctrlY} ${endX} ${endY}`}
                  fill="none"
                  stroke={`url(#${gradId})`}
                  strokeWidth={isFront ? 6 : 5}
                  strokeLinecap="round"
                />
              </g>
            );
          })}
      </g>

      {/* HEAVY RIPE DATE CLUSTERS (العراجين والقنوان) */}
      {showFruit && (
        <g id="date-clusters" transform={`translate(${crownX} ${crownY + 8})`}>
          {/* Cluster Left */}
          <g>
            <path
              d="M-6 0 C-18 15 -32 28 -38 52"
              fill="none"
              stroke={`url(#stalkGrad-${uid})`}
              strokeWidth={5.5}
              strokeLinecap="round"
            />
            {/* Strands of dates */}
            {[-46, -38, -30, -22].map((sx, sIdx) => (
              <path
                key={sIdx}
                d={`M-38 52 Q${sx} 70 ${sx + (sIdx % 2 ? 6 : -4)} 100`}
                fill="none"
                stroke="#c98a1a"
                strokeWidth={2.2}
              />
            ))}
            {/* Individual plump dates */}
            {[
              { dx: -42, dy: 60, r: 6.5, rx: 6, ry: 9, rot: 15 },
              { dx: -34, dy: 68, r: 7.0, rx: 6.5, ry: 9.5, rot: -10 },
              { dx: -48, dy: 76, r: 6.8, rx: 6.2, ry: 9.2, rot: 25 },
              { dx: -38, dy: 84, r: 7.2, rx: 6.8, ry: 10, rot: 5 },
              { dx: -28, dy: 78, r: 6.6, rx: 6, ry: 9, rot: -20 },
              { dx: -44, dy: 96, r: 7.0, rx: 6.4, ry: 9.8, rot: 12 },
              { dx: -32, dy: 102, r: 6.5, rx: 6, ry: 9.2, rot: -8 },
              { dx: -24, dy: 92, r: 6.2, rx: 5.8, ry: 8.8, rot: -15 },
            ].map((d, dIdx) => (
              <g key={dIdx} transform={`translate(${d.dx} ${d.dy}) rotate(${d.rot})`}>
                <ellipse cx="0" cy="0" rx={d.rx} ry={d.ry} fill={`url(#dateGrad-${uid})`} />
                {/* Honey specular highlight */}
                <ellipse cx="-2" cy="-3" rx={d.rx * 0.35} ry={d.ry * 0.45} fill="#fff7d6" opacity={0.65} />
                {/* Morning dewdrop */}
                <circle cx={d.rx * 0.3} cy={d.ry * 0.3} r={1.6} fill="#ffffff" opacity={0.85} />
              </g>
            ))}
          </g>

          {/* Cluster Right */}
          <g>
            <path
              d="M6 0 C20 16 35 30 42 54"
              fill="none"
              stroke={`url(#stalkGrad-${uid})`}
              strokeWidth={5.5}
              strokeLinecap="round"
            />
            {/* Strands of dates */}
            {[26, 34, 44, 52].map((sx, sIdx) => (
              <path
                key={sIdx}
                d={`M42 54 Q${sx} 72 ${sx + (sIdx % 2 ? -5 : 6)} 102`}
                fill="none"
                stroke="#c98a1a"
                strokeWidth={2.2}
              />
            ))}
            {/* Individual plump dates */}
            {[
              { dx: 38, dy: 62, rx: 6.2, ry: 9.2, rot: -15 },
              { dx: 46, dy: 70, rx: 6.6, ry: 9.8, rot: 12 },
              { dx: 32, dy: 76, rx: 6.4, ry: 9.4, rot: -22 },
              { dx: 42, dy: 86, rx: 7.0, ry: 10.2, rot: -4 },
              { dx: 52, dy: 80, rx: 6.3, ry: 9.0, rot: 18 },
              { dx: 36, dy: 98, rx: 6.8, ry: 9.6, rot: -10 },
              { dx: 48, dy: 104, rx: 6.5, ry: 9.2, rot: 8 },
            ].map((d, dIdx) => (
              <g key={dIdx} transform={`translate(${d.dx} ${d.dy}) rotate(${d.rot})`}>
                <ellipse cx="0" cy="0" rx={d.rx} ry={d.ry} fill={`url(#dateGrad-${uid})`} />
                <ellipse cx="-2" cy="-3" rx={d.rx * 0.35} ry={d.ry * 0.45} fill="#fff7d6" opacity={0.65} />
                <circle cx={d.rx * 0.3} cy={d.ry * 0.3} r={1.6} fill="#ffffff" opacity={0.85} />
              </g>
            ))}
          </g>
        </g>
      )}

      {/* DIVINE BARAKAH LIGHT PARTICLES ASCENDING (الكلم الطيب والعمل الصالح) */}
      {glowIntensity > 0.05 && (
        <g filter={`url(#barakahGlow-${uid})`} opacity={glowIntensity}>
          {Array.from({ length: 14 }, (_, pIdx) => {
            const pSpeed = 0.8 + (pIdx % 5) * 0.3;
            const cycle = ((t * pSpeed + pIdx * 1.7) % 6) / 6;
            const py = -cycle * (trunkHeight + 120);
            const px = crownX + Math.sin(t * 1.5 + pIdx) * (30 + pIdx * 5);
            const pOpacity = Math.sin(cycle * Math.PI) * 0.85;
            const pSize = 3 + (pIdx % 3) * 1.8;

            return (
              <circle
                key={pIdx}
                cx={px}
                cy={py}
                r={pSize}
                fill="#fff4b8"
                opacity={pOpacity}
              />
            );
          })}
        </g>
      )}
    </g>
  );
};
