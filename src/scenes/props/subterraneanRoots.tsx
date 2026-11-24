import React, { useId } from "react";
import type { PropProps } from "./types";

export interface SubterraneanRootsProps extends PropProps {
  glowPulse?: number;
  width?: number;
  depth?: number;
}

export const SubterraneanRoots: React.FC<SubterraneanRootsProps> = ({
  pal: _pal,
  x,
  y,
  scale = 1,
  flip = false,
  opacity = 1,
  t,
  glowPulse = 1,
  width = 1080,
  depth = 460,
}) => {
  const uid = useId().replace(/:/g, "");
  if (opacity <= 0.01) return null;

  const pulse = Math.sin(t * 2.2) * 0.15 + 0.85;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}
      opacity={opacity}
    >
      <defs>
        {/* Topsoil dark rich loam gradient */}
        <linearGradient id={`topsoilGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3d2716" />
          <stop offset="60%" stopColor="#2c1a0e" />
          <stop offset="100%" stopColor="#1a0e06" />
        </linearGradient>

        {/* Subsoil sandy clay & stone stratum */}
        <linearGradient id={`strataClay-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5a3d24" />
          <stop offset="50%" stopColor="#7a5533" />
          <stop offset="100%" stopColor="#432c18" />
        </linearGradient>

        {/* Deep ancient bedrock stratum */}
        <linearGradient id={`strataBedrock-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2b231c" />
          <stop offset="60%" stopColor="#1e1813" />
          <stop offset="100%" stopColor="#120e0a" />
        </linearGradient>

        {/* Subterranean crystal water vein aquifer gradient */}
        <linearGradient id={`waterVeinGrad-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0d3b42" />
          <stop offset="35%" stopColor="#1ca3a3" />
          <stop offset="70%" stopColor="#55e2d9" />
          <stop offset="100%" stopColor="#12565c" />
        </linearGradient>

        {/* Taproot woody amber vitality gradient */}
        <linearGradient id={`rootGrad-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b8834a" />
          <stop offset="40%" stopColor="#8c5828" />
          <stop offset="80%" stopColor="#5c3514" />
          <stop offset="100%" stopColor="#3d210b" />
        </linearGradient>

        {/* Vital barakah glow along roots */}
        <filter id={`rootGlow-${uid}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* GEOLOGICAL EARTH STRATA CUTAWAY */}
      <g id="earth-strata">
        {/* Layer 1: Topsoil Humus (0 to 110px depth) */}
        <rect
          x={-width / 2}
          y={0}
          width={width}
          height={110}
          fill={`url(#topsoilGrad-${uid})`}
        />

        {/* Surface grass line & soil texture particles */}
        <line
          x1={-width / 2}
          y1={0}
          x2={width / 2}
          y2={0}
          stroke="#426b38"
          strokeWidth={4}
        />
        {/* Small organic soil specks and organic mulch */}
        {[-320, -210, -80, 50, 180, 310, 420].map((px, idx) => (
          <ellipse
            key={idx}
            cx={px}
            cy={18 + (idx % 3) * 22}
            rx={5 + (idx % 4) * 2}
            ry={3}
            fill="#54371f"
            opacity={0.7}
          />
        ))}

        {/* Layer 2: Compacted Sandstone & Clay Strata (110 to 260px depth) */}
        <path
          d={`M${-width / 2} 110
             Q${-width / 4} 125 0 115
             Q${width / 4} 105 ${width / 2} 120
             L${width / 2} 260
             Q${width / 4} 270 0 255
             Q${-width / 4} 245 ${-width / 2} 265
             Z`}
          fill={`url(#strataClay-${uid})`}
        />
        {/* Mineral inclusions & sandstone pebbles */}
        {[
          { x: -280, y: 160, rx: 12, ry: 7, rot: 15 },
          { x: -140, y: 190, rx: 18, ry: 9, rot: -10 },
          { x: 120, y: 175, rx: 15, ry: 8, rot: 25 },
          { x: 290, y: 210, rx: 20, ry: 10, rot: -5 },
        ].map((rock, rIdx) => (
          <g key={rIdx} transform={`translate(${rock.x} ${rock.y}) rotate(${rock.rot})`}>
            <ellipse cx="0" cy="0" rx={rock.rx} ry={rock.ry} fill="#3b2614" opacity={0.65} />
            <path
              d={`M${-rock.rx * 0.7} 0 Q0 ${-rock.ry * 0.6} ${rock.rx * 0.7} 0`}
              fill="none"
              stroke="#996f47"
              strokeWidth={1.5}
            />
          </g>
        ))}

        {/* Layer 3: Deep Ancient Bedrock Shelf (260 to depth px) */}
        <rect
          x={-width / 2}
          y={260}
          width={width}
          height={depth - 260}
          fill={`url(#strataBedrock-${uid})`}
        />

        {/* SUBTERRANEAN AQUIFER / CRYSTAL GROUNDWATER VEIN */}
        <g id="groundwater-aquifer">
          <path
            d={`M${-width / 2} ${depth - 70}
               Q${-width / 4} ${depth - 95 + Math.sin(t * 1.5) * 6} 0 ${depth - 75}
               Q${width / 4} ${depth - 55 + Math.cos(t * 1.5) * 6} ${width / 2} ${depth - 80}
               L${width / 2} ${depth}
               L${-width / 2} ${depth}
               Z`}
            fill={`url(#waterVeinGrad-${uid})`}
            opacity={0.88}
          />
          {/* Shimmering caustic water ripple highlights */}
          {[-350, -150, 60, 240, 390].map((cx, cIdx) => (
            <ellipse
              key={cIdx}
              cx={cx + Math.sin(t * 2 + cIdx) * 12}
              cy={depth - 50 + (cIdx % 2) * 18}
              rx={45 + (cIdx % 3) * 15}
              ry={6}
              fill="#cbfbf7"
              opacity={0.45 + Math.sin(t * 2.5 + cIdx) * 0.25}
            />
          ))}
        </g>
      </g>

      {/* HERO PALM TAPROOT & MASSIVE ANCHORED ROOT SYSTEM (أصلها ثابت) */}
      <g id="taproot-system">
        {/* Vital divine faith pulse glow behind roots */}
        <g filter={`url(#rootGlow-${uid})`} opacity={0.65 * pulse * glowPulse}>
          {/* Central taproot spine glow */}
          <path
            d={`M0 0
               C-8 100 -4 220 2 320
               C6 380 0 420 4 ${depth - 40}`}
            fill="none"
            stroke="#ffcc66"
            strokeWidth={18}
            strokeLinecap="round"
          />
          {/* Left lateral anchor glow */}
          <path
            d="M-4 35 C-60 90 -140 140 -220 180 C-270 205 -330 220 -380 240"
            fill="none"
            stroke="#e6a845"
            strokeWidth={12}
            strokeLinecap="round"
          />
          {/* Right lateral anchor glow */}
          <path
            d="M8 40 C70 95 160 145 240 185 C290 210 350 230 410 250"
            fill="none"
            stroke="#e6a845"
            strokeWidth={12}
            strokeLinecap="round"
          />
        </g>

        {/* PRIMARY TAPROOT (MASSIVE ANCHOR INTO BEDROCK) */}
        <path
          d={`M-18 0
             C-24 60 -18 140 -12 220
             C-8 300 -6 380 -2 ${depth - 40}
             L6 ${depth - 40}
             C10 380 14 300 16 220
             C20 140 22 60 22 0
             Z`}
          fill={`url(#rootGrad-${uid})`}
          stroke="#241407"
          strokeWidth={3}
        />

        {/* Bark ridges and fiber rings on taproot */}
        {Array.from({ length: 10 }, (_, rIdx) => {
          const ry = 30 + rIdx * 35;
          return (
            <ellipse
              key={rIdx}
              cx={0}
              cy={ry}
              rx={16 - rIdx * 1.1}
              ry={3.5}
              fill="#2c1709"
              opacity={0.7}
            />
          );
        })}

        {/* SECONDARY ANCHOR ROOTS (SPLAYING OUTWARD INTO BEDROCK) */}
        {/* Left deep root branch */}
        <path
          d="M-10 70 C-50 120 -110 160 -180 210 C-230 245 -290 270 -340 310"
          fill="none"
          stroke={`url(#rootGrad-${uid})`}
          strokeWidth={11}
          strokeLinecap="round"
        />
        <path
          d="M-110 160 C-150 210 -200 260 -240 330"
          fill="none"
          stroke={`url(#rootGrad-${uid})`}
          strokeWidth={7}
          strokeLinecap="round"
        />

        {/* Right deep root branch */}
        <path
          d="M12 75 C60 125 130 165 200 215 C250 250 310 280 370 320"
          fill="none"
          stroke={`url(#rootGrad-${uid})`}
          strokeWidth={11}
          strokeLinecap="round"
        />
        <path
          d="M130 165 C170 215 220 270 260 340"
          fill="none"
          stroke={`url(#rootGrad-${uid})`}
          strokeWidth={7}
          strokeLinecap="round"
        />

        {/* Upper lateral root web (soil anchoring) */}
        <path
          d="M-16 25 C-70 45 -140 60 -220 75 C-300 90 -360 100 -420 115"
          fill="none"
          stroke={`url(#rootGrad-${uid})`}
          strokeWidth={8}
          strokeLinecap="round"
        />
        <path
          d="M18 28 C75 50 150 65 230 80 C310 95 380 105 440 120"
          fill="none"
          stroke={`url(#rootGrad-${uid})`}
          strokeWidth={8}
          strokeLinecap="round"
        />

        {/* FINE HAIRLINE ROOTLETS DRINKING FROM THE AQUIFER */}
        {[-30, -15, 0, 15, 30].map((offX, hIdx) => (
          <path
            key={hIdx}
            d={`M${offX} ${depth - 40} Q${offX + (hIdx % 2 ? 8 : -8)} ${depth - 15} ${offX + (hIdx % 2 ? 14 : -12)} ${depth - 5}`}
            fill="none"
            stroke="#ffd88a"
            strokeWidth={3}
            strokeLinecap="round"
            opacity={0.9}
          />
        ))}

        {/* LUMINOUS NOURISHMENT DROPLETS / PARTICLES RISING UP INTO TAPROOT */}
        {Array.from({ length: 8 }, (_, dIdx) => {
          const dy = depth - 30 - ((t * 60 + dIdx * 45) % (depth - 50));
          const dx = Math.sin(t * 3 + dIdx) * 6;
          return (
            <circle
              key={dIdx}
              cx={dx}
              cy={dy}
              r={2.5}
              fill="#55e2d9"
              opacity={0.85}
            />
          );
        })}
      </g>
    </g>
  );
};
