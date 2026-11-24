import { random } from "remotion";
import type { SceneSetComponent } from "./types";

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

/**
 * Scene 1: Remembering Allah While Standing (3:191)
 * Dawn canyon vista with stratified sandstone peaks, sea of milky valley mist,
 * low-angle amber sunbeam god-rays, limestone ledge with juniper root,
 * and foreground wild desert sage with sliding morning dewdrop.
 */
export const ImranDawnCanyonSet: SceneSetComponent = ({
  world,
  now,
  uid,
  layer,
  pass,
}) => {
  const rise = clamp01(world.rise ?? 0.3);
  const wind = clamp01(world.wind ?? 0.35);

  if (pass === "fg") {
    const dewDropProgress = clamp01((rise - 0.55) / 0.45);
    const dewFallY = 855 + dewDropProgress * dewDropProgress * 195;
    const dewAlpha = 1 - Math.max(0, (dewDropProgress - 0.82) * 5);
    const sageSway = Math.sin(now * 1.8) * (3 + wind * 5);

    return (
      <g transform={layer(1.28)}>
        <defs>
          <linearGradient id={`${uid}-im1-fg-rock`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3c3a37" />
            <stop offset="45%" stopColor="#262422" />
            <stop offset="100%" stopColor="#121110" />
          </linearGradient>
          <radialGradient id={`${uid}-im1-dew`} cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#cce8f4" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#6ea8bf" stopOpacity="0.35" />
          </radialGradient>
        </defs>

        {/* Foreground jagged weathered limestone ledge visible above torn paper */}
        <path
          d="M -420 945 L -110 920 L 140 938 L 360 912 L 540 948 L 880 968 L 1180 942 L 1520 930 L 1520 1450 L -420 1450 Z"
          fill={`url(#${uid}-im1-fg-rock)`}
        />
        {/* Rim light along foreground limestone top */}
        <path
          d="M -420 945 L -110 920 L 140 938 L 360 912 L 540 948 L 880 968 L 1180 942 L 1520 930"
          fill="none"
          stroke="#ffb703"
          strokeWidth={2.8}
          opacity={0.42 + rise * 0.35}
        />
        {/* Hairline sedimentary cracks with damp dark soil */}
        <path
          d="M 120 938 L 152 998 L 138 1045 M 410 928 L 445 985 L 422 1040 M 780 964 L 758 1018 L 790 1055"
          fill="none"
          stroke="#0c0b0a"
          strokeWidth={3.2}
          strokeLinecap="round"
          opacity={0.78}
        />
        {/* Pale-green dry lichen patches (#7F8C72) */}
        {Array.from({ length: 14 }).map((_, i) => {
          const lx = -120 + i * 95 + random(`im1-lich-x-${i}`) * 40;
          const ly = 942 + random(`im1-lich-y-${i}`) * 65;
          const lr = 14 + random(`im1-lich-r-${i}`) * 22;
          return (
            <ellipse
              key={`im1-lich-${i}`}
              cx={lx}
              cy={ly}
              rx={lr}
              ry={lr * 0.48}
              fill="#7f8c72"
              opacity={0.55 + random(`im1-lich-o-${i}`) * 0.3}
            />
          );
        })}

        {/* Wild desert sage clusters with silver-green leaves */}
        <g transform={`translate(215, 922) rotate(${sageSway * 0.5})`}>
          {[-42, -22, -4, 18, 38].map((ang, idx) => (
            <g key={`im1-sage-l-${idx}`} transform={`rotate(${ang + sageSway * 0.35})`}>
              <path
                d="M 0 0 C -14 -38 -10 -78 0 -104 C 10 -78 14 -38 0 0 Z"
                fill={idx % 2 === 0 ? "#8da187" : "#6c7f67"}
                stroke="#ffb703"
                strokeOpacity={0.35}
                strokeWidth={1.2}
              />
              <circle
                cx={-3}
                cy={-56 - idx * 4}
                r={3.2}
                fill={`url(#${uid}-im1-dew)`}
                opacity={0.85}
              />
            </g>
          ))}
          {/* Hero leaf tip + sliding morning dewdrop */}
          <path
            d="M 48 6 C 72 -32 108 -54 142 -58 C 118 -30 84 -6 48 6 Z"
            fill="#9cb096"
            stroke="#ffd166"
            strokeWidth={1.5}
            strokeOpacity={0.5}
          />
          {dewAlpha > 0.02 && (
            <g
              transform={`translate(${140 + dewDropProgress * 6}, ${dewFallY - 922})`}
              opacity={dewAlpha}
            >
              <path
                d="M 0 -14 C 6 -5 9 2 9 7 A 9 9 0 1 1 -9 7 C -9 2 -6 -5 0 -14 Z"
                fill={`url(#${uid}-im1-dew)`}
                stroke="#ffffff"
                strokeWidth={1}
                strokeOpacity={0.7}
              />
              <circle cx={-3} cy={4} r={2.2} fill="#ffffff" opacity={0.9} />
            </g>
          )}
        </g>

        {/* Right-side sage cluster */}
        <g transform={`translate(930, 954) rotate(${-sageSway * 0.4})`}>
          {[-35, -14, 10, 30].map((ang, idx) => (
            <path
              key={`im1-sage-r-${idx}`}
              transform={`rotate(${ang})`}
              d="M 0 0 C -10 -32 -8 -66 0 -86 C 8 -66 10 -32 0 0 Z"
              fill="#7c8f76"
              opacity={0.9}
            />
          ))}
        </g>

        {/* Illuminated drifting dawn dust and moisture motes */}
        {Array.from({ length: 28 }).map((_, i) => {
          const mx = random(`im1-dust-x-${i}`) * 1160 - 40;
          const my =
            220 +
            random(`im1-dust-y-${i}`) * 860 +
            Math.sin(now * 1.4 + i) * 14;
          const mr = 1.3 + random(`im1-dust-r-${i}`) * 2.2;
          return (
            <circle
              key={`im1-dust-${i}`}
              cx={mx}
              cy={my}
              r={mr}
              fill="#ffe8b6"
              opacity={
                (0.15 + rise * 0.55) * (0.4 + 0.6 * Math.sin(now * 2.6 + i) ** 2)
              }
            />
          );
        })}
      </g>
    );
  }

  const mistShift = Math.sin(now * 0.35) * 42;
  const beamIntensity = 0.25 + rise * 0.65;

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-im1-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="42%" stopColor="#1e2948" />
          <stop offset="76%" stopColor="#7a4b52" />
          <stop offset="100%" stopColor="#f4a261" />
        </linearGradient>
        <radialGradient id={`${uid}-im1-sun`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff8d6" stopOpacity="1" />
          <stop offset="35%" stopColor="#ffb703" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#f4a261" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-im1-peak-lit`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d98a5f" />
          <stop offset="45%" stopColor="#6c4d5b" />
          <stop offset="100%" stopColor="#1e2235" />
        </linearGradient>
        <linearGradient id={`${uid}-im1-mist`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8eef2" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#cfdce6" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#9ab0c2" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id={`${uid}-im1-beam`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffd166" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#f4a261" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-im1-ledge`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4c4844" />
          <stop offset="35%" stopColor="#2f2c29" />
          <stop offset="100%" stopColor="#171514" />
        </linearGradient>
        <filter id={`${uid}-im1-blur`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      {/* Plane 1: Dawn sky (0.08) */}
      <g transform={layer(0.08)}>
        <rect x={-900} y={-250} width={2900} height={1600} fill={`url(#${uid}-im1-sky)`} />
        <circle
          cx={210}
          cy={640 - rise * 45}
          r={220 + rise * 75}
          fill={`url(#${uid}-im1-sun)`}
        />
        <circle cx={210} cy={640 - rise * 45} r={34} fill="#fffdf0" opacity={0.95} />
      </g>

      {/* Plane 2: Distant stratified sandstone peaks (0.18) */}
      <g transform={layer(0.18)}>
        <path
          d="M -600 780 L -290 480 L -80 560 L 140 390 L 340 530 L 580 420 L 820 575 L 1080 450 L 1480 680 L 1480 1120 L -600 1120 Z"
          fill="#1e2235"
        />
        {/* Sunlit eastern faces */}
        <path
          d="M 140 390 L 340 530 L 235 660 L 115 565 Z M 580 420 L 820 575 L 690 710 L 520 580 Z"
          fill={`url(#${uid}-im1-peak-lit)`}
          opacity={0.78 + rise * 0.2}
        />
        {/* Vertical erosion grooves */}
        {[155, 195, 250, 565, 610, 665].map((gx, idx) => (
          <path
            key={`im1-groove-${idx}`}
            d={`M ${gx} ${430 + (idx % 2) * 35} L ${gx - 18} ${650 + (idx % 3) * 30}`}
            stroke="#141726"
            strokeWidth={3.5}
            opacity={0.55}
          />
        ))}
        {/* Razor-thin amber rim light on mountain crests */}
        <path
          d="M -290 480 L -80 560 L 140 390 L 340 530 L 580 420 L 820 575 L 1080 450"
          fill="none"
          stroke="#ffb703"
          strokeWidth={2.5}
          opacity={0.35 + rise * 0.45}
        />
      </g>

      {/* Plane 3: Milky valley mist sea & volumetric god-rays (0.42) */}
      <g transform={layer(0.42)}>
        <g filter={`url(#${uid}-im1-blur)`}>
          <path
            d={`M ${-600 + mistShift} 730 C -220 675 60 760 360 705 C 640 655 920 740 1420 695 L 1420 1120 L -600 1120 Z`}
            fill={`url(#${uid}-im1-mist)`}
          />
          <path
            d={`M ${-540 - mistShift * 0.6} 810 C -150 755 180 835 490 785 C 790 735 1060 820 1460 780 L 1460 1160 L -540 1160 Z`}
            fill="#e8eef2"
            opacity={0.62}
          />
        </g>
        {/* Volumetric diagonal pale-gold light shafts */}
        <g opacity={beamIntensity}>
          <polygon points="150,410 380,410 1050,1080 520,1080" fill={`url(#${uid}-im1-beam)`} />
          <polygon points="240,460 460,460 1240,1020 820,1020" fill={`url(#${uid}-im1-beam)`} />
        </g>
      </g>

      {/* Plane 4: Stage limestone ledge + gnarled juniper root (0.85) */}
      <g transform={layer(0.85)}>
        <path
          d="M 410 925 L 540 885 L 740 878 L 950 888 L 1380 910 L 1380 1350 L 380 1350 Z"
          fill={`url(#${uid}-im1-ledge)`}
        />
        {/* Rim light on hero ledge */}
        <path
          d="M 410 925 L 540 885 L 740 878 L 950 888 L 1380 910"
          fill="none"
          stroke="#ffb703"
          strokeWidth={3.2}
          opacity={0.55 + rise * 0.35}
        />
        {/* Contact shadow under standing believer at x=730 */}
        <ellipse cx={730} cy={890} rx={58} ry={12} fill="#0c0b0a" opacity={0.65} />

        {/* Gnarled, wind-sculpted juniper root twisting out of the stone beside the figure */}
        <g transform="translate(825, 886)">
          <path
            d="M 0 12 C 18 -24 52 -46 42 -96 C 36 -128 62 -152 88 -166"
            fill="none"
            stroke="#3b2f27"
            strokeWidth={14}
            strokeLinecap="round"
          />
          <path
            d="M 0 12 C 18 -24 52 -46 42 -96 C 36 -128 62 -152 88 -166"
            fill="none"
            stroke="#ffb703"
            strokeWidth={2.2}
            strokeOpacity={0.45}
          />
          <path
            d="M 38 -82 C 14 -102 -8 -108 -22 -122 M 58 -134 C 82 -128 106 -136 122 -148"
            fill="none"
            stroke="#4a3b31"
            strokeWidth={7}
            strokeLinecap="round"
          />
        </g>
      </g>
    </g>
  );
};
ImranDawnCanyonSet.hasForeground = true;

/**
 * Scene 2: Remembering Allah While Sitting (3:191)
 * Ancient silver-barked olive tree casting dappled afternoon bokeh over
 * a sun-warmed river boulder, terraced golden hills, and crystal-clear
 * foreground mountain stream with submerged pebbles and caustics.
 */
export const ImranOliveStreamSet: SceneSetComponent = ({
  world,
  now,
  uid,
  layer,
  pass,
}) => {
  const wind = clamp01(world.wind ?? 0.35);
  const river = clamp01(world.river ?? 0.8);
  const glow = clamp01(world.glow ?? 0.65);

  if (pass === "fg") {
    const leafDrift = ((now * 48) % 1300) - 180;
    return (
      <g transform={layer(1.30)}>
        <defs>
          <linearGradient id={`${uid}-im2-stream`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3a6b7c" stopOpacity="0.88" />
            <stop offset="55%" stopColor="#264e5c" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#1b3842" stopOpacity="0.96" />
          </linearGradient>
        </defs>

        {/* Diagonal crystal-clear shallow mountain stream across bottom-left */}
        <path
          d="M -420 845 C -60 885 260 925 540 995 C 740 1045 880 1120 1020 1240 L -420 1240 Z"
          fill={`url(#${uid}-im2-stream)`}
        />

        {/* Submerged river pebbles in ochre, slate, and terracotta */}
        {Array.from({ length: 22 }).map((_, i) => {
          const px = -140 + random(`im2-peb-x-${i}`) * 760;
          const py = 905 + random(`im2-peb-y-${i}`) * 150;
          const rx = 12 + random(`im2-peb-rx-${i}`) * 20;
          const ry = rx * (0.52 + random(`im2-peb-ry-${i}`) * 0.25);
          const colors = ["#c28f53", "#5c6773", "#b56347", "#8a7968"];
          return (
            <ellipse
              key={`im2-peb-${i}`}
              cx={px}
              cy={py}
              rx={rx}
              ry={ry}
              fill={colors[i % colors.length]}
              opacity={0.68}
            />
          );
        })}

        {/* Dancing caustic light patterns & specular sun glint */}
        {Array.from({ length: 14 }).map((_, i) => {
          const cx = -80 + i * 64 + Math.sin(now * 2.4 + i) * 16;
          const cy = 895 + i * 11 + Math.cos(now * 2.1 + i * 1.4) * 8;
          return (
            <ellipse
              key={`im2-caus-${i}`}
              cx={cx}
              cy={cy}
              rx={28 + Math.sin(now * 3 + i) * 10}
              ry={7}
              transform={`rotate(14 ${cx} ${cy})`}
              fill="#ffe8b6"
              opacity={(0.26 + glow * 0.45) * river}
            />
          );
        })}

        {/* Floating fallen olive leaves drifting slowly past the lens */}
        {[0, 1, 2, 3].map((i) => {
          const lx = leafDrift + i * 240;
          const ly = 915 + i * 28 + Math.sin(now * 1.8 + i) * 10;
          return (
            <path
              key={`im2-leaf-${i}`}
              d={`M ${lx} ${ly} C ${lx + 14} ${ly - 8} ${lx + 28} ${ly - 4} ${lx + 38} ${ly + 4} C ${lx + 24} ${ly + 10} ${lx + 10} ${ly + 8} ${lx} ${ly} Z`}
              fill="#6b7f5e"
              stroke="#dbe4d5"
              strokeWidth={0.8}
              opacity={0.92}
            />
          );
        })}
      </g>
    );
  }

  const branchSway = Math.sin(now * 1.4) * (2.5 + wind * 4);

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-im2-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6c8fa3" />
          <stop offset="55%" stopColor="#d9c6a3" />
          <stop offset="100%" stopColor="#ffe8b6" />
        </linearGradient>
        <linearGradient id={`${uid}-im2-hill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c2a878" />
          <stop offset="60%" stopColor="#8c7853" />
          <stop offset="100%" stopColor="#2f3e2e" />
        </linearGradient>
        <linearGradient id={`${uid}-im2-boulder`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b8aa96" />
          <stop offset="45%" stopColor="#7c7366" />
          <stop offset="100%" stopColor="#3d3832" />
        </linearGradient>
      </defs>

      {/* Plane 1: Warm afternoon sky, glowing sun, diagonal sunbeams & painterly clouds (0.10) */}
      <g transform={layer(0.10)}>
        <rect x={-900} y={-250} width={2900} height={1600} fill={`url(#${uid}-im2-sky)`} />
        {/* Warm afternoon sun with soft halo */}
        <circle cx={880} cy={275} r={240} fill="#ffe8b6" opacity={0.32 + glow * 0.25} />
        <circle cx={880} cy={275} r={115} fill="#fff3cc" opacity={0.65 + glow * 0.2} />
        <circle cx={880} cy={275} r={52} fill="#fffdf5" opacity={0.92} />
        {/* Painterly multi-puff afternoon clouds */}
        {[
          { x: 110, y: 205, s: 1.05 },
          { x: 520, y: 155, s: 0.85 },
          { x: 960, y: 390, s: 0.78 },
        ].map((cl, idx) => (
          <g
            key={`im2-cl-${idx}`}
            transform={`translate(${cl.x + Math.sin(now * 0.25 + idx) * 18}, ${cl.y}) scale(${cl.s})`}
            opacity={0.72}
          >
            <path
              d="M -110 18 C -105 -12 -65 -26 -35 -12 C -15 -44 45 -44 68 -10 C 102 -18 135 2 128 24 C 75 34 -55 34 -110 18 Z"
              fill="#fff8e8"
            />
            <path
              d="M -95 18 C -45 24 65 24 120 18 C 75 32 -50 32 -95 18 Z"
              fill="#d9c6a3"
              opacity={0.65}
            />
          </g>
        ))}
        {/* Diagonal dappled afternoon sunbeams */}
        <polygon points="880,275 1040,275 560,960 220,960" fill="#ffe8b6" opacity={0.14 + glow * 0.14} />
        <polygon points="780,275 880,275 320,960 60,960" fill="#ffe8b6" opacity={0.1 + glow * 0.1} />
      </g>

      {/* Plane 2: Hazy blue-gray mountains & terraced golden grass hills with stone walls & wild grass (0.24) */}
      <g transform={layer(0.24)}>
        <path
          d="M -600 680 Q -150 530 240 625 T 940 565 T 1560 650 L 1560 1100 L -600 1100 Z"
          fill="#6d7c87"
          opacity={0.75}
        />
        <path
          d="M -600 695 Q -150 555 240 645 T 940 585 T 1560 665"
          fill="none"
          stroke="#ffe8b6"
          strokeWidth={2}
          opacity={0.45}
        />
        <path
          d="M -600 755 C -220 705 120 750 460 720 C 820 690 1120 735 1560 710 L 1560 1240 L -600 1240 Z"
          fill={`url(#${uid}-im2-hill)`}
        />
        {/* Detailed dry-stone limestone terrace walls */}
        <g opacity={0.82}>
          <path d="M -260 785 L 280 765 L 280 792 L -260 812 Z" fill="#8f8678" />
          <path d="M 560 754 L 1180 768 L 1180 796 L 560 782 Z" fill="#8f8678" />
          {Array.from({ length: 14 }).map((_, i) => (
            <rect
              key={`im2-st-${i}`}
              x={570 + i * 42}
              y={758 + (i % 2) * 11}
              width={36}
              height={9}
              rx={2}
              fill={i % 2 === 0 ? "#b0a594" : "#787064"}
            />
          ))}
        </g>
        {/* Swaying golden wild grass tufts (#C2A878) */}
        {Array.from({ length: 24 }).map((_, i) => {
          const gx = -120 + i * 58;
          const gy = 735 + (i % 3) * 18;
          const sway = Math.sin(now * 2.1 + i) * 4;
          return (
            <path
              key={`im2-gr-${i}`}
              d={`M ${gx} ${gy} Q ${gx - 6 + sway} ${gy - 22} ${gx - 10 + sway} ${gy - 34} M ${gx} ${gy} Q ${gx + 4 + sway} ${gy - 26} ${gx + 8 + sway} ${gy - 38}`}
              fill="none"
              stroke="#d4bd8a"
              strokeWidth={2}
              strokeLinecap="round"
              opacity={0.78}
            />
          );
        })}
      </g>

      {/* Plane 3: Ancient massive olive tree with gnarled fissured bark & organic dual-toned foliage (0.48) */}
      <g transform={layer(0.48)}>
        <g transform="translate(205, 905)">
          {/* Root buttresses gripping earth */}
          <path
            d="M -95 25 C -65 5 -45 -18 -38 -45 L 48 -45 C 58 -15 82 10 112 25 Z"
            fill="#57554f"
          />
          {/* Deeply twisted silver-gray trunk (#6B6A65) */}
          <path
            d="M -64 20 C -58 -110 -34 -245 -8 -355 C 18 -435 105 -505 245 -540 L 265 -505 C 145 -465 72 -392 42 -315 C 20 -210 30 -95 45 20 Z"
            fill="#6b6a65"
          />
          {/* Lit bark highlight & deep fissures */}
          <path
            d="M 18 12 C 12 -105 8 -215 30 -312 C 55 -390 120 -455 225 -495"
            fill="none"
            stroke="#94928a"
            strokeWidth={7}
            strokeLinecap="round"
            opacity={0.55}
          />
          <path
            d="M -32 14 C -22 -108 -2 -220 18 -315 M -10 -15 C -2 -125 14 -215 32 -295"
            fill="none"
            stroke="#3d3c38"
            strokeWidth={5}
            strokeLinecap="round"
          />
          {/* Secondary twisting branches */}
          <path
            d="M 10 -330 C -45 -420 -130 -470 -225 -495 M 45 -375 C 95 -455 155 -515 210 -565 M -5 -360 C -15 -435 -50 -495 -95 -545"
            fill="none"
            stroke="#595853"
            strokeWidth={18}
            strokeLinecap="round"
          />
          {/* Organic clustered olive foliage (no flat grid ovals) */}
          <g transform={`rotate(${branchSway * 0.35} 60 -450)`}>
            {[
              { x: -210, y: -495, r: 92, c: "#3f523b" },
              { x: -120, y: -545, r: 105, c: "#4a5d46" },
              { x: -10, y: -575, r: 112, c: "#364733" },
              { x: 115, y: -555, r: 108, c: "#4a5d46" },
              { x: 225, y: -515, r: 95, c: "#586b53" },
              { x: -155, y: -455, r: 85, c: "#2f3e2e" },
              { x: -35, y: -485, r: 98, c: "#4a5d46" },
              { x: 95, y: -475, r: 94, c: "#3c4d38" },
              { x: 195, y: -445, r: 82, c: "#586b53" },
            ].map((cl, idx) => (
              <g key={`im2-ocl-${idx}`} transform={`translate(${cl.x}, ${cl.y})`}>
                <path
                  d={`M ${-cl.r} 10 C ${-cl.r * 0.9} ${-cl.r * 0.55} ${-cl.r * 0.3} ${-cl.r * 0.8} 0 ${-cl.r * 0.65} C ${cl.r * 0.35} ${-cl.r * 0.82} ${cl.r * 0.92} ${-cl.r * 0.5} ${cl.r} 12 C ${cl.r * 0.7} ${cl.r * 0.42} ${-cl.r * 0.65} ${cl.r * 0.44} ${-cl.r} 10 Z`}
                  fill={cl.c}
                />
                {/* Silvery-white underside & sunlit leaf edge */}
                <path
                  d={`M ${-cl.r * 0.6} 14 Q 0 ${cl.r * 0.34} ${cl.r * 0.65} 12`}
                  fill="none"
                  stroke="#b8c4b4"
                  strokeWidth={6}
                  strokeLinecap="round"
                  opacity={0.35}
                />
              </g>
            ))}
            {/* Fine individual olive leaf twigs */}
            {Array.from({ length: 32 }).map((_, i) => {
              const lx = -255 + random(`im2-tw-x-${i}`) * 515;
              const ly = -605 + random(`im2-tw-y-${i}`) * 185;
              const ang = -40 + random(`im2-tw-a-${i}`) * 80;
              return (
                <path
                  key={`im2-tw-${i}`}
                  transform={`translate(${lx}, ${ly}) rotate(${ang})`}
                  d="M -14 0 C -6 -5 6 -5 14 0 C 6 5 -6 5 -14 0 Z"
                  fill={i % 3 === 0 ? "#c5d1c0" : "#5c7056"}
                  opacity={0.78}
                />
              );
            })}
          </g>
        </g>

        {/* Dappled golden bokeh circles & pollen shafts */}
        {Array.from({ length: 20 }).map((_, i) => {
          const bx = 180 + random(`im2-bok-x-${i}`) * 680 + Math.sin(now * 1.6 + i) * 14;
          const by = 420 + random(`im2-bok-y-${i}`) * 480;
          const br = 8 + random(`im2-bok-r-${i}`) * 18;
          return (
            <circle
              key={`im2-bok-${i}`}
              cx={bx}
              cy={by}
              r={br}
              fill="#ffe8b6"
              opacity={0.14 + glow * 0.22 * (0.5 + 0.5 * Math.sin(now * 2.2 + i))}
            />
          );
        })}
      </g>

      {/* Plane 4: Ground bank + sculpted sun-warmed river boulder (0.85) */}
      <g transform={layer(0.85)}>
        <path
          d="M -600 895 Q 160 855 620 885 T 1480 875 L 1480 1400 L -600 1400 Z"
          fill="#2f3e2e"
        />
        {/* Grass tufts along bank */}
        {Array.from({ length: 16 }).map((_, i) => {
          const bx = -120 + i * 78;
          return (
            <path
              key={`im2-bg-${i}`}
              d={`M ${bx} 888 L ${bx - 6} 866 M ${bx} 888 L ${bx + 5} 864`}
              stroke="#4a5d46"
              strokeWidth={2.5}
              strokeLinecap="round"
            />
          );
        })}
        {/* Sculpted sun-warmed river boulder for seated believer at x=455, y=865 */}
        <path
          d="M 270 912 C 282 868 338 846 455 846 C 572 846 625 872 642 912 C 648 938 612 958 455 958 C 298 958 260 936 270 912 Z"
          fill={`url(#${uid}-im2-boulder)`}
        />
        <path
          d="M 305 868 C 365 848 540 848 605 870"
          fill="none"
          stroke="#ffe8b6"
          strokeWidth={3}
          opacity={0.45}
        />
        {/* Moss patches on boulder */}
        <ellipse cx={322} cy={898} rx={26} ry={10} fill="#4a5d46" opacity={0.65} />
        <ellipse cx={585} cy={904} rx={22} ry={8} fill="#3f523b" opacity={0.6} />
        <ellipse cx={455} cy={866} rx={55} ry={11} fill="#1f291e" opacity={0.45} />
      </g>
    </g>
  );
};
ImranOliveStreamSet.hasForeground = true;

/**
 * Scene 3: Remembering Allah Lying on Their Sides (3:191)
 * Mudbrick chamber at night with a tall arched stone window framing a starlit
 * desert plain and crescent moon; sheer linen curtains billow in cool silvery
 * moonlight over the peacefully resting believer; foreground tufted rug and
 * flickering hammered brass oil lamp.
 */
export const ImranMoonlitWindowSet: SceneSetComponent = ({
  world,
  now,
  uid,
  layer,
  pass,
}) => {
  const wind = clamp01(world.wind ?? 0.3);
  const glow = clamp01(world.glow ?? 0.7);

  if (pass === "fg") {
    const flameFlicker = 0.88 + 0.14 * Math.sin(now * 14) + 0.08 * Math.cos(now * 23);
    return (
      <g transform={layer(1.26)}>
        <defs>
          <radialGradient id={`${uid}-im3-lamp-glow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff9f1c" stopOpacity="0.65" />
            <stop offset="45%" stopColor="#e07a5f" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#e07a5f" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Hand-woven geometric wool rug (#4A2525, #222222, #C9BFA9) */}
        <g transform="translate(0, 880)">
          <polygon points="-140,80 980,80 1120,260 -260,260" fill="#4a2525" />
          <polygon points="-40,100 880,100 990,235 -140,235" fill="none" stroke="#c9bfa9" strokeWidth={5} opacity={0.7} />
          <polygon points="180,122 450,122 500,198 130,198" fill="#222222" opacity={0.75} />
          <polygon points="220,136 415,136 450,185 185,185" fill="none" stroke="#c9bfa9" strokeWidth={3} opacity={0.65} />
        </g>

        {/* Low worn cedarwood table in bottom-right with hammered brass oil lamp */}
        <g transform="translate(810, 895)">
          <circle cx={65} cy={-38} r={165 * flameFlicker} fill={`url(#${uid}-im3-lamp-glow)`} />
          {/* Cedarwood table */}
          <rect x={-45} y={10} width={220} height={24} rx={4} fill="#3d2618" />
          <rect x={-25} y={34} width={22} height={140} fill="#2b1a10" />
          <rect x={135} y={34} width={22} height={140} fill="#2b1a10" />
          {/* Hammered brass oil lamp */}
          <path
            d="M 35 10 L 95 10 L 82 -14 L 48 -14 Z M 44 -14 C 30 -32 45 -52 65 -52 C 85 -52 100 -32 86 -14 Z"
            fill="#b8863b"
            stroke="#f4d35e"
            strokeWidth={1.5}
          />
          {/* Teardrop amber flame (#FF9F1C) */}
          <path
            d={`M 65 ${-54 - 24 * flameFlicker} C 75 -66 76 -54 65 -50 C 54 -54 55 -66 65 ${-54 - 24 * flameFlicker} Z`}
            fill="#ff9f1c"
          />
          <ellipse cx={65} cy={-58} rx={3.5} ry={7} fill="#fff8d6" />
        </g>
      </g>
    );
  }

  const curtainSway = Math.sin(now * 1.5) * (12 + wind * 16);
  const breathe = Math.sin(now * 1.6) * 2.5;

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-im3-night`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#040814" />
          <stop offset="60%" stopColor="#0c1836" />
          <stop offset="100%" stopColor="#1b2b4b" />
        </linearGradient>
        <linearGradient id={`${uid}-im3-moonbeam`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a9c5e8" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#a9c5e8" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id={`${uid}-im3-wall`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1f1b1a" />
          <stop offset="65%" stopColor="#2e2623" />
          <stop offset="100%" stopColor="#3f312b" />
        </linearGradient>
      </defs>

      {/* Plane 1: Midnight starfield & crescent moon through window (0.10) */}
      <g transform={layer(0.10)}>
        <rect x={-900} y={-250} width={2900} height={1600} fill={`url(#${uid}-im3-night)`} />
        {Array.from({ length: 75 }).map((_, i) => {
          const sx = -200 + random(`im3-st-x-${i}`) * 1400;
          const sy = -80 + random(`im3-st-y-${i}`) * 650;
          const sr = 0.8 + random(`im3-st-r-${i}`) * 1.8;
          return (
            <circle
              key={`im3-st-${i}`}
              cx={sx}
              cy={sy}
              r={sr}
              fill="#e2e8f0"
              opacity={0.45 + 0.55 * Math.sin(now * 2.5 + i) ** 2}
            />
          );
        })}
        {/* Glowing crescent moon */}
        <circle cx={265} cy={225} r={48} fill="#a9c5e8" opacity={0.22} />
        <path
          d="M 272 195 A 28 28 0 1 0 296 244 A 22 22 0 1 1 272 195 Z"
          fill="#f1f5f9"
        />
      </g>

      {/* Plane 2: Moonlit desert plain & acacia silhouettes (0.22) */}
      <g transform={layer(0.22)}>
        <path
          d="M -500 590 Q 120 565 650 585 L 650 860 L -500 860 Z"
          fill="#101c33"
        />
        {/* Acacia silhouettes */}
        {[140, 395].map((ax, idx) => (
          <g key={`im3-ac-${idx}`} transform={`translate(${ax}, 582)`}>
            <path d="M 0 0 L -4 -26 M 0 -18 L 12 -32" stroke="#080e1c" strokeWidth={3} />
            <ellipse cx={2} cy={-32} rx={28} ry={8} fill="#080e1c" />
          </g>
        ))}
      </g>

      {/* Plane 3: Mudbrick wall with architectural detail, niche, ceiling beams & arched stone window (0.48) */}
      <g transform={layer(0.48)}>
        <path
          d="M -700 -250 L 1800 -250 L 1800 1350 L -700 1350 Z M 85 680 L 535 680 L 535 300 A 225 225 0 0 0 85 300 Z"
          fill={`url(#${uid}-im3-wall)`}
          fillRule="evenodd"
        />
        {/* Wooden ceiling beams */}
        <rect x={-300} y={35} width={1700} height={38} fill="#261912" />
        {[120, 420, 720, 980].map((bx, i) => (
          <rect key={`im3-bm-${i}`} x={bx} y={73} width={44} height={28} rx={3} fill="#342218" />
        ))}

        {/* Exposed mudbrick courses & plaster cracks on right wall */}
        <g opacity={0.45}>
          {[
            { x: 640, y: 210, w: 62, h: 22 },
            { x: 708, y: 210, w: 54, h: 22 },
            { x: 672, y: 236, w: 58, h: 22 },
            { x: 840, y: 690, w: 68, h: 24 },
            { x: 914, y: 690, w: 56, h: 24 },
            { x: 874, y: 718, w: 64, h: 24 },
          ].map((b, idx) => (
            <rect
              key={`im3-brk-${idx}`}
              x={b.x}
              y={b.y}
              width={b.w}
              height={b.h}
              rx={2}
              fill="#3d302a"
              stroke="#1b1512"
              strokeWidth={1.5}
            />
          ))}
          <path
            d="M 615 160 L 642 205 L 628 265 M 820 340 L 855 395 L 838 455 M 650 680 L 675 735"
            fill="none"
            stroke="#16110f"
            strokeWidth={2.4}
            strokeLinecap="round"
          />
        </g>

        {/* Recessed arched mudbrick wall niche (taq) with clay pitcher & parchment */}
        <g transform="translate(755, 470)">
          <path
            d="M -68 115 L -68 -20 A 68 68 0 0 1 68 -20 L 68 115 Z"
            fill="#171210"
            stroke="#4c3d35"
            strokeWidth={6}
          />
          {/* Clay water pitcher */}
          <path
            d="M -28 112 L -34 72 C -36 52 -20 42 -16 28 L -20 14 L 4 14 L 0 28 C 4 42 20 52 18 72 L 12 112 Z"
            fill="#8c543a"
            stroke="#c98563"
            strokeWidth={1.4}
          />
          <path d="M 4 28 C 26 30 28 56 14 66" fill="none" stroke="#8c543a" strokeWidth={4.5} />
          {/* Stacked parchment / books */}
          <rect x={22} y={96} width={34} height={14} rx={2} fill="#5c4033" />
          <rect x={24} y={82} width={30} height={13} rx={2} fill="#785644" />
        </g>

        {/* Stone masonry blocks around arched window */}
        <path
          d="M 85 680 L 85 300 A 225 225 0 0 1 535 300 L 535 680"
          fill="none"
          stroke="#594e47"
          strokeWidth={18}
        />
        <path
          d="M 76 680 L 76 300 A 234 234 0 0 1 544 300 L 544 680"
          fill="none"
          stroke="#362e29"
          strokeWidth={3}
        />
        {/* Cool silvery-blue moonlight shaft pouring diagonally */}
        <polygon
          points="85,290 535,290 880,1040 160,1040"
          fill={`url(#${uid}-im3-moonbeam)`}
        />
        {/* Sheer unbleached linen curtains billowing softly inward */}
        <path
          d={`M 92 220 Q ${160 + curtainSway} 440 ${118 + curtainSway * 0.7} 675 L 85 675 L 85 220 Z`}
          fill="#e2ddd3"
          opacity={0.34}
        />
        <path
          d={`M 528 220 Q ${470 + curtainSway * 0.8} 440 ${505 + curtainSway * 0.5} 675 L 535 675 L 535 220 Z`}
          fill="#e2ddd3"
          opacity={0.32}
        />
        {/* Drifting dust particles in moonlight shaft */}
        {Array.from({ length: 22 }).map((_, i) => {
          const dx = 180 + random(`im3-d-x-${i}`) * 520;
          const dy = 420 + random(`im3-d-y-${i}`) * 460 - ((now * 16 + i * 25) % 90);
          return (
            <circle
              key={`im3-d-${i}`}
              cx={dx}
              cy={dy}
              r={1.6}
              fill="#dbeafe"
              opacity={0.35 + glow * 0.35}
            />
          );
        })}
      </g>

      {/* Plane 4: Chamber floor & peacefully resting faceless Noor-silhouette believer (0.85) */}
      <g transform={layer(0.85)}>
        <rect x={-700} y={820} width={2500} height={580} fill="#191513" />
        {/* Resting believer on right side under indigo-gray wool blanket (#1F2430) */}
        <g transform="translate(525, 875)">
          <ellipse cx={0} cy={38} rx={210} ry={28} fill="#0c0a09" opacity={0.7} />
          {/* Soft pillow */}
          <ellipse cx={-130} cy={6} rx={52} ry={22} fill="#cfc6b4" />
          {/* Noor glow around resting faceless head */}
          <circle cx={-125} cy={-16 + breathe * 0.4} r={44} fill="#a9c5e8" opacity={0.22} />
          {/* Hooded faceless head resting on tucked right hand */}
          <ellipse cx={-125} cy={-14 + breathe * 0.4} rx={28} ry={26} fill="#141821" />
          <path
            d="M -148 -18 C -145 -44 -108 -46 -102 -18 C -106 -4 -140 -2 -148 -18 Z"
            fill="#1f2430"
          />
          {/* Draped dark indigo-gray woven blanket (#1F2430) with knees drawn in */}
          <path
            d={`M -105 ${-8 + breathe} C -40 ${-48 + breathe} 45 ${-46 + breathe} 115 ${-24 + breathe} C 165 ${-8 + breathe} 195 18 190 36 L -120 36 Z`}
            fill="#1f2430"
            stroke="#a9c5e8"
            strokeWidth={1.6}
            strokeOpacity={0.38}
          />
          {/* Textured wool ribbing */}
          {[-65, -20, 25, 70, 115].map((rx, idx) => (
            <path
              key={`im3-rib-${idx}`}
              d={`M ${rx} ${-26 + breathe} Q ${rx + 14} 4 ${rx + 6} 34`}
              fill="none"
              stroke="#343c4f"
              strokeWidth={2.5}
              opacity={0.75}
            />
          ))}
        </g>
      </g>
    </g>
  );
};
ImranMoonlitWindowSet.hasForeground = true;

/**
 * Scene 4: Reflecting on the Creation of the Heavens and the Earth (3:191)
 * Continuous 3-stage cosmic scale journey driven by world.creation (0..1):
 * 0.00-0.35: Macro cedar needle & crystal-clear dewdrop refracting stars & peaks
 * 0.35-0.72: Jagged alpine granite range, snow plumes, pine slopes & turquoise river
 * 0.72-1.00: Cirrus veil, cyan Earth limb, sapphire-gold nebulae & starfields
 */
export const ImranDewdropCosmosSet: SceneSetComponent = ({
  world,
  now,
  uid,
  layer,
  pass,
}) => {
  const creation = clamp01(world.creation ?? 0);
  const macroAlpha = clamp01(1 - (creation - 0.16) * 5.8);
  const mountainAlpha =
    clamp01((creation - 0.28) * 5.2) * clamp01(1 - (creation - 0.66) * 6.0);
  const cosmosAlpha = clamp01((creation - 0.64) * 3.8);

  if (pass === "fg") {
    return (
      <g transform={layer(1.30)}>
        {/* Macro frost & starlight motes */}
        {Array.from({ length: 24 }).map((_, i) => {
          const mx = random(`im4-fg-x-${i}`) * 1140 - 30;
          const my = 150 + random(`im4-fg-y-${i}`) * 950 + Math.sin(now * 2 + i) * 14;
          const mr = 1.4 + random(`im4-fg-r-${i}`) * 2.5;
          return (
            <circle
              key={`im4-fg-${i}`}
              cx={mx}
              cy={my}
              r={mr}
              fill={creation > 0.65 ? "#ffd166" : "#e2e8f0"}
              opacity={0.35 + 0.5 * Math.sin(now * 2.6 + i) ** 2}
            />
          );
        })}
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-im4-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#03071e" />
          <stop offset="55%" stopColor="#0f2547" />
          <stop offset="100%" stopColor="#1e3a5f" />
        </linearGradient>
        <radialGradient id={`${uid}-im4-dew`} cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="45%" stopColor="#90e0ef" stopOpacity="0.55" />
          <stop offset="85%" stopColor="#0f2547" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#e2e8f0" stopOpacity="0.9" />
        </radialGradient>
        <radialGradient id={`${uid}-im4-nebula`} cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#e9c46a" stopOpacity="0.65" />
          <stop offset="45%" stopColor="#1d3557" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#03071e" stopOpacity="0" />
        </radialGradient>
        <filter id={`${uid}-im4-glow`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>

      {/* Plane 1: Deep cosmic sky (0.08) */}
      <g transform={layer(0.08)}>
        <rect x={-900} y={-250} width={2900} height={1600} fill={`url(#${uid}-im4-sky)`} />
        {Array.from({ length: 110 }).map((_, i) => {
          const sx = -450 + random(`im4-st-x-${i}`) * 1980;
          const sy = -150 + random(`im4-st-y-${i}`) * 1250;
          const sr = 0.7 + random(`im4-st-r-${i}`) * 2.0;
          const starColors = ["#ffffff", "#caf0f8", "#ffd166", "#fecdd3"];
          return (
            <circle
              key={`im4-st-${i}`}
              cx={sx}
              cy={sy}
              r={sr}
              fill={starColors[i % starColors.length]}
              opacity={0.4 + 0.6 * Math.sin(now * 2.2 + i) ** 2}
            />
          );
        })}
      </g>

      {/* Plane 2: Part C — Deep Space Nebulae & Cyan Earth Limb (0.20) */}
      <g transform={layer(0.20)} opacity={cosmosAlpha}>
        <g filter={`url(#${uid}-im4-glow)`}>
          <ellipse cx={540} cy={410} rx={420} ry={260} fill={`url(#${uid}-im4-nebula)`} />
          <ellipse cx={360} cy={510} rx={260} ry={170} fill="#1d3557" opacity={0.65} />
          <ellipse cx={720} cy={350} rx={240} ry={150} fill="#e9c46a" opacity={0.35} />
        </g>
        {/* Glowing cyan curvature of Earth's atmosphere at bottom */}
        <path
          d="M -600 1080 Q 540 830 1680 1080 L 1680 1400 L -600 1400 Z"
          fill="#07192f"
          stroke="#48cae4"
          strokeWidth={8}
        />
      </g>

      {/* Plane 3: Part B — Multi-Range Alpine Granite Massifs, Dense Pine Forests & Braided Glacial River (0.48) */}
      <g transform={layer(0.48)} opacity={mountainAlpha}>
        {/* Far misty alpine range */}
        <path
          d="M -600 800 L -360 475 L -175 565 L 40 390 L 230 535 L 450 365 L 675 520 L 895 375 L 1140 535 L 1480 430 L 1480 1200 L -600 1200 Z"
          fill="#1b283b"
          opacity={0.82}
        />
        {/* Mid-ground sculpted craggy granite peaks */}
        <path
          d="M -550 860 L -240 480 L -60 615 L 195 370 L 385 570 L 540 465 L 685 355 L 915 565 L 1190 420 L 1540 860 L 1540 1280 L -550 1280 Z"
          fill="#1f2937"
        />
        {/* Moonlit eastern rock faces & vertical glacial striations */}
        <path
          d="M 195 370 L 385 570 L 270 670 L 145 525 Z M 685 355 L 915 565 L 775 680 L 625 535 Z M -240 480 L -60 615 L -165 690 L -290 580 Z"
          fill="#334155"
          opacity={0.78}
        />
        {[170, 215, 255, 650, 705, 755].map((gx, idx) => (
          <path
            key={`im4-stria-${idx}`}
            d={`M ${gx} ${425 + (idx % 2) * 35} L ${gx - 28} ${660 + (idx % 3) * 35}`}
            stroke="#0f172a"
            strokeWidth={3.2}
            opacity={0.62}
          />
        ))}
        {/* Organic alpine snowfields & couloirs clinging to ridges */}
        <path
          d="M 195 370 C 218 402 248 422 272 456 C 248 448 228 452 214 478 C 204 445 190 432 162 448 C 175 415 182 392 195 370 Z"
          fill="#f8fafc"
          opacity={0.9}
        />
        <path
          d="M 685 355 C 718 392 748 418 782 458 C 752 448 725 455 706 485 C 692 446 672 428 638 446 C 655 412 668 382 685 355 Z"
          fill="#f8fafc"
          opacity={0.9}
        />
        <path
          d="M 450 365 C 475 395 498 415 516 442 C 488 432 468 442 452 465 C 440 435 422 422 398 435 Z"
          fill="#cbd5e1"
          opacity={0.78}
        />
        {/* Wind-blown powder snow banners streaming off summits */}
        <path
          d={`M 195 370 Q ${290 + Math.sin(now * 3) * 14} 360 395 384 M 685 355 Q ${785 + Math.sin(now * 3.4) * 16} 342 885 368`}
          fill="none"
          stroke="#f8fafc"
          strokeWidth={4.5}
          strokeLinecap="round"
          opacity={0.6}
        />
        {/* Lower dark-emerald evergreen forest slopes */}
        <path
          d="M -550 820 C -160 765 180 845 540 885 C 900 845 1220 770 1540 825 L 1540 1280 L -550 1280 Z"
          fill="#0d2b1f"
        />
        {/* Dense layered pine/spruce tree silhouettes carpeting the valley slopes */}
        {Array.from({ length: 48 }).map((_, i) => {
          const tx = -220 + i * 32 + random(`im4-tr-x-${i}`) * 14;
          const distFromCenter = Math.abs(tx - 540);
          const ty = 855 - Math.min(85, distFromCenter * 0.12) + random(`im4-tr-y-${i}`) * 48;
          const th = 36 + random(`im4-tr-h-${i}`) * 44;
          return (
            <path
              key={`im4-tr-${i}`}
              d={`M ${tx} ${ty - th} L ${tx - th * 0.28} ${ty - th * 0.35} L ${tx - th * 0.14} ${ty - th * 0.35} L ${tx - th * 0.36} ${ty} L ${tx + th * 0.36} ${ty} L ${tx + th * 0.14} ${ty - th * 0.35} L ${tx + th * 0.28} ${ty - th * 0.35} Z`}
              fill={i % 3 === 0 ? "#143d2d" : "#0a241a"}
              opacity={0.92}
            />
          );
        })}
        {/* Wide braided turquoise glacial river (#2A9D8F) carving U-shaped valley */}
        <path
          d="M 520 755 C 460 825 605 885 500 960 C 420 1020 585 1095 520 1240 L 585 1240 C 645 1095 495 1025 565 965 C 660 890 520 825 555 755 Z"
          fill="#2a9d8f"
          opacity={0.9}
        />
        <path
          d="M 534 760 C 488 825 602 890 522 962 C 455 1022 575 1098 538 1240"
          fill="none"
          stroke="#64dfdf"
          strokeWidth={6}
          strokeLinecap="round"
          opacity={0.78}
        />
        <path
          d="M 548 765 C 585 830 505 905 565 975 C 615 1035 530 1110 560 1240"
          fill="none"
          stroke="#a8f5f5"
          strokeWidth={3.5}
          strokeLinecap="round"
          opacity={0.55}
        />
        {/* Valley mist ribbons */}
        <ellipse cx={310} cy={835} rx={220} ry={26} fill="#cbd5e1" opacity={0.18} />
        <ellipse cx={790} cy={845} rx={240} ry={28} fill="#cbd5e1" opacity={0.18} />
      </g>

      {/* Plane 4: Part A — Lush Macro Evergreen Cedar Branch, Frost Crystals & Glistening Dewdrop (0.85) */}
      <g transform={layer(0.85)} opacity={macroAlpha}>
        {/* Textured reddish-brown cedar branch with bark scales */}
        <path
          d="M -260 910 C -40 855 180 805 445 735 C 470 728 485 748 460 762 C 200 842 -20 895 -250 955 Z"
          fill="#4a2c1d"
        />
        <path
          d="M -240 918 C -25 862 185 812 448 742"
          fill="none"
          stroke="#8a5a3c"
          strokeWidth={5}
          strokeLinecap="round"
          opacity={0.6}
        />
        {/* Radiating dark-green cedar needle clusters */}
        {Array.from({ length: 26 }).map((_, i) => {
          const baseT = i / 25;
          const nx = 60 + baseT * 395;
          const ny = 842 - baseT * 98;
          const ang = -58 + (i % 5) * 22 + random(`im4-nd-a-${i}`) * 12;
          const len = 85 + random(`im4-nd-l-${i}`) * 75;
          return (
            <path
              key={`im4-nd-${i}`}
              transform={`translate(${nx}, ${ny}) rotate(${ang})`}
              d={`M 0 0 C ${len * 0.35} -10 ${len * 0.72} -8 ${len} 0 C ${len * 0.72} 8 ${len * 0.35} 10 0 0 Z`}
              fill={i % 3 === 0 ? "#1b4332" : i % 3 === 1 ? "#2d6a4f" : "#143628"}
              stroke="#a7f3d0"
              strokeWidth={1.1}
              strokeOpacity={0.35}
            />
          );
        })}
        {/* Hero foreground cedar needle cradling the dewdrop */}
        <path
          d="M 325 768 C 435 708 555 680 685 682 C 585 724 465 758 325 768 Z"
          fill="#2d6a4f"
          stroke="#d1fae5"
          strokeWidth={1.8}
          strokeOpacity={0.65}
        />
        {/* Delicate frost crystals along needle edge */}
        {[405, 445, 485, 625, 655].map((fx, i) => (
          <path
            key={`im4-fr-${i}`}
            d={`M ${fx} ${735 - i * 10} L ${fx - 5} ${720 - i * 10} M ${fx} ${735 - i * 10} L ${fx + 6} ${722 - i * 10}`}
            stroke="#e0f2fe"
            strokeWidth={1.5}
            opacity={0.75}
          />
        ))}
        {/* Hyper-detailed spherical crystal-clear dewdrop with glass meniscus & inverted reflection */}
        <g transform="translate(555, 625)">
          {/* Soft drop shadow on needle */}
          <ellipse cx={4} cy={72} rx={48} ry={10} fill="#06140e" opacity={0.55} />
          <circle
            cx={0}
            cy={0}
            r={76 + Math.sin(now * 3.5) * 1.5}
            fill={`url(#${uid}-im4-dew)`}
            stroke="#e2e8f0"
            strokeWidth={2.2}
          />
          {/* Inverted landscape refraction inside water sphere */}
          <path
            d="M -52 -4 L -32 22 L -12 4 L 8 28 L 30 2 L 52 -4 Z"
            fill="#0f172a"
            opacity={0.48}
          />
          {/* Curved specular window highlight */}
          <path
            d="M -46 -28 C -36 -54 -6 -62 18 -54"
            fill="none"
            stroke="#ffffff"
            strokeWidth={7}
            strokeLinecap="round"
            opacity={0.85}
          />
          <circle cx={-34} cy={-34} r={7} fill="#ffffff" opacity={0.9} />
          {/* Bottom caustic bright focus */}
          <ellipse cx={22} cy={46} rx={24} ry={10} fill="#bae6fd" opacity={0.65} />
        </g>
      </g>
    </g>
  );
};
ImranDewdropCosmosSet.hasForeground = true;

/**
 * Scene 5: "You Did Not Create This Aimlessly; Glory Be to You" (3:191)
 * Velvet-black cosmos with dead-center rotating spiral galaxy overlaid by
 * a translucent champagne-gold Fibonacci light lattice, cross-fading with
 * planetary orbits and leaf/vortex geometry, blooming into serene radiance.
 */
export const ImranCosmicHarmonySet: SceneSetComponent = ({
  world,
  now,
  uid,
  layer,
  pass,
}) => {
  const glow = clamp01(world.glow ?? 0.5);
  const spin = now * 10;

  if (pass === "fg") {
    return (
      <g transform={layer(1.30)}>
        {/* Harmonious rising waves of gold-and-white stardust */}
        {Array.from({ length: 30 }).map((_, i) => {
          const sx = random(`im5-sd-x-${i}`) * 1080;
          const sy =
            ((1280 - ((now * 55 + i * 48) % 1280)) +
              Math.sin(now * 2 + i) * 16) %
            1280;
          const sr = 1.6 + random(`im5-sd-r-${i}`) * 2.8;
          return (
            <circle
              key={`im5-sd-${i}`}
              cx={sx}
              cy={sy}
              r={sr}
              fill={i % 2 === 0 ? "#fff3b0" : "#ffffff"}
              opacity={0.35 + 0.55 * glow}
            />
          );
        })}
      </g>
    );
  }

  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-im5-bg`} cx="50%" cy="46%" r="70%">
          <stop offset="0%" stopColor="#0a1128" />
          <stop offset="65%" stopColor="#050814" />
          <stop offset="100%" stopColor="#020308" />
        </radialGradient>
        <radialGradient id={`${uid}-im5-core`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
          <stop offset="35%" stopColor="#f4d35e" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#0a1128" stopOpacity="0" />
        </radialGradient>
        <filter id={`${uid}-im5-bloom`} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="16" />
        </filter>
      </defs>

      {/* Plane 1: Velvet-black cosmos & crisp starfield (0.08) */}
      <g transform={layer(0.08)}>
        <rect x={-900} y={-250} width={2900} height={1600} fill={`url(#${uid}-im5-bg)`} />
        {Array.from({ length: 95 }).map((_, i) => (
          <circle
            key={`im5-st-${i}`}
            cx={-350 + random(`im5-st-x-${i}`) * 1780}
            cy={-120 + random(`im5-st-y-${i}`) * 1240}
            r={0.8 + random(`im5-st-r-${i}`) * 1.8}
            fill="#fffdf5"
            opacity={0.35 + 0.6 * Math.sin(now * 2.1 + i) ** 2}
          />
        ))}
      </g>

      {/* Plane 2: Dead-center rotating spiral galaxy (0.40) */}
      <g transform={layer(0.40)}>
        <g transform={`translate(540, 620) rotate(${spin})`}>
          <circle cx={0} cy={0} r={240 + glow * 85} fill={`url(#${uid}-im5-core)`} filter={`url(#${uid}-im5-bloom)`} />
          {[0, 90, 180, 270].map((rot) => (
            <path
              key={`im5-arm-${rot}`}
              transform={`rotate(${rot})`}
              d="M 0 0 C 55 -40 135 -10 195 75 C 245 145 235 245 165 305"
              fill="none"
              stroke="#e9c46a"
              strokeWidth={18}
              strokeOpacity={0.22 + glow * 0.25}
              strokeLinecap="round"
            />
          ))}
        </g>
      </g>

      {/* Plane 3: Translucent golden-white Fibonacci & orbital light lattice (0.82) */}
      <g transform={layer(0.82)}>
        <g transform={`translate(540, 620) rotate(${-spin * 0.35})`}>
          {/* Concentric orbital & golden-ratio rings */}
          {[95, 155, 245, 360].map((r, idx) => (
            <circle
              key={`im5-ring-${idx}`}
              cx={0}
              cy={0}
              r={r}
              fill="none"
              stroke="#fff3b0"
              strokeWidth={1.6}
              strokeDasharray={idx % 2 === 0 ? "none" : "8 10"}
              opacity={0.28 + glow * 0.45}
            />
          ))}
          {/* Golden Fibonacci spiral light trace */}
          {[0, 180].map((rot) => (
            <path
              key={`im5-fib-${rot}`}
              transform={`rotate(${rot})`}
              d="M 0 0 C 24 -18 52 -6 66 24 C 84 62 66 118 22 148 C -36 188 -118 164 -165 102 C -222 26 -208 -96 -132 -176 C -42 -272 118 -278 232 -188"
              fill="none"
              stroke="#f4d35e"
              strokeWidth={2.8}
              opacity={0.45 + glow * 0.5}
              strokeLinecap="round"
            />
          ))}
          {/* Sacred symmetrical 8-fold radial geometry lines */}
          {[0, 45, 90, 135].map((ang) => (
            <line
              key={`im5-ax-${ang}`}
              x1={-340}
              y1={0}
              x2={340}
              y2={0}
              transform={`rotate(${ang})`}
              stroke="#fff3b0"
              strokeWidth={1.1}
              opacity={0.18 + glow * 0.32}
            />
          ))}
        </g>
        {/* Serene central bloom */}
        <circle
          cx={540}
          cy={620}
          r={135 + glow * 160}
          fill={`url(#${uid}-im5-core)`}
          opacity={0.35 + glow * 0.55}
        />
      </g>
    </g>
  );
};
ImranCosmicHarmonySet.hasForeground = true;

/**
 * Scene 6: "So Protect Us From the Punishment of the Fire" (3:191)
 * Pale limestone sanctuary ledge overlooking a dark obsidian chasm of molten
 * magma and violent orange embers; a towering pearlescent silver-white and
 * soft-gold veil shields the kneeling believer, extinguishing embers on impact.
 */
export const ImranSanctuaryAbyssSet: SceneSetComponent = ({
  world,
  now,
  uid,
  layer,
  pass,
}) => {
  const fire = clamp01(world.fire ?? 0.5);
  const glow = clamp01(world.glow ?? 0.7);

  if (pass === "fg") {
    return (
      <g transform={layer(1.30)}>
        {/* Smooth untouched foreground sanctuary limestone */}
        <path
          d="M -420 960 L 1520 960 L 1520 1440 L -420 1440 Z"
          fill="#262930"
          opacity={0.55}
        />
        {/* Extinguished harmless white dust motes drifting softly */}
        {Array.from({ length: 24 }).map((_, i) => {
          const dx = 180 + random(`im6-wd-x-${i}`) * 720;
          const dy = 380 + random(`im6-wd-y-${i}`) * 540 - ((now * 28 + i * 24) % 120);
          return (
            <circle
              key={`im6-wd-${i}`}
              cx={dx}
              cy={dy}
              r={1.8 + random(`im6-wd-r-${i}`) * 2}
              fill="#f8f9fa"
              opacity={0.25 + glow * 0.5}
            />
          );
        })}
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-im6-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#090d1a" />
          <stop offset="65%" stopColor="#161f33" />
          <stop offset="100%" stopColor="#2a1614" />
        </linearGradient>
        <linearGradient id={`${uid}-im6-abyss`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#140705" stopOpacity="0" />
          <stop offset="35%" stopColor="#801404" stopOpacity={0.75 * fire + 0.15} />
          <stop offset="100%" stopColor="#ff5400" stopOpacity={0.9 * fire + 0.15} />
        </linearGradient>
        <radialGradient id={`${uid}-im6-veil`} cx="50%" cy="55%" r="55%">
          <stop offset="0%" stopColor="#fffdf5" stopOpacity="0.72" />
          <stop offset="58%" stopColor="#f8f9fa" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-im6-ledge`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e5e5e5" />
          <stop offset="35%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
      </defs>

      {/* Plane 1: Calm starlit night sky above sanctuary (0.08) */}
      <g transform={layer(0.08)}>
        <rect x={-900} y={-250} width={2900} height={1600} fill={`url(#${uid}-im6-sky)`} />
        {Array.from({ length: 60 }).map((_, i) => (
          <circle
            key={`im6-st-${i}`}
            cx={-350 + random(`im6-st-x-${i}`) * 1780}
            cy={-120 + random(`im6-st-y-${i}`) * 720}
            r={0.8 + random(`im6-st-r-${i}`) * 1.6}
            fill="#f8fafc"
            opacity={0.4 + 0.55 * Math.sin(now * 2 + i) ** 2}
          />
        ))}
      </g>

      {/* Plane 2: Obsidian chasm & molten magma veins clearly visible below ledge (0.22) */}
      <g transform={layer(0.22)} opacity={0.35 + fire * 0.65}>
        <rect x={-700} y={760} width={2500} height={600} fill={`url(#${uid}-im6-abyss)`} />
        {/* Jagged volcanic cliff walls */}
        <path
          d="M -600 845 L -220 795 L 60 855 L 340 805 L 680 865 L 980 800 L 1480 845 L 1480 1320 L -600 1320 Z"
          fill="#120b0a"
        />
        {/* Searing veins of molten magma (#D00000, #FF5400) */}
        <path
          d="M 40 845 L 95 940 L 65 1030 M 220 825 L 265 925 L 240 1030 M 820 835 L 785 935 L 835 1035 M 960 815 L 925 910 L 950 1015"
          fill="none"
          stroke="#ff5400"
          strokeWidth={5.5}
          opacity={0.55 + fire * 0.45}
        />
      </g>

      {/* Plane 3: Rising violent orange embers extinguished at the veil (0.48) */}
      <g transform={layer(0.48)}>
        {Array.from({ length: 28 }).map((_, i) => {
          const ex = 80 + random(`im6-em-x-${i}`) * 920;
          const cycle = ((now * (1.2 + random(`im6-em-s-${i}`)) + i * 0.23) % 1);
          const ey = 1040 - cycle * 380;
          const isExtinguished = ey < 790 && Math.abs(ex - 540) < 250;
          return (
            <circle
              key={`im6-em-${i}`}
              cx={ex + Math.sin(now * 6 + i) * 10}
              cy={ey}
              r={isExtinguished ? 2.2 : 3.6}
              fill={isExtinguished ? "#f8f9fa" : "#ffba08"}
              opacity={(1 - cycle) * (0.4 + fire * 0.6)}
            />
          );
        })}
      </g>

      {/* Plane 4: Serene pale limestone ledge & pearlescent protective veil (0.85) */}
      <g transform={layer(0.85)}>
        {/* High pale limestone sanctuary ledge (#E5E5E5) */}
        <path
          d="M 210 815 C 330 778 750 778 870 815 L 930 1060 L 150 1060 Z"
          fill={`url(#${uid}-im6-ledge)`}
        />
        <ellipse cx={540} cy={806} rx={72} ry={14} fill="#334155" opacity={0.35} />

        {/* Towering translucent pearlescent protective veil (#F8F9FA, #FFF8E7) */}
        <g opacity={0.35 + glow * 0.65}>
          <ellipse cx={540} cy={645} rx={220} ry={240} fill={`url(#${uid}-im6-veil)`} />
          <path
            d="M 330 820 C 310 570 410 415 540 405 C 670 415 770 570 750 820"
            fill="none"
            stroke="#fff8e7"
            strokeWidth={3.5}
            opacity={0.75}
          />
          <path
            d="M 365 820 C 350 605 430 455 540 448 C 650 455 730 605 715 820"
            fill="none"
            stroke="#f8f9fa"
            strokeWidth={2}
            opacity={0.55}
          />
        </g>
      </g>
    </g>
  );
};
ImranSanctuaryAbyssSet.hasForeground = true;
