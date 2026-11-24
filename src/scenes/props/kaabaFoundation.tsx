import React from "react";
import type { PropProps } from "./types";

/**
 * Kaaba & Sacred Foundations (قواعد البيت العتيق) - Raising the foundations of the House with Ibrahim and Ismail.
 * Solid cuboid stone masonry with basalt strata, gold corner trim, and sacred peace.
 */
export const KaabaFoundation: React.FC<PropProps> = ({
  pal: _pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
}) => {
  const nurPulse = (Math.sin(t * 1.5) + 1) * 0.5;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      {/* Ground Contact Shadow */}
      <polygon
        points="-130,25 130,25 110,60 -110,60"
        fill="#000000"
        opacity={0.45}
      />

      {/* Divine Nur / Golden Aura radiating from the House */}
      <ellipse
        cx="0"
        cy="-80"
        rx="160"
        ry="110"
        fill="#fef08a"
        opacity={0.12 + nurPulse * 0.08}
        filter="blur(16px)"
      />

      {/* Raised Marble Base (Shadharwan / الشاذروان) */}
      <polygon
        points="-115,22 115,22 122,12 -122,12"
        fill="#e2e8f0"
        stroke="#475569"
        strokeWidth={2.4}
        strokeLinejoin="round"
      />

      {/* Main Cubic Basalt Sanctuary Wall (Front Face) */}
      <polygon
        points="-105,12 105,12 100,-150 -100,-150"
        fill="#09090b"
        stroke="#18181b"
        strokeWidth={3.5}
        strokeLinejoin="round"
      />

      {/* Horizontal Stone Blocks / Masonry Courses (Ancient Basalt Strata) */}
      {[-120, -90, -60, -30, 0].map((by, i) => (
        <React.Fragment key={i}>
          <line
            x1="-102"
            y1={by}
            x2="102"
            y2={by}
            stroke="#27272a"
            strokeWidth={2}
          />
          {/* Vertical mortar joints */}
          {[-70, -20, 35, 75].map((vx, j) => (
            <line
              key={j}
              x1={vx + (i % 2) * 25}
              y1={by}
              x2={vx + (i % 2) * 25}
              y2={by + 30}
              stroke="#27272a"
              strokeWidth={1.8}
            />
          ))}
        </React.Fragment>
      ))}

      {/* Sacred Golden Belt / Kiswah Band Inset (حزام الكعبة الذهبي) */}
      <polygon
        points="-101,-105 101,-105 100,-120 -100,-120"
        fill="#92400e"
        stroke="#facc15"
        strokeWidth={2.2}
      />
      {/* Golden Quranic Calligraphy Embroidery Motifs */}
      <g stroke="#fef08a" strokeWidth={2} fill="none" strokeLinecap="round">
        <path d="M -85 -112 Q -75 -118 -65 -112 Q -55 -106 -45 -112" />
        <path d="M -30 -112 Q -20 -118 -10 -112 Q 0 -106 10 -112" />
        <path d="M 25 -112 Q 35 -118 45 -112 Q 55 -106 65 -112 Q 75 -118 85 -112" />
      </g>

      {/* Black Stone Corner Inset (الركن والحجر الأسود) */}
      <g transform="translate(85, -20)">
        <ellipse cx="0" cy="0" rx="11" ry="14" fill="#d97706" stroke="#facc15" strokeWidth={2.4} />
        <circle cx="0" cy="0" r="7" fill="#000000" />
        <circle cx="-2" cy="-2" r="2" fill="#ffffff" opacity={0.6} />
      </g>
    </g>
  );
};
