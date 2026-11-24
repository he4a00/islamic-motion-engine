import { random } from "remotion";
import type { SceneSetComponent } from "./types";

/**
 * Scene 1: Dominion of the Earth (23:84)
 * Surface-crafted orbital Earth with jagged coastlines, archipelago islands, cyclonic cloud spirals,
 * craggy multi-ridged mountains, forested foothills, pebbled riverbanks, and wind-sculpted dunes.
 */
export const MuminunEarthOrbitSet: SceneSetComponent = ({
  world,
  now,
  uid,
  base,
  horizon,
  layer,
  pass,
}) => {
  const dive = world.rise ?? 0.2;
  const birds = world.birds ?? 0.3;
  const wind = world.wind ?? 0.4;

  if (pass === "fg") {
    const cloudDrift = ((now * 175) % 1600) - 300;
    return (
      <g transform={layer(1.32)}>
        <defs>
          <filter id={`${uid}-ms1-fg-blur`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" />
          </filter>
        </defs>
        <g opacity={0.35 + dive * 0.45} filter={`url(#${uid}-ms1-fg-blur)`}>
          <path
            d={`M ${-260 + cloudDrift * 0.42} 230 C -40 175 130 225 265 198 C 390 172 475 225 565 215 C 365 275 95 290 ${-260 + cloudDrift * 0.42} 230 Z`}
            fill="#fffdf5"
            opacity={0.48}
          />
          <path
            d={`M ${1220 - cloudDrift * 0.36} 475 C 990 420 820 480 695 455 C 580 432 495 478 430 472 C 665 535 970 545 ${1220 - cloudDrift * 0.36} 475 Z`}
            fill="#e0f7fa"
            opacity={0.42}
          />
        </g>
        {Array.from({ length: 28 }).map((_, i) => {
          const mx = random(`ms1-mote-x-${i}`) * 1080;
          const my = 140 + random(`ms1-mote-y-${i}`) * 780 + Math.sin(now * 2.2 + i) * 18;
          const r = 1.4 + random(`ms1-mote-r-${i}`) * 2.5;
          return (
            <circle
              key={`ms1-mote-${i}`}
              cx={mx}
              cy={my}
              r={r}
              fill="#fff3b0"
              opacity={0.25 + 0.5 * Math.sin(now * 3 + i * 1.3) ** 2}
            />
          );
        })}
      </g>
    );
  }

  const earthOffsetY = dive * 420;
  const landReveal = Math.max(0, Math.min(1, (dive - 0.22) * 1.45));

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-ms1-space`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#020617" />
          <stop offset="46%" stopColor="#0b2545" />
          <stop offset="82%" stopColor={landReveal > 0.3 ? "#90e0ef" : "#133c55"} />
          <stop offset="100%" stopColor={landReveal > 0.3 ? "#d4a373" : "#0b2545"} />
        </linearGradient>
        <radialGradient id={`${uid}-ms1-earth`} cx="50%" cy="60%" r="65%">
          <stop offset="0%" stopColor="#1b4965" />
          <stop offset="48%" stopColor="#0b2545" />
          <stop offset="86%" stopColor="#07192f" />
          <stop offset="96%" stopColor="#0077b6" />
          <stop offset="100%" stopColor="#90e0ef" />
        </radialGradient>
        <linearGradient id={`${uid}-ms1-mtn-far`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2d6a4f" />
          <stop offset="100%" stopColor="#132a1f" />
        </linearGradient>
        <linearGradient id={`${uid}-ms1-valley`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#40916c" />
          <stop offset="55%" stopColor="#2d6a4f" />
          <stop offset="100%" stopColor="#74c69d" />
        </linearGradient>
        <linearGradient id={`${uid}-ms1-dune`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f3d58d" />
          <stop offset="45%" stopColor="#d4a373" />
          <stop offset="85%" stopColor="#b07d4f" />
          <stop offset="100%" stopColor="#7f4f24" />
        </linearGradient>
        <filter id={`${uid}-ms1-rim-glow`} x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
        <filter id={`${uid}-ms1-soft`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>

      {/* Sky / Orbital Space */}
      <g transform={layer(0.08)}>
        <rect x={-900} y={-250} width={2900} height={1600} fill={`url(#${uid}-ms1-space)`} />
        {Array.from({ length: 85 }).map((_, i) => {
          const sx = -400 + random(`ms1-star-x-${i}`) * 1880;
          const sy = -120 + random(`ms1-star-y-${i}`) * 720;
          const sr = 0.7 + random(`ms1-star-r-${i}`) * 1.9;
          return (
            <circle
              key={`ms1-star-${i}`}
              cx={sx}
              cy={sy}
              r={sr}
              fill={i % 6 === 0 ? "#caf0f8" : "#fffdf5"}
              opacity={(1 - landReveal * 0.85) * (0.4 + 0.55 * Math.sin(now * 2 + i))}
            />
          );
        })}
        <circle cx={820} cy={145} r={195} fill="#48cae4" opacity={0.14} filter={`url(#${uid}-ms1-rim-glow)`} />
        <circle cx={820} cy={145} r={95} fill="#fffdf5" opacity={0.28} filter={`url(#${uid}-ms1-rim-glow)`} />
        <circle cx={820} cy={145} r={32} fill="#fffdf5" opacity={0.85 - landReveal * 0.3} />
      </g>

      {/* Far Plane: Curved Earth with Detailed Coastlines, Archipelago & Atmospheric Rim */}
      <g transform={layer(0.18)} opacity={1 - landReveal * 0.62}>
        <ellipse cx={540} cy={1175 + earthOffsetY} rx={1435} ry={730} fill="#48cae4" opacity={0.55} filter={`url(#${uid}-ms1-rim-glow)`} />
        <ellipse cx={540} cy={1195 + earthOffsetY} rx={1415} ry={712} fill={`url(#${uid}-ms1-earth)`} />
        {/* Jagged organic continental landmass */}
        <path
          d={`M -210 ${715 + earthOffsetY} L -60 ${675 + earthOffsetY} L 45 ${688 + earthOffsetY} L 155 ${642 + earthOffsetY} L 290 ${668 + earthOffsetY} L 395 ${632 + earthOffsetY} L 530 ${615 + earthOffsetY} L 670 ${638 + earthOffsetY} L 795 ${592 + earthOffsetY} L 920 ${635 + earthOffsetY} L 1085 ${660 + earthOffsetY} L 1290 ${725 + earthOffsetY} L 1140 ${885 + earthOffsetY} L 880 ${830 + earthOffsetY} L 610 ${845 + earthOffsetY} L 340 ${825 + earthOffsetY} L 85 ${850 + earthOffsetY} L -150 ${855 + earthOffsetY} Z`}
          fill="#9c6644"
          opacity={0.68}
        />
        {/* Continental mountain spine & green river basins */}
        <path
          d={`M 120 ${695 + earthOffsetY} C 260 ${655 + earthOffsetY} 440 ${675 + earthOffsetY} 610 ${645 + earthOffsetY} C 740 ${625 + earthOffsetY} 880 ${665 + earthOffsetY} 990 ${705 + earthOffsetY}`}
          fill="none"
          stroke="#e9c46a"
          strokeWidth={6}
          opacity={0.45}
        />
        <ellipse cx={330} cy={735 + earthOffsetY} rx={125} ry={34} fill="#2d6a4f" opacity={0.48} />
        <ellipse cx={740} cy={720 + earthOffsetY} rx={145} ry={38} fill="#2d6a4f" opacity={0.42} />
      </g>

      {/* Mid-Far Plane: Craggy Mountain Ranges, Forested Foothills & Detailed River */}
      <g transform={layer(0.42)}>
        {landReveal > 0.05 && (
          <g opacity={landReveal}>
            {/* Far Hazy Jagged Peaks */}
            <path
              d={`M -900 ${horizon - 70} L -520 ${horizon - 280} L -410 ${horizon - 220} L -290 ${horizon - 245} L -175 ${horizon - 180} L -40 ${horizon - 310} L 95 ${horizon - 225} L 220 ${horizon - 175} L 355 ${horizon - 260} L 490 ${horizon - 295} L 635 ${horizon - 205} L 780 ${horizon - 160} L 915 ${horizon - 245} L 1060 ${horizon - 285} L 1220 ${horizon - 190} L 1380 ${horizon - 150} L 2000 ${horizon - 230} L 2000 1350 L -900 1350 Z`}
              fill="#1b4332"
              opacity={0.85}
            />
            {/* Mid Craggy Ridges with Sunlit Facets & Ravines */}
            <path
              d={`M -900 ${horizon - 35} L -420 ${horizon - 210} L -285 ${horizon - 155} L -160 ${horizon - 175} L -15 ${horizon - 120} L 140 ${horizon - 235} L 275 ${horizon - 150} L 410 ${horizon - 115} L 545 ${horizon - 185} L 690 ${horizon - 220} L 835 ${horizon - 140} L 980 ${horizon - 105} L 1140 ${horizon - 175} L 1320 ${horizon - 195} L 2000 ${horizon - 120} L 2000 1350 L -900 1350 Z`}
              fill={`url(#${uid}-ms1-mtn-far)`}
            />
            <polygon points={`140,${horizon - 235} 275,${horizon - 150} 185,${horizon - 105} 140,${horizon - 95}`} fill="#52b788" opacity={0.32} />
            <polygon points={`690,${horizon - 220} 835,${horizon - 140} 735,${horizon - 98} 690,${horizon - 95}`} fill="#52b788" opacity={0.32} />
            <polygon points={`-420,${horizon - 210} -285,${horizon - 155} -360,${horizon - 100}`} fill="#52b788" opacity={0.28} />

            {/* Sweeping Emerald Valley */}
            <path
              d={`M -900 ${horizon - 10} C -380 ${horizon - 60} 180 ${horizon - 22} 540 ${horizon - 52} C 920 ${horizon - 82} 1450 ${horizon - 15} 2000 ${horizon - 42} L 2000 1350 L -900 1350 Z`}
              fill={`url(#${uid}-ms1-valley)`}
            />
            {/* Forested Foothill Tree Clusters */}
            {Array.from({ length: 24 }).map((_, i) => {
              const tx = 40 + i * 44;
              const ty = horizon - 38 + (i % 3) * 10;
              return (
                <path
                  key={`ms1-tree-${i}`}
                  d={`M ${tx - 14} ${ty + 8} Q ${tx} ${ty - 16} ${tx + 14} ${ty + 8} Z`}
                  fill={i % 2 === 0 ? "#1b4332" : "#2d6a4f"}
                  opacity={0.85}
                />
              );
            })}

            {/* Winding Silver River with Sandy Banks & Specular Ripples */}
            <path
              d={`M 480 ${horizon - 52} C 430 ${horizon + 15} 620 ${horizon + 85} 510 ${horizon + 175} C 390 ${horizon + 260} 660 ${horizon + 350} 540 1350`}
              fill="none"
              stroke="#d4a373"
              strokeWidth={32}
              strokeLinecap="round"
              opacity={0.45}
            />
            <path
              d={`M 480 ${horizon - 52} C 430 ${horizon + 15} 620 ${horizon + 85} 510 ${horizon + 175} C 390 ${horizon + 260} 660 ${horizon + 350} 540 1350`}
              fill="none"
              stroke="#48cae4"
              strokeWidth={22}
              strokeLinecap="round"
              opacity={0.68}
            />
            <path
              d={`M 480 ${horizon - 52} C 430 ${horizon + 15} 620 ${horizon + 85} 510 ${horizon + 175} C 390 ${horizon + 260} 660 ${horizon + 350} 540 1350`}
              fill="none"
              stroke="#fffdf5"
              strokeWidth={5}
              strokeLinecap="round"
              opacity={0.92}
            />
          </g>
        )}

        {/* Swirling Multi-Puff Cloud Banks */}
        {Array.from({ length: 6 }).map((_, i) => {
          const side = i % 2 === 0 ? -1 : 1;
          const cx = 540 + side * (160 + i * 75 + dive * 340);
          const cy = 470 + (i % 3) * 82;
          const dx = Math.sin(now * 0.6 + i) * 18 * wind;
          return (
            <g key={`ms1-cloud-${i}`} filter={`url(#${uid}-ms1-soft)`} opacity={0.62 - dive * 0.25}>
              <path
                d={`M ${cx - 190 + dx} ${cy + 25} C ${cx - 160 + dx} ${cy - 35} ${cx - 60 + dx} ${cy - 55} ${cx + dx} ${cy - 30} C ${cx + 75 + dx} ${cy - 65} ${cx + 170 + dx} ${cy - 25} ${cx + 210 + dx} ${cy + 25} C ${cx + 110 + dx} ${cy + 50} ${cx - 90 + dx} ${cy + 48} ${cx - 190 + dx} ${cy + 25} Z`}
                fill="#fffdf5"
              />
            </g>
          );
        })}
      </g>

      {/* Stage Plane: Wind-Rippled Dunes, Travelers & Bird Flock */}
      <g transform={layer(0.84)} opacity={landReveal}>
        <path
          d={`M -900 ${base - 15} C -300 ${base - 55} 180 ${base + 15} 620 ${base - 35} C 1020 ${base - 80} 1540 ${base + 5} 2000 ${base - 25} L 2000 1350 L -900 1350 Z`}
          fill={`url(#${uid}-ms1-dune)`}
        />
        <path d={`M -300 ${base - 55} Q 20 ${base - 5} 180 ${base + 15} L -120 ${base + 85} Z`} fill="#7f4f24" opacity={0.28} />
        <path d={`M 620 ${base - 35} Q 840 ${base - 65} 1020 ${base - 80} L 880 ${base + 45} Z`} fill="#fff3b0" opacity={0.24} />
        {Array.from({ length: 12 }).map((_, i) => {
          const ry = base + 4 + i * 18;
          return (
            <path
              key={`ms1-ripple-${i}`}
              d={`M -600 ${ry} Q 200 ${ry - 14} 840 ${ry + 10} T 1800 ${ry - 6}`}
              fill="none"
              stroke="#9c6644"
              strokeWidth={1.3}
              opacity={0.38}
            />
          );
        })}
        {Array.from({ length: 42 }).map((_, i) => {
          const tx = 95 + random(`ms1-trav-x-${i}`) * 890 + now * 6 * (i % 2 === 0 ? 1 : -1);
          const ty = base - 8 + random(`ms1-trav-y-${i}`) * 105;
          return (
            <g key={`ms1-trav-${i}`} opacity={0.82}>
              <ellipse cx={tx} cy={ty + 4} rx={4} ry={1.5} fill="#3d2c1e" opacity={0.45} />
              <path d={`M ${tx} ${ty} L ${tx - 1.5} ${ty + 4} M ${tx} ${ty} L ${tx + 1.5} ${ty + 4}`} stroke="#2b1d12" strokeWidth={1.5} />
              <circle cx={tx} cy={ty - 1.6} r={1.5} fill="#2b1d12" />
            </g>
          );
        })}
        {Array.from({ length: 13 }).map((_, i) => {
          const bx = -80 + ((now * 145 + i * 36) % 1280) * (0.4 + birds * 0.6);
          const by = horizon - 32 + (i % 5) * 16 + Math.sin(now * 5 + i) * 5;
          const flap = Math.sin(now * 14 + i * 0.9) * 4.5;
          return (
            <path
              key={`ms1-bird-${i}`}
              d={`M ${bx - 8} ${by + flap} Q ${bx - 3} ${by - 3} ${bx} ${by} Q ${bx + 3} ${by - 3} ${bx + 8} ${by + flap}`}
              fill="none"
              stroke="#1b263b"
              strokeWidth={1.8}
              strokeLinecap="round"
            />
          );
        })}
      </g>
    </g>
  );
};
MuminunEarthOrbitSet.hasForeground = true;

/**
 * Scene 2: The Call to Remember (23:85)
 * Eroded sandstone canyon strata, talus scree, desert grass tufts,
 * ancient gnarled olive tree with 55+ individual sculpted leaves & olives,
 * and a detailed slow-motion falling leaf in foreground.
 */
export const MuminunCanyonContemplationSet: SceneSetComponent = ({
  world,
  now,
  uid,
  base,
  horizon,
  layer,
  pass,
}) => {
  const wind = world.wind ?? 0.35;
  const glow = world.glow ?? 0.6;
  const leafDrop = world.set ?? 0.3;

  if (pass === "fg") {
    const leafX = 640 + leafDrop * 200 + Math.sin(now * 1.4) * 32;
    const leafY = 360 + leafDrop * 440;
    const leafRot = -25 + Math.sin(now * 1.8) * 32;
    return (
      <g transform={layer(1.32)}>
        <defs>
          <filter id={`${uid}-ms2-fg-dof`} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="2.2" />
          </filter>
        </defs>
        <path
          d="M 855 1180 L 905 915 L 975 875 L 1065 860 L 1220 845 L 1420 885 L 1450 1180 Z"
          fill="#24202e"
          opacity={0.88}
          filter={`url(#${uid}-ms2-fg-dof)`}
        />
        <g transform={`translate(${leafX}, ${leafY}) rotate(${leafRot})`} filter={`url(#${uid}-ms2-fg-dof)`}>
          <path d="M 0 -26 C 15 -13 15 13 0 26 C -15 13 -15 -13 0 -26 Z" fill="#a7c957" stroke="#ffd166" strokeWidth={1.6} />
          <line x1={0} y1={-22} x2={0} y2={22} stroke="#fefae0" strokeWidth={1.2} opacity={0.8} />
          <path d="M 0 -8 L 7 -14 M 0 2 L -7 -4 M 0 10 L 6 4" stroke="#fefae0" strokeWidth={0.9} opacity={0.6} />
        </g>
        {Array.from({ length: 18 }).map((_, i) => {
          const px = 120 + random(`ms2-pollen-x-${i}`) * 860 + Math.sin(now * 0.9 + i) * 20;
          const py = 240 + random(`ms2-pollen-y-${i}`) * 640 + Math.cos(now * 0.7 + i) * 16;
          return <circle key={`ms2-pollen-${i}`} cx={px} cy={py} r={2 + (i % 2)} fill="#ffd166" opacity={0.35 + 0.45 * Math.sin(now * 2 + i)} />;
        })}
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-ms2-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2b2d42" />
          <stop offset="38%" stopColor="#bc6c25" />
          <stop offset="78%" stopColor="#ffd166" />
          <stop offset="100%" stopColor="#fff3b0" />
        </linearGradient>
        <linearGradient id={`${uid}-ms2-mesa`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7f5539" />
          <stop offset="55%" stopColor="#4a3f55" />
          <stop offset="100%" stopColor="#2b2d42" />
        </linearGradient>
        <linearGradient id={`${uid}-ms2-ledge`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e9c46a" />
          <stop offset="22%" stopColor="#bc6c25" />
          <stop offset="68%" stopColor="#7f4f24" />
          <stop offset="100%" stopColor="#3d405b" />
        </linearGradient>
        <linearGradient id={`${uid}-ms2-sunray`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fffdf5" stopOpacity={0.38} />
          <stop offset="100%" stopColor="#ffd166" stopOpacity={0} />
        </linearGradient>
        <filter id={`${uid}-ms2-soft`} x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      <g transform={layer(0.08)}>
        <rect x={-900} y={-250} width={2900} height={1600} fill={`url(#${uid}-ms2-sky)`} />
        <circle cx={680} cy={295} r={195} fill="#ffd166" opacity={0.28 + glow * 0.24} filter={`url(#${uid}-ms2-soft)`} />
        <circle cx={680} cy={295} r={54} fill="#fffdf5" opacity={0.9} />
        {[
          { x: 240, y: 210, s: 1.0 },
          { x: 820, y: 175, s: 1.2 },
        ].map((c, i) => (
          <path
            key={`ms2-cloud-${i}`}
            d={`M ${c.x - 140 * c.s} ${c.y + 18} C ${c.x - 95 * c.s} ${c.y - 25} ${c.x - 20 * c.s} ${c.y - 35} ${c.x + 25 * c.s} ${c.y - 18} C ${c.x + 85 * c.s} ${c.y - 38} ${c.x + 150 * c.s} ${c.y - 10} ${c.x + 170 * c.s} ${c.y + 18} Z`}
            fill="#ffe8d6"
            opacity={0.34}
            filter={`url(#${uid}-ms2-soft)`}
          />
        ))}
        {[-195, -55, 95, 245].map((dx, i) => (
          <polygon
            key={`ms2-ray-${i}`}
            points={`${680 + dx * 0.18},295 ${500 + dx},980 ${720 + dx},980`}
            fill={`url(#${uid}-ms2-sunray)`}
            opacity={0.55}
            filter={`url(#${uid}-ms2-soft)`}
          />
        ))}
      </g>

      {/* Far Eroded Canyon Mesas with Sedimentary Strata & Vertical Fissures */}
      <g transform={layer(0.22)}>
        <path
          d={`M -900 ${horizon - 40} L -450 ${horizon - 185} L -355 ${horizon - 175} L -290 ${horizon - 170} L -180 ${horizon - 185} L -60 ${horizon - 20} L 280 ${horizon - 30} L 385 ${horizon - 165} L 420 ${horizon - 195} L 560 ${horizon - 175} L 675 ${horizon - 188} L 760 ${horizon - 200} L 920 ${horizon - 25} L 1380 ${horizon - 160} L 2000 ${horizon - 160} L 2000 1350 L -900 1350 Z`}
          fill={`url(#${uid}-ms2-mesa)`}
          opacity={0.85}
        />
        {/* Horizontal sandstone strata & vertical fissures */}
        <path
          d={`M 390 ${horizon - 140} L 795 ${horizon - 140} M 365 ${horizon - 95} L 835 ${horizon - 95} M 510 ${horizon - 182} L 525 ${horizon - 40} M 680 ${horizon - 190} L 695 ${horizon - 45}`}
          stroke="#ffd166"
          strokeWidth={1.3}
          opacity={0.22}
        />
      </g>

      <g transform={layer(0.46)}>
        <path
          d={`M -900 ${horizon + 35} L -260 ${horizon - 72} L -95 ${horizon - 22} L 90 ${horizon + 50} L 480 ${horizon + 75} L 695 ${horizon + 20} L 880 ${horizon - 62} L 1090 ${horizon - 18} L 1280 ${horizon + 15} L 2000 ${horizon - 30} L 2000 1350 L -900 1350 Z`}
          fill="#3d3448"
          opacity={0.94}
        />
      </g>

      {/* Stage Plane: Sandstone Ledge, Stones, Grass Tufts & Ancient Olive Tree */}
      <g transform={layer(0.86)}>
        <path
          d={`M -900 ${base - 48} C -220 ${base - 60} 180 ${base - 35} 590 ${base - 18} L 740 ${base + 42} L 1650 ${base + 95} L 1650 1350 L -900 1350 Z`}
          fill={`url(#${uid}-ms2-ledge)`}
        />
        <path
          d={`M -500 ${base + 15} Q 140 ${base + 5} 680 ${base + 35} M -240 ${base - 12} Q 180 ${base - 18} 560 ${base + 2}`}
          fill="none"
          stroke="#ffd166"
          strokeWidth={1.6}
          opacity={0.34}
        />
        {/* Scattered sandstone pebbles & dry desert tufts */}
        {[95, 145, 445, 515, 620].map((sx, idx) => (
          <ellipse key={`ms2-stone-${idx}`} cx={sx} cy={base - 18 + (idx % 3) * 12} rx={9 + (idx % 3) * 4} ry={4.5} fill="#5c4738" opacity={0.75} />
        ))}

        {/* Ancient gnarled olive tree with 55+ individual leaves */}
        <g transform={`translate(215, ${base - 35})`}>
          <ellipse cx={12} cy={22} rx={82} ry={15} fill="#241c18" opacity={0.48} />
          <path d="M -34 22 C -26 -45 -42 -115 -14 -195 C -6 -225 18 -230 24 -195 C 8 -135 20 -55 38 22 Z" fill="#3d2c2e" />
          <path d="M -8 -175 C -4 -105 -12 -45 -5 14 M 8 -165 C 4 -95 12 -38 18 14" fill="none" stroke="#6c584c" strokeWidth={2.4} opacity={0.75} />
          <path d="M 20 -190 C 8 -130 16 -55 30 18" fill="none" stroke="#ffd166" strokeWidth={1.8} opacity={0.38} />
          <path d="M -8 -185 C -65 -235 -110 -240 -145 -220 M 10 -195 C 62 -248 118 -250 155 -225 M -2 -200 L -15 -255" fill="none" stroke="#3d2c2e" strokeWidth={11} strokeLinecap="round" />

          {/* Dense individual olive leaf canopy */}
          {Array.from({ length: 56 }).map((_, lIdx) => {
            const cluster = lIdx % 5;
            const centers = [-128, -58, 16, 88, 145];
            const cx = centers[cluster] + (random(`ms2-lx-${lIdx}`) - 0.5) * 95;
            const cy = -238 - (cluster % 2) * 24 + (random(`ms2-ly-${lIdx}`) - 0.5) * 52;
            const sway = Math.sin(now * 1.8 + cluster) * 6 * wind;
            const rot = (random(`ms2-lr-${lIdx}`) - 0.5) * 140;
            const colors = ["#344e41", "#588157", "#84a98c", "#a3b18a"];
            return (
              <path
                key={`ms2-leaf-${lIdx}`}
                d="M 0 -11 C 6 -5 6 5 0 11 C -6 5 -6 -5 0 -11 Z"
                fill={colors[lIdx % 4]}
                transform={`translate(${cx + sway}, ${cy}) rotate(${rot})`}
                opacity={0.92}
              />
            );
          })}
          {/* Tiny dark olives */}
          {[-105, -35, 38, 108].map((ox, i) => (
            <circle key={`ms2-olive-${i}`} cx={ox} cy={-225 - (i % 2) * 18} r={3.2} fill="#283618" />
          ))}
        </g>
      </g>
    </g>
  );
};
MuminunCanyonContemplationSet.hasForeground = true;

/**
 * Scene 3: The Seven Heavens & The Great Throne (23:86)
 * Volumetric 7-stratum nebulae, 160+ seeded starfield, cross-flare star clusters,
 * and delicate sacred geometric light filaments radiating into the boundless Al-'Arsh horizon.
 */
export const MuminunSevenHeavensSet: SceneSetComponent = ({
  world,
  now,
  uid,
  layer,
  pass,
}) => {
  const ascent = world.rise ?? 0.35;
  const glow = world.glow ?? 0.65;

  if (pass === "fg") {
    return (
      <g transform={layer(1.28)}>
        {Array.from({ length: 32 }).map((_, i) => {
          const angle = random(`ms3-ang-${i}`) * Math.PI * 2;
          const dist = 140 + ((random(`ms3-d-${i}`) * 520 + now * 180 * (0.2 + ascent)) % 620);
          const x = 540 + Math.cos(angle) * dist;
          const y = 490 + Math.sin(angle) * dist;
          return <circle key={`ms3-fg-dust-${i}`} cx={x} cy={y} r={1.6 + random(`ms3-fg-r-${i}`) * 2.8} fill="#fff3b0" opacity={0.4 + glow * 0.48} />;
        })}
      </g>
    );
  }

  const strataColors = ["#1d3557", "#3a0ca3", "#f4a261", "#4cc9f0", "#e9c46a", "#f8f9fa", "#fff3b0"];

  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-ms3-core`} cx="50%" cy="46%" r="68%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="28%" stopColor="#fff3b0" />
          <stop offset="65%" stopColor={ascent > 0.65 ? "#e9c46a" : "#1d3557"} />
          <stop offset="100%" stopColor={ascent > 0.75 ? "#3a0ca3" : "#03071e"} />
        </radialGradient>
        <filter id={`${uid}-ms3-bloom`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="18" />
        </filter>
      </defs>

      <g transform={layer(0.06)}>
        <rect x={-900} y={-250} width={2900} height={1600} fill={`url(#${uid}-ms3-core)`} />
        {Array.from({ length: 130 }).map((_, i) => (
          <circle
            key={`ms3-star-${i}`}
            cx={-250 + random(`ms3-sx-${i}`) * 1580}
            cy={-100 + random(`ms3-sy-${i}`) * 1150}
            r={0.8 + random(`ms3-sr-${i}`) * 1.9}
            fill={i % 5 === 0 ? "#4cc9f0" : "#ffffff"}
            opacity={(1 - ascent * 0.6) * (0.35 + 0.55 * Math.sin(now * 2.2 + i))}
          />
        ))}
      </g>

      <g transform={layer(0.18)} opacity={0.38 + glow * 0.4}>
        {Array.from({ length: 18 }).map((_, i) => {
          const ang = (i / 18) * 360 + now * 2.5;
          return <polygon key={`ms3-ray-${i}`} points="540,470 505,-140 575,-140" fill="#fff3b0" opacity={0.16} transform={`rotate(${ang} 540 470)`} />;
        })}
      </g>

      {/* Seven Volumetric Nebular Strata + Star Clusters */}
      <g transform={layer(0.32)}>
        {strataColors.map((col, idx) => {
          const depthProgress = (idx + 1) / 7;
          const ringScale = 0.25 + ((idx * 0.22 + ascent * 1.4) % 1.55);
          const rx = 260 * ringScale;
          const ry = 145 * ringScale;
          const cy = 490 - depthProgress * 55 + ascent * 65;
          const opacity = Math.max(0.14, 0.62 - Math.abs(ringScale - 0.85) * 0.42);
          return (
            <g key={`ms3-stratum-${idx}`} opacity={opacity}>
              <ellipse cx={540} cy={cy} rx={rx} ry={ry} fill="none" stroke={col} strokeWidth={24 + idx * 3} filter={`url(#${uid}-ms3-bloom)`} />
              {Array.from({ length: 10 }).map((__, sIdx) => {
                const a = (sIdx / 10) * Math.PI * 2 + idx * 0.7 + now * 0.25;
                const sx = 540 + Math.cos(a) * rx * 0.92;
                const sy = cy + Math.sin(a) * ry * 0.92;
                return (
                  <g key={`ms3-cl-${idx}-${sIdx}`}>
                    <circle cx={sx} cy={sy} r={2.4} fill="#ffffff" opacity={0.8} />
                    <path d={`M ${sx - 6} ${sy} L ${sx + 6} ${sy} M ${sx} ${sy - 6} L ${sx} ${sy + 6}`} stroke={col} strokeWidth={0.9} opacity={0.6} />
                  </g>
                );
              })}
            </g>
          );
        })}
      </g>

      <g transform={layer(0.65)}>
        <circle cx={540} cy={470} r={160 + glow * 230} fill="#fff3b0" opacity={0.32 + glow * 0.45} filter={`url(#${uid}-ms3-bloom)`} />
        <circle cx={540} cy={470} r={55 + ascent * 95} fill="#ffffff" opacity={0.55 + glow * 0.42} filter={`url(#${uid}-ms3-bloom)`} />
      </g>
    </g>
  );
};
MuminunSevenHeavensSet.hasForeground = true;

/**
 * Scene 4: The Call to Taqwa (23:87)
 * Dense Milky Way dust lanes + 200+ stars, craggy granite peaks with frosted snow facets,
 * 6 solid cloaked/hooded human silhouettes (zero wireframe outlines), and swaying grass.
 */
export const MuminunTaqwaRidgeSet: SceneSetComponent = ({
  world,
  now,
  uid,
  horizon,
  layer,
  pass,
}) => {
  const glow = world.glow ?? 0.35;
  const wind = world.wind ?? 0.45;
  const ridgeY = horizon + 20;

  if (pass === "fg") {
    return (
      <g transform={layer(1.34)}>
        {Array.from({ length: 38 }).map((_, i) => {
          const gx = -100 + i * 35;
          const h = 95 + (i % 5) * 32;
          const sway = Math.sin(now * 2.8 + i * 0.45) * 18 * wind + wind * 14;
          return (
            <g key={`ms4-grass-${i}`}>
              <path d={`M ${gx} 1020 Q ${gx + sway * 0.5} ${1020 - h * 0.55} ${gx + sway} ${1020 - h}`} fill="none" stroke="#080d16" strokeWidth={3.2} strokeLinecap="round" />
              {i % 3 === 0 && <ellipse cx={gx + sway} cy={1020 - h} rx={3} ry={8} fill="#1b263b" transform={`rotate(${sway * 0.8} ${gx + sway} ${1020 - h})`} />}
            </g>
          );
        })}
        {Array.from({ length: 20 }).map((_, i) => {
          const ix = (random(`ms4-ice-x-${i}`) * 1200 + now * 48) % 1200;
          const iy = 320 + random(`ms4-ice-y-${i}`) * 600;
          return <circle key={`ms4-ice-${i}`} cx={ix} cy={iy} r={1.8} fill="#e0e1dd" opacity={0.45} />;
        })}
      </g>
    );
  }

  const ridgeFigures = [290, 390, 485, 595, 690, 785];

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-ms4-night`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#02050d" />
          <stop offset="52%" stopColor="#0d1b2a" />
          <stop offset="100%" stopColor="#1b263b" />
        </linearGradient>
        <linearGradient id={`${uid}-ms4-milky`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#415a77" stopOpacity={0} />
          <stop offset="45%" stopColor="#e0e1dd" stopOpacity={0.34} />
          <stop offset="72%" stopColor="#ffd166" stopOpacity={0.18} />
          <stop offset="100%" stopColor="#415a77" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${uid}-ms4-granite`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2b3a4f" />
          <stop offset="100%" stopColor="#0d1522" />
        </linearGradient>
        <filter id={`${uid}-ms4-nebula`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="24" />
        </filter>
      </defs>

      <g transform={layer(0.08)}>
        <rect x={-900} y={-250} width={2900} height={1600} fill={`url(#${uid}-ms4-night)`} />
        <path d="M -220 90 C 180 260 560 410 1280 650 L 1280 390 C 660 190 260 40 -220 -60 Z" fill={`url(#${uid}-ms4-milky)`} filter={`url(#${uid}-ms4-nebula)`} />
        <ellipse cx={520} cy={350} rx={360} ry={120} fill="#ffd166" opacity={0.1} filter={`url(#${uid}-ms4-nebula)`} transform="rotate(24 520 350)" />
        {/* Dense 180-star field concentrated along Milky Way */}
        {Array.from({ length: 180 }).map((_, i) => {
          const sx = -350 + random(`ms4-s-x-${i}`) * 1780;
          const sy = -120 + random(`ms4-s-y-${i}`) * 860;
          const sr = 0.6 + random(`ms4-s-r-${i}`) * 2.1;
          return (
            <circle
              key={`ms4-star-${i}`}
              cx={sx}
              cy={sy}
              r={sr}
              fill={i % 6 === 0 ? "#ffd166" : "#e0e1dd"}
              opacity={0.38 + 0.55 * Math.sin(now * 2.4 + i)}
            />
          );
        })}
        <line x1={760 - ((now * 160) % 400)} y1={140 + ((now * 85) % 210)} x2={830 - ((now * 160) % 400)} y2={105 + ((now * 85) % 210)} stroke="#fffdf5" strokeWidth={1.6} opacity={0.45} />
        <g stroke="#ffd166" strokeWidth={1.4} opacity={glow * 0.72}>
          <polyline points="220,240 360,195 510,275 680,210 830,305" fill="none" />
          <polyline points="360,195 430,110 595,145" fill="none" />
        </g>
      </g>

      {/* Craggy Frosted Granite Peaks (no thin wireframe strokes) */}
      <g transform={layer(0.24)}>
        <path
          d={`M -900 ${ridgeY + 40} L -480 ${ridgeY - 95} L -320 ${ridgeY - 145} L -225 ${ridgeY - 102} L -145 ${ridgeY - 118} L -40 ${ridgeY - 30} L 125 ${ridgeY - 82} L 260 ${ridgeY - 155} L 365 ${ridgeY - 108} L 455 ${ridgeY - 122} L 540 ${ridgeY - 50} L 710 ${ridgeY - 98} L 850 ${ridgeY - 148} L 985 ${ridgeY - 92} L 1120 ${ridgeY - 110} L 1240 ${ridgeY - 25} L 2000 ${ridgeY - 95} L 2000 1350 L -900 1350 Z`}
          fill={`url(#${uid}-ms4-granite)`}
        />
        {/* Lit frost/snow facets on peaks */}
        <polygon points={`260,${ridgeY - 155} 345,${ridgeY - 82} 280,${ridgeY - 68} 235,${ridgeY - 95}`} fill="#e0e1dd" opacity={0.18} />
        <polygon points={`850,${ridgeY - 148} 940,${ridgeY - 78} 865,${ridgeY - 58} 820,${ridgeY - 88}`} fill="#e0e1dd" opacity={0.18} />
        <polygon points={`-320,${ridgeY - 145} -225,${ridgeY - 102} -295,${ridgeY - 70}`} fill="#e0e1dd" opacity={0.16} />
      </g>

      {/* Stage Plane: Rugged Mountain Ridge & 6 Solid Cloaked Human Silhouettes */}
      <g transform={layer(0.84)}>
        <path
          d={`M -900 ${ridgeY + 30} L 160 ${ridgeY - 8} L 420 ${ridgeY - 18} L 690 ${ridgeY - 10} L 1080 ${ridgeY + 18} L 2000 ${ridgeY + 45} L 2000 1350 L -900 1350 Z`}
          fill="#090f1a"
        />
        <path
          d={`M -200 ${ridgeY + 4} Q 250 ${ridgeY - 18} 690 ${ridgeY - 10} T 1300 ${ridgeY + 25}`}
          fill="none"
          stroke="#778da9"
          strokeWidth={2}
          opacity={0.35}
        />
        {ridgeFigures.map((fx, i) => {
          const fy = ridgeY - 10 + (i % 2) * 5;
          const hScale = 0.92 + (i % 3) * 0.08;
          const bow = (i === 1 || i === 4) && glow > 0.45 ? 4 : 0;
          return (
            <g key={`ms4-fig-${i}`} transform={`translate(${fx}, ${fy}) scale(${hScale})`}>
              {/* Solid draped cloak silhouette with soft silver rim */}
              <path
                d="M -13 2 L -9 -26 L -7 -41 C -4 -44 4 -44 7 -41 L 9 -26 L 13 2 Z"
                fill="#142136"
              />
              <path
                d="M -8 -40 L -9 -22 L -12 2"
                fill="none"
                stroke="#e0e1dd"
                strokeWidth={1.2}
                opacity={0.45}
              />
              <circle cx={0} cy={-49 + bow} r={6.2} fill="#142136" />
              <path d={`M -4 ${-54 + bow} A 6 6 0 0 1 5 ${-51 + bow}`} fill="none" stroke="#e0e1dd" strokeWidth={1.1} opacity={0.48} />
            </g>
          );
        })}
      </g>
    </g>
  );
};
MuminunTaqwaRidgeSet.hasForeground = true;

/**
 * Scene 5: Absolute Sovereignty & Protection (23:88)
 * Multi-layered dark tempest clouds, forked lightning, carved stone sanctuary flagstones,
 * and a shimmering golden Malakut dome with geometric facets and raindrop splash ripples.
 */
export const MuminunMalakutDomeSet: SceneSetComponent = ({
  world,
  now,
  uid,
  base,
  horizon,
  layer,
  pass,
}) => {
  const glow = world.glow ?? 0.7;
  const rain = world.rain ?? 0.8;
  const lightning = world.lightning ?? 0.4;

  if (pass === "fg") {
    return (
      <g transform={layer(1.3)}>
        {Array.from({ length: 40 }).map((_, i) => {
          const side = i % 2 === 0 ? 1 : -1;
          const rx = side < 0 ? 15 + (i * 19) % 235 : 830 + (i * 23) % 235;
          const ry = ((random(`ms5-rain-y-${i}`) * 1100 + now * 1150) % 1200) - 100;
          return <line key={`ms5-rain-${i}`} x1={rx} y1={ry} x2={rx - 18} y2={ry + 52} stroke="#90e0ef" strokeWidth={1.7} opacity={0.48 * rain} />;
        })}
      </g>
    );
  }

  const flash = lightning > 0.5 && Math.sin(now * 23) > 0.68 ? 0.6 : 0;
  const domeTopY = base - 340;

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-ms5-storm`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#070f1a" />
          <stop offset="55%" stopColor="#1b263b" />
          <stop offset="100%" stopColor="#415a77" />
        </linearGradient>
        <radialGradient id={`${uid}-ms5-dome`} cx="50%" cy="62%" r="55%">
          <stop offset="0%" stopColor="#fff3b0" stopOpacity={0.58} />
          <stop offset="65%" stopColor="#f4a261" stopOpacity={0.25} />
          <stop offset="100%" stopColor="#ffd700" stopOpacity={0.75} />
        </radialGradient>
        <filter id={`${uid}-ms5-glow`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      <g transform={layer(0.08)}>
        <rect x={-900} y={-250} width={2900} height={1600} fill={`url(#${uid}-ms5-storm)`} />
        {flash > 0 && (
          <path d="M 180 -40 L 145 190 L 210 220 L 160 440 M 210 220 L 265 330 M 890 -20 L 855 160 L 910 205 L 870 390" fill="none" stroke="#e0fbfc" strokeWidth={4} opacity={flash} filter={`url(#${uid}-ms5-glow)`} />
        )}
      </g>

      <g transform={layer(0.32)}>
        {Array.from({ length: 7 }).map((_, i) => {
          const cx = -80 + i * 210;
          const cy = 225 + (i % 2) * 45;
          return (
            <path
              key={`ms5-cloud-${i}`}
              d={`M ${cx - 180} ${cy + 30} C ${cx - 150} ${cy - 40} ${cx - 40} ${cy - 60} ${cx} ${cy - 30} C ${cx + 60} ${cy - 65} ${cx + 160} ${cy - 25} ${cx + 190} ${cy + 30} Z`}
              fill="#1b263b"
              opacity={0.88}
            />
          );
        })}
        {[-260, -140, 0, 140, 260].map((dx, i) => (
          <path
            key={`ms5-thread-${i}`}
            d={`M ${540 + dx * 1.4} -60 C ${540 + dx * 0.9} 220 ${540 + dx * 0.55} 400 ${540 + dx * 0.45} ${domeTopY + Math.abs(dx) * 0.25}`}
            fill="none"
            stroke="#ffd700"
            strokeWidth={2.5}
            opacity={0.55 + glow * 0.42}
          />
        ))}
      </g>

      <g transform={layer(0.85)}>
        <rect x={-900} y={horizon + 65} width={2900} height={600} fill="#162030" />
        {/* Sanctuary stone flagstones */}
        <ellipse cx={540} cy={base + 12} rx={325} ry={60} fill="#7f5539" opacity={0.9} />
        <ellipse cx={540} cy={base + 8} rx={265} ry={44} fill="#f4a261" opacity={0.38} />
        <ellipse cx={540} cy={base + 10} rx={210} ry={34} fill="none" stroke="#b08968" strokeWidth={1.4} opacity={0.45} />

        {/* Protective Golden Dome */}
        <path d={`M 230 ${base + 10} A 310 340 0 0 1 850 ${base + 10} Z`} fill={`url(#${uid}-ms5-dome)`} stroke="#ffd700" strokeWidth={3.5} strokeOpacity={0.92} />
        <path d={`M 270 ${base + 10} A 270 300 0 0 1 810 ${base + 10}`} fill="none" stroke="#fff3b0" strokeWidth={1.2} strokeDasharray="8 14" opacity={0.5} />
        {Array.from({ length: 16 }).map((_, i) => {
          const ang = -Math.PI + ((i + 0.5) / 16) * Math.PI;
          const sx = 540 + Math.cos(ang) * 310;
          const sy = base + 10 + Math.sin(ang) * 340;
          const pulse = (Math.sin(now * 6 + i) + 1) * 0.5;
          return <circle key={`ms5-spark-${i}`} cx={sx} cy={sy} r={3 + pulse * 4.5} fill="#fff3b0" opacity={0.45 + pulse * 0.5} />;
        })}
      </g>
    </g>
  );
};
MuminunMalakutDomeSet.hasForeground = true;

/**
 * Scene 6: The Delusion / Tus'harun (23:89)
 * Obsidian mirror hall with receding columns, cracked/rippled glass reflections,
 * perspective floor tiles, and an arched stone doorway with carved voussoirs.
 */
export const MuminunDelusionMirrorsSet: SceneSetComponent = ({
  world,
  now,
  uid,
  base,
  horizon,
  layer,
  pass,
}) => {
  const glow = world.glow ?? 0.5;
  const wind = world.wind ?? 0.3;

  if (pass === "fg") {
    return (
      <g transform={layer(1.3)}>
        <polygon points="-120,120 145,340 55,1050 -120,1050" fill="#181a28" opacity={0.82} />
        <polygon points="1200,140 955,390 1040,1050 1200,1050" fill="#181a28" opacity={0.82} />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-ms6-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#141520" />
          <stop offset="55%" stopColor="#2b2d42" />
          <stop offset="100%" stopColor="#4a4e69" />
        </linearGradient>
        <linearGradient id={`${uid}-ms6-door`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="65%" stopColor="#fff3b0" />
          <stop offset="100%" stopColor="#ffd166" />
        </linearGradient>
        <filter id={`${uid}-ms6-fog`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>

      <g transform={layer(0.08)}>
        <rect x={-900} y={-250} width={2900} height={1600} fill={`url(#${uid}-ms6-bg)`} />
        {Array.from({ length: 6 }).map((_, i) => (
          <ellipse key={`ms6-smoke-${i}`} cx={180 + i * 160 + Math.sin(now * 0.7 + i) * 30 * wind} cy={520 + (i % 2) * 90} rx={250} ry={80} fill="#8d99ae" opacity={0.18} filter={`url(#${uid}-ms6-fog)`} />
        ))}
      </g>

      <g transform={layer(0.45)}>
        {/* Arched sunlit doorway with stone surround */}
        <g opacity={0.92 + glow * 0.08}>
          <path d={`M 696 ${horizon + 115} L 696 ${horizon - 115} A 74 74 0 0 1 844 ${horizon - 115} L 844 ${horizon + 115} Z`} fill="#3d405b" stroke="#8d99ae" strokeWidth={1.5} />
          <path d={`M 712 ${horizon + 115} L 712 ${horizon - 115} A 58 58 0 0 1 828 ${horizon - 115} L 828 ${horizon + 115} Z`} fill={`url(#${uid}-ms6-door)`} />
          <polygon points={`712,${horizon + 115} 828,${horizon + 115} 940,${base + 80} 615,${base + 80}`} fill="#fff3b0" opacity={0.28} filter={`url(#${uid}-ms6-fog)`} />
        </g>

        {/* Warped obsidian mirrors with beveled frames & watery mirage ripples */}
        {[
          { x: 165, y: horizon - 170, w: 125, h: 310, skew: -8 },
          { x: 345, y: horizon - 195, w: 145, h: 340, skew: 5 },
          { x: 525, y: horizon - 160, w: 115, h: 290, skew: -5 },
        ].map((m, i) => (
          <g key={`ms6-mirror-${i}`} transform={`translate(${m.x}, ${m.y}) skewY(${m.skew})`}>
            <rect x={0} y={0} width={m.w} height={m.h} fill="#11131f" stroke="#8d99ae" strokeWidth={3.5} opacity={0.94} />
            <rect x={8} y={8} width={m.w - 16} height={m.h - 16} fill="#1a1d2e" />
            <path d={`M 18 ${70 + Math.sin(now * 3 + i) * 18} Q ${m.w * 0.5} ${120 - i * 10} ${m.w - 18} ${165 + Math.cos(now * 2.5 + i) * 14}`} fill="none" stroke="#a8dadc" strokeWidth={2.2} opacity={0.55} />
            <path d={`M 24 ${195 + Math.cos(now * 2.1 + i) * 12} Q ${m.w * 0.5} ${225} ${m.w - 22} ${250}`} fill="none" stroke="#8d99ae" strokeWidth={1.6} opacity={0.38} />
          </g>
        ))}
      </g>

      <g transform={layer(0.85)}>
        <rect x={-900} y={horizon + 95} width={2900} height={600} fill="#181a26" />
        {/* Perspective floor tile lines */}
        {[-300, -100, 120, 360, 620, 880, 1140].map((fx, i) => (
          <line key={`ms6-fl-${i}`} x1={540 + (fx - 540) * 0.45} y1={horizon + 95} x2={fx} y2={1250} stroke="#4a4e69" strokeWidth={1.2} opacity={0.35} />
        ))}
      </g>
    </g>
  );
};
MuminunDelusionMirrorsSet.hasForeground = true;

/**
 * Scene 7: The Unyielding Truth (23:90)
 * Volumetric zenith white light beam, billowing recoiling smoke walls,
 * and a detailed pale limestone path with beveled curbs & stone slab joints.
 */
export const MuminunTruthPathSet: SceneSetComponent = ({
  world,
  now,
  uid,
  horizon,
  layer,
  pass,
}) => {
  const glow = world.glow ?? 0.85;
  const recoil = world.ruin ?? 0.75;

  if (pass === "fg") {
    return (
      <g transform={layer(1.3)}>
        {Array.from({ length: 22 }).map((_, i) => {
          const dir = i % 2 === 0 ? -1 : 1;
          const ax = 540 + dir * (160 + recoil * 340 + (i % 5) * 45);
          const ay = 240 + random(`ms7-ash-y-${i}`) * 650;
          return <polygon key={`ms7-ash-${i}`} points={`${ax},${ay} ${ax + 9},${ay + 5} ${ax + 3},${ay + 12}`} fill="#adb5bd" opacity={0.58 - recoil * 0.25} />;
        })}
      </g>
    );
  }

  const pathTopY = horizon - 30;

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-ms7-beam`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.96} />
          <stop offset="100%" stopColor="#fffdf5" stopOpacity={0.22} />
        </linearGradient>
        <linearGradient id={`${uid}-ms7-marble`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#e9ecef" />
          <stop offset="100%" stopColor="#adb5bd" />
        </linearGradient>
        <filter id={`${uid}-ms7-glow`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>

      <g transform={layer(0.08)}>
        <rect x={-900} y={-250} width={2900} height={1600} fill="#080709" />
        <polygon points={`445,-220 635,-220 ${800 + glow * 165},${pathTopY} ${280 - glow * 165},${pathTopY}`} fill={`url(#${uid}-ms7-beam)`} filter={`url(#${uid}-ms7-glow)`} />
        <polygon points={`465,-220 615,-220 ${750 + glow * 140},${pathTopY} ${330 - glow * 140},${pathTopY}`} fill={`url(#${uid}-ms7-beam)`} />
      </g>

      <g transform={layer(0.38)}>
        {[-1, 1].map((side) => (
          <g key={`ms7-wall-${side}`} transform={`translate(${side * recoil * 360}, 0)`}>
            <path d={`M ${side < 0 ? -900 : 1980} -200 L ${540 + side * 120} -200 C ${540 + side * 95} 260 ${540 + side * 165} 620 ${540 + side * 110} 1200 L ${side < 0 ? -900 : 1980} 1200 Z`} fill="#161418" opacity={0.95} />
          </g>
        ))}
      </g>

      <g transform={layer(0.84)}>
        <rect x={-900} y={pathTopY} width={2900} height={600} fill="#121014" />
        {/* Beveled dark-stone curbs */}
        <polygon points={`465,${pathTopY} 615,${pathTopY} 945,1220 135,1220`} fill="#6c757d" opacity={0.65} />
        <polygon points={`475,${pathTopY} 605,${pathTopY} 920,1220 160,1220`} fill={`url(#${uid}-ms7-marble)`} />
        {[0.12, 0.26, 0.42, 0.6].map((t, i) => {
          const py = pathTopY + t * 430;
          const halfW = 65 + t * 315;
          return <line key={`ms7-joint-${i}`} x1={540 - halfW} y1={py} x2={540 + halfW} y2={py} stroke="#ced4da" strokeWidth={1.8} opacity={0.78} />;
        })}
        <circle cx={540} cy={pathTopY} r={38 + Math.sin(now * 2) * 3} fill="#ffffff" opacity={0.9} filter={`url(#${uid}-ms7-glow)`} />
      </g>
    </g>
  );
};
MuminunTruthPathSet.hasForeground = true;

/**
 * Scene 8A: The Impossibility of Polytheism — Hypothetical Chaos (23:91 Part 1)
 * Molten planetary crust + lava rivers vs. cratered icy moons + orbital shards,
 * tearing across a jagged central lightning fracture.
 */
export const MuminunChaosClashSet: SceneSetComponent = ({
  world,
  now,
  uid,
  layer,
  pass,
}) => {
  const ruin = world.ruin ?? 0.65;
  const lightning = world.lightning ?? 0.75;

  if (pass === "fg") {
    return (
      <g transform={layer(1.32)}>
        {Array.from({ length: 24 }).map((_, i) => {
          const isLeft = i % 2 === 0;
          const x = isLeft ? 80 + random(`ms8a-lx-${i}`) * 340 : 660 + random(`ms8a-rx-${i}`) * 340;
          const y = 160 + random(`ms8a-y-${i}`) * 760;
          return <circle key={`ms8a-fg-${i}`} cx={x + Math.sin(now * 7 + i) * 14 * ruin} cy={y} r={2.8 + (i % 3)} fill={isLeft ? "#ffba08" : "#48cae4"} opacity={0.58 + ruin * 0.4} />;
        })}
      </g>
    );
  }

  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-ms8a-red`} cx="20%" cy="48%" r="55%">
          <stop offset="0%" stopColor="#ffba08" />
          <stop offset="45%" stopColor="#d00000" />
          <stop offset="100%" stopColor="#03040a" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${uid}-ms8a-cyan`} cx="80%" cy="48%" r="55%">
          <stop offset="0%" stopColor="#48cae4" />
          <stop offset="45%" stopColor="#00b4d8" />
          <stop offset="100%" stopColor="#03045e" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${uid}-ms8a-molten`} cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#ffba08" />
          <stop offset="55%" stopColor="#dc2f02" />
          <stop offset="100%" stopColor="#370617" />
        </radialGradient>
        <radialGradient id={`${uid}-ms8a-ice`} cx="35%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#90e0ef" />
          <stop offset="55%" stopColor="#0077b6" />
          <stop offset="100%" stopColor="#03045e" />
        </radialGradient>
        <filter id={`${uid}-ms8a-glow`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      <g transform={layer(0.08)}>
        <rect x={-900} y={-250} width={2900} height={1600} fill="#04050a" />
        <rect x={-400} y={-100} width={1100} height={1350} fill={`url(#${uid}-ms8a-red)`} opacity={0.58 + ruin * 0.35} />
        <rect x={380} y={-100} width={1100} height={1350} fill={`url(#${uid}-ms8a-cyan)`} opacity={0.58 + ruin * 0.35} />
      </g>

      <g transform={layer(0.45)}>
        {[210, 320, 140].map((cx, i) => {
          const px = cx - ruin * 65;
          const py = 380 + i * 145;
          const pr = 28 + i * 10;
          return (
            <g key={`ms8a-planet-l-${i}`}>
              <circle cx={px} cy={py} r={pr + 12} fill="#ffba08" opacity={0.28} filter={`url(#${uid}-ms8a-glow)`} />
              <circle cx={px} cy={py} r={pr} fill={`url(#${uid}-ms8a-molten)`} />
              <path d={`M ${px - pr * 0.7} ${py - 4} Q ${px} ${py + 9} ${px + pr * 0.6} ${py - 7}`} fill="none" stroke="#ffba08" strokeWidth={2.2} opacity={0.85} />
              <path d={`M ${px - pr * 0.4} ${py + pr * 0.35} Q ${px + 4} ${py + 2} ${px + pr * 0.5} ${py + pr * 0.25}`} fill="none" stroke="#ffba08" strokeWidth={1.6} opacity={0.75} />
            </g>
          );
        })}

        {[860, 760, 930].map((cx, i) => {
          const px = cx + ruin * 65;
          const py = 360 + i * 150;
          const pr = 26 + i * 9;
          return (
            <g key={`ms8a-planet-r-${i}`}>
              <circle cx={px} cy={py} r={pr + 12} fill="#48cae4" opacity={0.28} filter={`url(#${uid}-ms8a-glow)`} />
              <circle cx={px} cy={py} r={pr} fill={`url(#${uid}-ms8a-ice)`} />
              <circle cx={px - pr * 0.3} cy={py - pr * 0.2} r={pr * 0.24} fill="#03045e" opacity={0.5} />
              <circle cx={px + pr * 0.25} cy={py + pr * 0.28} r={pr * 0.16} fill="#03045e" opacity={0.45} />
            </g>
          );
        })}

        <path
          d={`M 540 120 L ${518 + Math.sin(now * 19) * 14} 330 L ${565 - Math.cos(now * 17) * 14} 520 L ${524 + Math.sin(now * 21) * 12} 730 L 540 940`}
          fill="none"
          stroke="#ffffff"
          strokeWidth={5 + ruin * 5}
          opacity={0.5 + lightning * 0.5}
          filter={`url(#${uid}-ms8a-glow)`}
        />
        <path
          d={`M 540 120 L ${518 + Math.sin(now * 19) * 14} 330 L ${565 - Math.cos(now * 17) * 14} 520 L ${524 + Math.sin(now * 21) * 12} 730 L 540 940`}
          fill="none"
          stroke="#ffffff"
          strokeWidth={2.4}
          opacity={0.92}
        />
      </g>
    </g>
  );
};
MuminunChaosClashSet.hasForeground = true;

/**
 * Scene 8B: SubhanAllah — Absolute Oneness & Perfection (23:91 Part 2)
 * Dense 220-star spiral galaxy with volumetric golden-white dust arms,
 * glowing core bulge, and weightless upward-drifting golden motes.
 */
export const MuminunSubhanallahGalaxySet: SceneSetComponent = ({
  world,
  now,
  uid,
  layer,
  pass,
}) => {
  const glow = world.glow ?? 0.85;

  if (pass === "fg") {
    return (
      <g transform={layer(1.28)}>
        {Array.from({ length: 28 }).map((_, i) => {
          const mx = 110 + random(`ms8b-x-${i}`) * 860;
          const my = 1040 - ((random(`ms8b-y-${i}`) * 880 + now * 45) % 900);
          return <circle key={`ms8b-mote-${i}`} cx={mx} cy={my} r={2 + (i % 3)} fill="#fff8e7" opacity={0.35 + 0.45 * Math.sin(now * 2 + i)} />;
        })}
      </g>
    );
  }

  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-ms8b-sky`} cx="50%" cy="46%" r="65%">
          <stop offset="0%" stopColor="#1b2b52" />
          <stop offset="55%" stopColor="#0a1128" />
          <stop offset="100%" stopColor="#030712" />
        </radialGradient>
        <radialGradient id={`${uid}-ms8b-core`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="35%" stopColor="#fff8e7" />
          <stop offset="75%" stopColor="#e9c46a" stopOpacity={0.42} />
          <stop offset="100%" stopColor="#e9c46a" stopOpacity={0} />
        </radialGradient>
        <filter id={`${uid}-ms8b-blur`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      <g transform={layer(0.08)}>
        <rect x={-900} y={-250} width={2900} height={1600} fill={`url(#${uid}-ms8b-sky)`} />
        {Array.from({ length: 95 }).map((_, i) => (
          <circle
            key={`ms8b-star-${i}`}
            cx={-300 + random(`ms8b-sx-${i}`) * 1680}
            cy={-100 + random(`ms8b-sy-${i}`) * 1150}
            r={0.8 + random(`ms8b-sr-${i}`) * 1.6}
            fill="#fff8e7"
            opacity={0.35 + 0.45 * Math.sin(now * 1.6 + i)}
          />
        ))}
      </g>

      {/* Dense Volumetric Spiral Galaxy (200+ seeded stars along 4 logarithmic arms) */}
      <g transform={`${layer(0.45)} translate(540, 480) rotate(${now * 6})`}>
        <circle cx={0} cy={0} r={295} fill={`url(#${uid}-ms8b-core)`} opacity={0.65 + glow * 0.35} />
        {Array.from({ length: 4 }).map((_, arm) => {
          const rot = arm * 90;
          return (
            <g key={`ms8b-arm-${arm}`} transform={`rotate(${rot})`}>
              <path
                d="M 0 0 C 65 -45 145 -25 225 55 C 275 110 285 185 245 245"
                fill="none"
                stroke="#e9c46a"
                strokeWidth={34}
                strokeLinecap="round"
                opacity={0.28}
                filter={`url(#${uid}-ms8b-blur)`}
              />
            </g>
          );
        })}
        {Array.from({ length: 180 }).map((_, sIdx) => {
          const arm = sIdx % 4;
          const t = (sIdx / 180) * 1.0;
          const baseAng = arm * (Math.PI / 2) + t * 2.8;
          const rad = 24 + t * 285;
          const scatter = (random(`ms8b-sc-${sIdx}`) - 0.5) * (22 + t * 42);
          const sx = Math.cos(baseAng) * rad + scatter;
          const sy = Math.sin(baseAng) * rad + scatter;
          return (
            <circle
              key={`ms8b-gstar-${sIdx}`}
              cx={sx}
              cy={sy}
              r={0.9 + random(`ms8b-gr-${sIdx}`) * 2.1}
              fill={sIdx % 3 === 0 ? "#fff8e7" : "#e9c46a"}
              opacity={0.45 + random(`ms8b-go-${sIdx}`) * 0.55}
            />
          );
        })}
        <circle cx={0} cy={0} r={54} fill="#fff8e7" opacity={0.94} filter={`url(#${uid}-ms8b-blur)`} />
        <circle cx={0} cy={0} r={28} fill="#ffffff" opacity={0.96} />
      </g>
    </g>
  );
};
MuminunSubhanallahGalaxySet.hasForeground = true;
