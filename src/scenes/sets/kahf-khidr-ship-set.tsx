import { random } from "remotion";
import type { SceneSetComponent, SceneSetProps } from "./types";

const PainterlyCloud = ({
  x,
  y,
  scale = 1,
  fill,
  rimFill,
  opacity = 0.35,
}: {
  x: number;
  y: number;
  scale?: number;
  fill: string;
  rimFill?: string;
  opacity?: number;
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
    <ellipse cx={0} cy={12} rx={110} ry={24} fill={fill} opacity={0.45} />
    <ellipse cx={-48} cy={2} rx={64} ry={26} fill={fill} opacity={0.85} />
    <ellipse cx={14} cy={-8} rx={78} ry={32} fill={fill} />
    <ellipse cx={64} cy={4} rx={52} ry={22} fill={fill} opacity={0.9} />
    {rimFill && (
      <ellipse cx={12} cy={-16} rx={58} ry={14} fill={rimFill} opacity={0.4} />
    )}
  </g>
);

const DoveSilhouette = ({
  x,
  y,
  scale = 1,
  flap = 0,
  fill = "#FFFFFF",
  opacity = 0.92,
}: {
  x: number;
  y: number;
  scale?: number;
  flap: number;
  fill?: string;
  opacity?: number;
}) => {
  const wingY = Math.sin(flap) * 14;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      <path
        d={`M-18 ${-4 + wingY} Q-6 ${-18 + wingY * 0.5} 0 -2 Q10 -6 22 0 Q10 5 0 4 Q-8 8 -20 6 Q-12 2 -18 ${-4 + wingY} Z`}
        fill={fill}
      />
      <path
        d={`M-4 -2 Q-12 ${-22 - wingY} -26 ${-10 - wingY * 0.7} Q-14 -4 -4 -2 Z`}
        fill={fill}
        opacity={0.86}
      />
    </g>
  );
};

/* Shared mudbrick courtyard architecture for Scenes 4, 5, and 6 continuity */
const CourtyardArchitecture = ({
  wallLight,
  wallMid,
  wallDark,
  archShadow,
  pergolaWood,
  foliageColor,
  foliageOpacity = 0.85,
  dappledOpacity = 0.18,
  now,
}: {
  wallLight: string;
  wallMid: string;
  wallDark: string;
  archShadow: string;
  pergolaWood: string;
  foliageColor: string;
  foliageOpacity?: number;
  dappledOpacity?: number;
  now: number;
}) => (
  <g>
    {/* Distant mudbrick village skyline */}
    <path
      d="M-500 645 L-500 500 L-260 500 L-260 455 L-40 455 L-40 520 L180 520 L180 470 L420 470 L420 515 L690 515 L690 465 L940 465 L940 510 L1220 510 L1220 475 L1550 475 L1550 645 Z"
      fill={wallDark}
      opacity={0.55}
    />
    {/* Rich date palms behind courtyard wall */}
    {[165, 915].map((px, idx) => (
      <g key={idx} transform={`translate(${px}, 510)`}>
        <path
          d={`M0 0 Q${12 + Math.sin(now * 1.1 + idx) * 6} -95 16 -180`}
          fill="none"
          stroke={pergolaWood}
          strokeWidth="14"
          strokeLinecap="round"
        />
        {[-55, -25, 10, 45, 125, 155, 190].map((ang, f) => (
          <path
            key={f}
            d="M16 -180 Q58 -212 96 -170 Q62 -175 16 -180 Z"
            transform={`rotate(${ang + Math.sin(now * 1.3 + f) * 3}, 16, -180)`}
            fill={foliageColor}
            opacity={foliageOpacity}
          />
        ))}
      </g>
    ))}

    {/* Back mudbrick courtyard wall with recessed arches */}
    <rect x={-400} y={465} width={1900} height={210} fill={wallMid} />
    <rect x={-400} y={465} width={1900} height={14} fill={wallLight} opacity={0.7} />
    {/* Three recessed mudbrick niches/archways */}
    {[220, 540, 860].map((ax, i) => (
      <g key={i} transform={`translate(${ax}, 515)`}>
        <path
          d="M-68 160 L-68 42 Q-68 -18 0 -18 Q68 -18 68 42 L68 160 Z"
          fill={archShadow}
          opacity={0.62}
        />
        <path
          d="M-56 160 L-56 46 Q-56 -6 0 -6 Q56 -6 56 46 L56 160 Z"
          fill={wallDark}
          opacity={0.48}
        />
      </g>
    ))}

    {/* Courtyard floor with perspective courses */}
    <rect x={-400} y={670} width={1900} height={540} fill={wallMid} />
    <rect x={-400} y={670} width={1900} height={18} fill={wallDark} opacity={0.28} />
    {/* Hairline sun-cracks & trowel marks */}
    <path d="M180 710 L215 745 L205 785" fill="none" stroke={wallDark} strokeWidth="2.2" opacity={0.48} />
    <path d="M840 695 L815 735 L830 770" fill="none" stroke={wallDark} strokeWidth="2.2" opacity={0.48} />
    <path d="M475 725 L505 748 L492 775" fill="none" stroke={wallDark} strokeWidth="1.8" opacity={0.35} />

    {/* Wooden pergola rafters overhead */}
    <rect x={-120} y={240} width={1320} height={24} fill={pergolaWood} />
    {[90, 270, 450, 630, 810, 990].map((bx, i) => (
      <rect key={i} x={bx} y={208} width={22} height={60} fill={pergolaWood} opacity={0.92} />
    ))}

    {/* Dappled leaf shadows across courtyard floor */}
    {dappledOpacity > 0 &&
      Array.from({ length: 12 }).map((_, i) => (
        <ellipse
          key={i}
          cx={180 + (i % 6) * 145 + Math.sin(now * 0.9 + i) * 8}
          cy={760 + Math.floor(i / 6) * 95}
          rx={44}
          ry={14}
          fill={archShadow}
          opacity={dappledOpacity}
        />
      ))}
  </g>
);

/* ============================================================================
   SCENE 1: THE HUMBLE SHIP OF THE POOR (00:00.0 - 00:09.0)
   ============================================================================ */
export const KahfShipPoorSet: SceneSetComponent = ({
  now,
  uid,
  layer,
  pass = "bg",
}: SceneSetProps) => {
  const rock = Math.sin(now * 1.15) * 1.6;
  const bob = Math.sin(now * 1.15 + 0.4) * 8;
  const netHeave = Math.sin(now * 2.1) * 8;
  const sailSwell = Math.sin(now * 1.35) * 14;
  const drift = (now * 16) % 2400;

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.26)}>
          {/* Hand-carved salt-bleached cedarwood gunwale clearly visible above torn paper edge */}
          <g transform={`translate(0, ${bob * 0.6}) rotate(${rock * 0.35}, 540, 1100)`}>
            <defs>
              <linearGradient id={`gunwale-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8C715E" />
                <stop offset="32%" stopColor="#6B5344" />
                <stop offset="78%" stopColor="#4A382D" />
                <stop offset="100%" stopColor="#261B14" />
              </linearGradient>
            </defs>
            <path
              d="M-360 945 Q260 912 1440 960 L1440 1280 L-360 1280 Z"
              fill={`url(#gunwale-${uid})`}
            />
            <path
              d="M-360 945 Q260 912 1440 960"
              fill="none"
              stroke="#D6BEA8"
              strokeWidth="4.5"
              opacity={0.55}
            />
            <path
              d="M-360 998 Q260 968 1440 1015"
              fill="none"
              stroke="#140E0A"
              strokeWidth="5"
              opacity={0.85}
            />
            <path
              d="M-360 1052 Q260 1026 1440 1070"
              fill="none"
              stroke="#140E0A"
              strokeWidth="4"
              opacity={0.78}
            />
            {/* Salt-bleached wood grain */}
            {Array.from({ length: 16 }).map((_, i) => {
              const gx = -240 + i * 105;
              const gy = 964 + (i % 3) * 24;
              return (
                <path
                  key={i}
                  d={`M${gx} ${gy} Q${gx + 40} ${gy - 5} ${gx + 84} ${gy + 3}`}
                  fill="none"
                  stroke="#9C8470"
                  strokeWidth="1.8"
                  opacity={0.42}
                />
              );
            })}
            {/* Corroded iron nails */}
            {[95, 310, 535, 765, 975].map((nx, idx) => (
              <g key={idx} transform={`translate(${nx}, ${972 + (idx % 2) * 38})`}>
                <circle cx={0} cy={0} r={5.5} fill="#2A1D17" />
                <circle cx={-1.5} cy={-1.5} r={2.2} fill="#8F5538" opacity={0.8} />
                <path d="M0 5 L0 16" stroke="#5C311E" strokeWidth="2.5" opacity={0.5} />
              </g>
            ))}
            {/* Coiled frayed hemp rope on wet deck */}
            <g transform="translate(175, 932)">
              {[0, 1, 2, 3].map((r) => (
                <ellipse
                  key={r}
                  cx={r * 4}
                  cy={r * 3}
                  rx={56 - r * 8}
                  ry={15 - r * 2}
                  fill="none"
                  stroke={r % 2 === 0 ? "#C2A882" : "#8A7152"}
                  strokeWidth="6.5"
                />
              ))}
            </g>
          </g>

          {/* Slow-motion scattering sea-spray droplets */}
          {Array.from({ length: 28 }).map((_, i) => {
            const s1 = random(`spray-x-${i}`);
            const s2 = random(`spray-y-${i}`);
            const phase = (now * 0.55 + s2) % 1;
            const px = -120 + s1 * 1320 + phase * 85;
            const py = 920 - Math.sin(phase * Math.PI) * (240 + s2 * 260);
            const r = 2.2 + (i % 4) * 1.4;
            return (
              <g key={i} opacity={Math.sin(phase * Math.PI) * 0.85}>
                <circle cx={px} cy={py} r={r} fill="#E0F2FE" />
                <circle cx={px - r * 0.3} cy={py - r * 0.3} r={r * 0.45} fill="#FFFFFF" />
              </g>
            );
          })}
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`sky-s1-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="48%" stopColor="#BAE6FD" />
          <stop offset="82%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#FCD34D" />
        </linearGradient>
        <radialGradient id={`sun-s1-${uid}`} cx="78%" cy="32%" r="48%">
          <stop offset="0%" stopColor="#FFFBEB" stopOpacity="0.95" />
          <stop offset="35%" stopColor="#FDE68A" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`sea-s1-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#088395" />
          <stop offset="45%" stopColor="#0A4D68" />
          <stop offset="100%" stopColor="#052C3D" />
        </linearGradient>
        <linearGradient id={`sail-s1-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5EFE6" />
          <stop offset="60%" stopColor="#EAE0D5" />
          <stop offset="100%" stopColor="#C4B5A3" />
        </linearGradient>
        <linearGradient id={`hull-s1-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7D6250" />
          <stop offset="50%" stopColor="#5C4436" />
          <stop offset="100%" stopColor="#33231B" />
        </linearGradient>
      </defs>

      {/* Plane 1: Sky (0.10) */}
      <g transform={layer(0.1)}>
        <rect x={-900} y={-400} width={2900} height={1500} fill={`url(#sky-s1-${uid})`} />
        <rect x={-900} y={-400} width={2900} height={1500} fill={`url(#sun-s1-${uid})`} />
        {[0, 1, 2, 3].map((i) => {
          const cx = ((i * 580 + drift * 0.35) % 2400) - 550;
          const cy = 175 + (i % 2) * 85;
          return (
            <PainterlyCloud
              key={i}
              x={cx}
              y={cy}
              scale={1.15 + (i % 2) * 0.35}
              fill="#FEF3C7"
              rimFill="#FFFFFF"
              opacity={0.55}
            />
          );
        })}
      </g>

      {/* Plane 2: Distant jagged coastal limestone cliffs in sea-mist (0.22) */}
      <g transform={layer(0.22)}>
        <path
          d="M-700 660 L-460 540 L-320 580 L-120 490 L80 565 L260 510 L460 595 L720 530 L940 585 L1180 505 L1420 560 L1750 660 Z"
          fill="#94A3B8"
          opacity={0.42}
        />
        <path
          d="M-650 660 L-380 570 L-180 610 L10 540 L210 605 L440 560 L690 615 L960 555 L1250 600 L1650 660 Z"
          fill="#CBD5E1"
          opacity={0.34}
        />
        <rect x={-900} y={605} width={2900} height={90} fill="#E0F2FE" opacity={0.28} />
      </g>

      {/* Plane 3: Vast sparkling teal-and-sapphire sea (0.45) */}
      <g transform={layer(0.45)}>
        <rect x={-900} y={655} width={2900} height={750} fill={`url(#sea-s1-${uid})`} />
        {Array.from({ length: 24 }).map((_, i) => {
          const wx = -500 + ((i * 190 + now * (22 + (i % 4) * 7)) % 2400);
          const wy = 685 + (i % 6) * 44;
          const len = 70 + (i % 3) * 45;
          return (
            <path
              key={i}
              d={`M${wx} ${wy} Q${wx + len * 0.5} ${wy - 8} ${wx + len} ${wy}`}
              fill="none"
              stroke={i % 2 === 0 ? "#FDE68A" : "#7DD3FC"}
              strokeWidth={2.2}
              opacity={0.38 + (i % 3) * 0.14}
            />
          );
        })}
      </g>

      {/* Plane 4: Humble fishing vessel hull, lowered patched lateen sail & dripping net (0.85) */}
      <g
        transform={`${layer(0.85)} translate(0, ${bob}) rotate(${rock}, 540, 860)`}
      >
        {/* Wooden mast & yard positioned cleanly below top narrator bubble */}
        <path d="M510 845 L530 235" stroke="#4A3528" strokeWidth="14" strokeLinecap="round" />
        <path d="M235 425 L835 225" stroke="#5C4436" strokeWidth="10" strokeLinecap="round" />

        {/* Single patched cream lateen sail */}
        <path
          d={`M250 425 L818 236 Q${695 + sailSwell} 495 565 705 Q385 595 250 425 Z`}
          fill={`url(#sail-s1-${uid})`}
          stroke="#A89886"
          strokeWidth="2.5"
        />
        <path
          d="M470 405 L545 385 L558 455 L482 470 Z"
          fill="#DFD3C3"
          stroke="#8C7B68"
          strokeWidth="2"
          strokeDasharray="6 4"
        />
        <path
          d="M610 325 L670 305 L680 365 L620 380 Z"
          fill="#D6C7B5"
          stroke="#8C7B68"
          strokeWidth="2"
          strokeDasharray="5 4"
        />

        {/* Modest ancient cedar boat deck & curved hull */}
        <path
          d="M-60 755 Q540 798 1160 745 L1085 935 Q540 975 -10 930 Z"
          fill={`url(#hull-s1-${uid})`}
        />
        <path d="M-35 805 Q540 845 1130 795" fill="none" stroke="#1E140E" strokeWidth="3.5" />
        <path d="M-20 855 Q540 895 1105 845" fill="none" stroke="#1E140E" strokeWidth="3.5" />

        {/* Heavy dripping hemp fishing net hauled over the side */}
        <g transform={`translate(0, ${netHeave})`}>
          <path
            d="M270 795 Q480 778 795 802 L845 940 Q535 985 240 945 Z"
            fill="#3D3126"
            opacity={0.78}
          />
          {Array.from({ length: 10 }).map((_, i) => (
            <path
              key={i}
              d={`M${290 + i * 52} 792 Q${310 + i * 50} 875 ${265 + i * 56} 948`}
              fill="none"
              stroke="#9E8464"
              strokeWidth="2.2"
              opacity={0.75}
            />
          ))}
          {Array.from({ length: 5 }).map((_, i) => (
            <path
              key={i}
              d={`M265 ${820 + i * 26} Q530 ${845 + i * 26} 820 ${820 + i * 26}`}
              fill="none"
              stroke="#B59B79"
              strokeWidth="2"
              opacity={0.7}
            />
          ))}
        </g>
      </g>
    </g>
  );
};
KahfShipPoorSet.hasForeground = true;

/* ============================================================================
   SCENE 2: THE DELIBERATE DEFECT (00:09.0 - 00:12.5)
   ============================================================================ */
export const KahfShipDefectSet: SceneSetComponent = ({
  now,
  uid,
  layer,
  pass = "bg",
}: SceneSetProps) => {
  const localT = Math.max(0, Math.min(1, (now - 9) / 3.5));
  const crackOpen = Math.min(1, localT / 0.55);
  const plankLift = Math.sin(crackOpen * Math.PI * 0.5) * 44;
  const plankAngle = -crackOpen * 11;
  const waterPool = Math.max(0, (localT - 0.35) / 0.65);

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.3)}>
          <path
            d="M-360 -280 L110 -280 C65 240 45 780 95 1350 L-360 1350 Z"
            fill="#0F0A07"
            opacity={0.94}
          />
          <path
            d="M970 -280 L1440 -280 L1440 1350 L985 1350 C1035 780 1015 240 970 -280 Z"
            fill="#0F0A07"
            opacity={0.94}
          />
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`bilge-bg-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#120C08" />
          <stop offset="55%" stopColor="#1C140D" />
          <stop offset="100%" stopColor="#0A0705" />
        </linearGradient>
        <linearGradient id={`shaft-s2-${uid}`} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.72" />
          <stop offset="45%" stopColor="#FDE68A" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`plank-s2-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6B503E" />
          <stop offset="55%" stopColor="#4A3528" />
          <stop offset="100%" stopColor="#261A13" />
        </linearGradient>
      </defs>

      {/* Plane 1: Deep cool umber bilge shadow (0.12) */}
      <g transform={layer(0.12)}>
        <rect x={-900} y={-400} width={2900} height={1900} fill={`url(#bilge-bg-${uid})`} />
      </g>

      {/* Plane 2: Curved tar-coated bilge ribs (0.35) */}
      <g transform={layer(0.35)}>
        {[180, 360, 540, 720, 900].map((rx, idx) => (
          <path
            key={idx}
            d={`M${rx - 28} -150 Q${rx + (idx - 2) * 18} 480 ${rx - 12} 1180 L${rx + 28} 1180 Q${rx + 40 + (idx - 2) * 18} 480 ${rx + 18} -150 Z`}
            fill="#140E09"
            stroke="#2B1F16"
            strokeWidth="2"
          />
        ))}
      </g>

      {/* Plane 3: Heavy cedar hull planks near waterline + prying deliberate crack (0.85) */}
      <g transform={layer(0.85)}>
        <rect x={40} y={695} width={1000} height={105} rx={4} fill={`url(#plank-s2-${uid})`} stroke="#140D08" strokeWidth="4" />
        <rect x={40} y={805} width={1000} height={115} rx={4} fill={`url(#plank-s2-${uid})`} stroke="#140D08" strokeWidth="4" />

        {/* The pried-up cedar plank */}
        <g transform={`translate(0, ${-plankLift}) rotate(${plankAngle}, 760, 650)`}>
          <rect x={60} y={585} width={960} height={108} rx={4} fill={`url(#plank-s2-${uid})`} stroke="#8C6D56" strokeWidth="2.5" />
          <path d="M110 618 Q420 605 880 625" fill="none" stroke="#856853" strokeWidth="2" opacity={0.45} />
          <path d="M140 656 Q520 644 920 662" fill="none" stroke="#2D1F17" strokeWidth="2.5" opacity={0.65} />
        </g>

        {/* Newly opened wedge crack glowing with daylight */}
        <path
          d={`M220 692 L690 ${692 - plankLift * 0.85} L760 692 Z`}
          fill="#FEF3C7"
          opacity={0.78 * crackOpen}
        />

        {/* Jagged pale-brown wood splinters flying outward */}
        {Array.from({ length: 12 }).map((_, i) => {
          const sx = 320 + i * 34;
          const sy = 675 - crackOpen * (30 + (i % 4) * 28);
          const rot = (i % 2 === 0 ? 1 : -1) * (25 + i * 11) * crackOpen;
          return (
            <polygon
              key={i}
              points="0,-10 5,8 -4,6"
              transform={`translate(${sx}, ${sy}) rotate(${rot}) scale(${0.9 + (i % 3) * 0.4})`}
              fill="#D6B48C"
              opacity={0.85 * crackOpen}
            />
          );
        })}

        {/* Curved silver seawater ribbons trickling & pooling in the bilge */}
        {crackOpen > 0.2 && (
          <g opacity={0.88}>
            {[310, 395, 480, 560].map((wx, idx) => (
              <path
                key={idx}
                d={`M${wx} ${690 - plankLift * 0.35} C${wx - 12} 755 ${wx + 14 + Math.sin(now * 6 + idx) * 6} 825 ${wx + 4} ${895 + waterPool * 24}`}
                fill="none"
                stroke="#BAE6FD"
                strokeWidth={3.5 - idx * 0.4}
                strokeLinecap="round"
                opacity={0.78}
              />
            ))}
            <ellipse
              cx={460}
              cy={925}
              rx={160 + waterPool * 240}
              ry={26 + waterPool * 22}
              fill="#0E4A66"
              opacity={0.82}
            />
            <ellipse
              cx={450}
              cy={922}
              rx={110 + waterPool * 180}
              ry={12 + waterPool * 10}
              fill="#7DD3FC"
              opacity={0.38}
            />
          </g>
        )}
      </g>

      {/* Plane 4: Soft volumetric daylight shaft & floating sawdust (1.05) */}
      <g transform={layer(1.05)} pointerEvents="none">
        <path
          d={`M250 692 L710 ${668 - plankLift * 0.6} L960 1060 L140 1060 Z`}
          fill={`url(#shaft-s2-${uid})`}
          opacity={0.85 * crackOpen}
        />
        {Array.from({ length: 18 }).map((_, i) => {
          const mx = 260 + random(`dust2-x-${i}`) * 520;
          const my = 620 + ((random(`dust2-y-${i}`) * 360 + now * 28) % 380);
          return (
            <circle
              key={i}
              cx={mx}
              cy={my}
              r={1.8 + (i % 3)}
              fill="#FEF3C7"
              opacity={0.65 * crackOpen}
            />
          );
        })}
      </g>
    </g>
  );
};
KahfShipDefectSet.hasForeground = true;

/* ============================================================================
   SCENE 3: THE TYRANT KING'S FLEET (00:12.5 - 00:23.5)
   ============================================================================ */
export const KahfTyrantFleetSet: SceneSetComponent = ({
  now,
  uid,
  layer,
  pass = "bg",
}: SceneSetProps) => {
  const localT = Math.max(0, Math.min(1, (now - 12.5) / 11.0));
  const fleetAdvance = localT * 145;
  const oarPhase = now * 2.8;
  const bannerSnap = Math.sin(now * 5.2) * 18;

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.28)}>
          {/* Dark churning slate-gray sea swells clearly visible above torn paper edge */}
          <path
            d={`M-400 945 Q-120 ${905 + Math.sin(now * 2.2) * 14} 180 940 T760 ${925 + Math.cos(now * 2.0) * 14} T1440 945 L1440 1280 L-400 1280 Z`}
            fill="#0F172A"
          />
          <path
            d={`M-400 950 Q-120 ${910 + Math.sin(now * 2.2) * 14} 180 945 T760 ${930 + Math.cos(now * 2.0) * 14} T1440 950`}
            fill="none"
            stroke="#CBD5E1"
            strokeWidth="5"
            opacity={0.62}
          />
          <path
            d={`M-400 1005 Q140 ${970 + Math.cos(now * 2.5) * 12} 520 1002 T1440 995 L1440 1280 L-400 1280 Z`}
            fill="#1E293B"
            opacity={0.94}
          />
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`sky-s3-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#070B14" />
          <stop offset="55%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#1E293B" />
        </linearGradient>
        <linearGradient id={`bronze-s3-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="50%" stopColor="#B45309" />
          <stop offset="100%" stopColor="#78350F" />
        </linearGradient>
        <linearGradient id={`crimson-s3-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#991B1B" />
          <stop offset="100%" stopColor="#450A0A" />
        </linearGradient>
      </defs>

      {/* Plane 1: Heavy bruised charcoal storm clouds (0.10) */}
      <g transform={layer(0.1)}>
        <rect x={-900} y={-400} width={2900} height={1500} fill={`url(#sky-s3-${uid})`} />
        {[0, 1, 2, 3].map((i) => (
          <PainterlyCloud
            key={i}
            x={-200 + i * 480 + Math.sin(now * 0.3 + i) * 28}
            y={180 + (i % 2) * 80}
            scale={1.5}
            fill="#1E293B"
            rimFill="#475569"
            opacity={0.75}
          />
        ))}
      </g>

      {/* Plane 2: Distant seized merchant ships & mist (0.26) */}
      <g transform={layer(0.26)}>
        {[120, 890].map((sx, idx) => (
          <g key={idx} transform={`translate(${sx}, 660) scale(0.42)`} opacity={0.45}>
            <path d="M-120 0 L120 0 L90 48 L-90 48 Z" fill="#0F172A" />
            <path d="M0 0 L0 -125 L65 -45 Z" fill="#334155" />
          </g>
        ))}
        <rect x={-900} y={625} width={2900} height={110} fill="#475569" opacity={0.22} />
      </g>

      {/* Plane 3: Secondary royal warships in echelon (0.48) */}
      <g transform={`${layer(0.48)} translate(${fleetAdvance * 0.35}, 0)`}>
        {[
          { x: 160, y: 695, s: 0.56 },
          { x: 860, y: 710, s: 0.62 },
        ].map((ship, idx) => (
          <g key={idx} transform={`translate(${ship.x}, ${ship.y}) scale(${ship.s})`}>
            <path d="M-180 0 L210 0 L165 68 L-145 68 Z" fill="#0B1120" />
            <path d="M210 18 L265 36 L190 52 Z" fill={`url(#bronze-s3-${uid})`} />
            <path d="M10 0 L10 -190" stroke="#1E293B" strokeWidth="10" />
            <path
              d={`M15 -180 Q95 ${-160 + bannerSnap * 0.6} 165 -145 L130 -120 Q75 -135 15 -130 Z`}
              fill={`url(#crimson-s3-${uid})`}
            />
          </g>
        ))}
      </g>

      {/* Plane 4: Colossal black-timbered flagship + organic 32-soldier legion + bypassed fishing boat (0.85) */}
      <g transform={layer(0.85)}>
        <rect x={-900} y={715} width={2900} height={650} fill="#1E293B" opacity={0.88} />

        {/* Humble slightly listing fishing boat safely bypassed on the left */}
        <g
          transform={`translate(145, 835) scale(0.45) rotate(${-5 + Math.sin(now * 1.4) * 2})`}
          opacity={0.94}
        >
          <path d="M-140 0 Q0 22 150 0 L125 65 Q0 82 -115 65 Z" fill="#5C4436" stroke="#261A13" strokeWidth="4" />
          <path d="M-10 0 L0 -165" stroke="#4A3528" strokeWidth="8" />
          <path d="M-85 -115 L85 -155 Q40 -60 15 -25 Z" fill="#EAE0D5" opacity={0.9} />
        </g>

        {/* Colossal lead royal warship */}
        <g transform={`translate(${540 + fleetAdvance * 0.45}, 810)`}>
          {/* Sculpted 4-pass hull with curved prow & stern */}
          <path
            d="M-385 -78 L-330 -55 L300 -65 L355 -95 L325 18 L255 112 L-305 112 L-360 15 Z"
            fill="#0B1120"
            stroke="#475569"
            strokeWidth="3"
          />
          {/* Plank seams & bronze hull ribbing */}
          <path d="M-355 -22 L318 -30" fill="none" stroke="#1E293B" strokeWidth="3.5" />
          <path d="M-340 24 L292 18" fill="none" stroke="#1E293B" strokeWidth="3.5" />
          <path d="M-322 68 L270 64" fill="none" stroke="#1E293B" strokeWidth="3" />
          <path d="M-330 -55 L300 -65" fill="none" stroke="#94A3B8" strokeWidth="3.5" opacity={0.55} />
          {/* Bronze shield wall mounted along the gunwale */}
          {Array.from({ length: 13 }).map((_, i) => (
            <g key={i} transform={`translate(${-285 + i * 46}, -48)`}>
              <circle cx={0} cy={0} r={14} fill="#78350F" stroke="#F59E0B" strokeWidth="2.2" />
              <circle cx={0} cy={0} r={4.5} fill="#FBBF24" />
            </g>
          ))}
          {/* Gilded bronze ram & foaming bow wave */}
          <path d="M305 22 L430 62 L265 95 Z" fill={`url(#bronze-s3-${uid})`} stroke="#FEF3C7" strokeWidth="1.5" />
          <path
            d={`M370 72 Q420 ${58 + Math.sin(now * 4) * 6} 465 78 Q425 95 355 92 Z`}
            fill="#CBD5E1"
            opacity={0.65}
          />
          {/* Synchronized dripping oars */}
          {Array.from({ length: 11 }).map((_, i) => {
            const ox = -250 + i * 50;
            const swing = Math.sin(oarPhase) * 14;
            return (
              <line
                key={i}
                x1={ox}
                y1={40}
                x2={ox - 28 + swing}
                y2={135}
                stroke="#64748B"
                strokeWidth="5"
                strokeLinecap="round"
              />
            );
          })}
          {/* Mast & tattered blood-crimson banner */}
          <path d="M-20 -60 L-20 -345" stroke="#111827" strokeWidth="14" />
          <path d="M-95 -285 L55 -285" stroke="#334155" strokeWidth="6" />
          <path
            d={`M-12 -330 Q115 ${-305 + bannerSnap} 225 -290 L180 -255 L210 -230 Q95 -240 -12 -245 Z`}
            fill={`url(#crimson-s3-${uid})`}
          />
          {/* Detailed articulated multi-depth legion of 30+ armed soldiers */}
          {Array.from({ length: 30 }).map((_, i) => {
            const row = i < 16 ? 0 : 1;
            const col = row === 0 ? i : i - 16;
            const jitterX = (random(`sol-x-${i}`) - 0.5) * 10;
            const jitterY = (random(`sol-y-${i}`) - 0.5) * 8;
            const sx = -295 + col * 36 + row * 18 + jitterX;
            const sy = (row === 0 ? -62 : -82) + jitterY;
            const hScale = (row === 0 ? 1.15 : 0.96) * (0.94 + random(`sol-s-${i}`) * 0.12);
            const spearTilt = -4 + (random(`sol-sp-${i}`) - 0.5) * 14;
            return (
              <g key={i} transform={`translate(${sx}, ${sy}) scale(${hScale})`}>
                {/* Flowing crimson cloak */}
                <path d="M-12 2 L-9 -34 L9 -34 L12 2 Z" fill={row === 0 ? "#991B1B" : "#6B1111"} />
                {/* Dark bronze torso armor & shoulder pauldrons */}
                <path d="M-9 -34 L9 -34 L7 -12 L-7 -12 Z" fill="#1E293B" stroke="#475569" strokeWidth="1.2" />
                <ellipse cx={-9} cy={-32} rx={4.5} ry={3.5} fill="#B45309" />
                <ellipse cx={9} cy={-32} rx={4.5} ry={3.5} fill="#B45309" />
                {/* Head & spiked bronze helmet */}
                <circle cx={0} cy={-42} r={6.5} fill="#0F172A" />
                <path d="M-7 -43 Q0 -52 7 -43 Z" fill="#B45309" />
                <polygon points="-2.5,-49 0,-59 2.5,-49" fill="#F59E0B" />
                {/* Round bronze shield */}
                <circle cx={-6} cy={-22} r={7.5} fill="#92400E" stroke="#F59E0B" strokeWidth="1.5" />
                {/* Spear */}
                <line x1={8} y1={-4} x2={8 + spearTilt * 0.45} y2={-68} stroke="#CBD5E1" strokeWidth="2" />
                <polygon points={`${8 + spearTilt * 0.45 - 2.5},-66 ${8 + spearTilt * 0.45},-75 ${8 + spearTilt * 0.45 + 2.5},-66`} fill="#E2E8F0" />
              </g>
            );
          })}
        </g>
      </g>
    </g>
  );
};
KahfTyrantFleetSet.hasForeground = true;

/* ============================================================================
   SCENE 4: THE BELIEVING PARENTS (00:23.5 - 00:31.0)
   ============================================================================ */
export const KahfBelievingParentsSet: SceneSetComponent = ({
  now,
  uid,
  layer,
  pass = "bg",
}: SceneSetProps) => {
  const lampPulse = 0.85 + 0.15 * Math.sin(now * 4.5);

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.28)}>
          <path
            d="M-360 -260 L75 -260 Q45 360 115 1280 L-360 1280 Z"
            fill="#785636"
            opacity={0.92}
          />
          <path
            d="M1005 -260 L1440 -260 L1440 1280 L965 1280 Q1035 360 1005 -260 Z"
            fill="#694A2E"
            opacity={0.92}
          />
          {Array.from({ length: 14 }).map((_, i) => {
            const lx = 40 + i * 78;
            const ly = 45 + Math.sin(i * 1.4) * 28 + Math.sin(now * 1.5 + i) * 4;
            return (
              <ellipse
                key={i}
                cx={lx}
                cy={ly}
                rx={24}
                ry={14}
                transform={`rotate(${(i % 2 === 0 ? 1 : -1) * 25}, ${lx}, ${ly})`}
                fill="#3F6212"
                opacity={0.88}
              />
            );
          })}
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`sky-s4-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="45%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#FEF3C7" />
        </linearGradient>
      </defs>

      {/* Plane 1: Warm late-afternoon golden sky (0.10) */}
      <g transform={layer(0.1)}>
        <rect x={-900} y={-400} width={2900} height={1500} fill={`url(#sky-s4-${uid})`} />
      </g>

      {/* Plane 2 & 3: Mudbrick village skyline, date palms, courtyard walls, pergola & dappled shadows */}
      <g transform={layer(0.48)}>
        <CourtyardArchitecture
          wallLight="#E2C092"
          wallMid="#C69C6D"
          wallDark="#8C653D"
          archShadow="#5C4026"
          pergolaWood="#5C4033"
          foliageColor="#4D7C0F"
          dappledOpacity={0.16}
          now={now}
        />
      </g>

      {/* Plane 4: Woven reed mat, clay water pitcher & glowing terracotta oil lamp (0.85) */}
      <g transform={layer(0.85)}>
        <ellipse cx={540} cy={888} rx={245} ry={40} fill="#D9B98B" stroke="#9C7A4C" strokeWidth="3" />
        <rect x={165} y={830} width={145} height={38} rx={4} fill="#A8A29E" />
        <ellipse cx={210} cy={805} rx={20} ry={26} fill="#B45309" />
        <rect x={202} y={770} width={16} height={16} fill="#92400E" />
        <ellipse cx={275} cy={822} rx={16} ry={9} fill="#9A3412" />
        <circle cx={275} cy={808} r={26 * lampPulse} fill="#FDE68A" opacity={0.4} />
        <ellipse cx={275} cy={808} rx={5} ry={10 * lampPulse} fill="#FEF3C7" />
        {Array.from({ length: 16 }).map((_, i) => {
          const dx = 160 + random(`d4-x-${i}`) * 760;
          const dy = 260 + ((random(`d4-y-${i}`) * 580 - now * 16 + 600) % 580);
          return <circle key={i} cx={dx} cy={dy} r={2.2} fill="#FEF3C7" opacity={0.55} />;
        })}
      </g>
    </g>
  );
};
KahfBelievingParentsSet.hasForeground = true;

/* ============================================================================
   SCENE 5: FEAR OF TRANSGRESSION AND DISBELIEF (00:31.0 - 00:40.5)
   ============================================================================ */
export const KahfFearShadowSet: SceneSetComponent = ({
  now,
  uid,
  layer,
  pass = "bg",
}: SceneSetProps) => {
  const localT = Math.max(0, Math.min(1, (now - 31.0) / 9.5));
  const shadowCreep = Math.min(1, localT * 1.15);
  const lampFlicker = 0.4 + 0.6 * Math.abs(Math.sin(now * 16));

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.28)}>
          {Array.from({ length: 14 }).map((_, i) => {
            const lx = ((i * 120 + now * 220) % 1400) - 150;
            const ly = 260 + i * 52 + Math.sin(now * 5 + i) * 28;
            return (
              <ellipse
                key={i}
                cx={lx}
                cy={ly}
                rx={16}
                ry={8}
                transform={`rotate(${now * 140 + i * 40}, ${lx}, ${ly})`}
                fill="#78350F"
                opacity={0.78}
              />
            );
          })}
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`sky-s5-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1E1B4B" />
          <stop offset="55%" stopColor="#31102F" />
          <stop offset="100%" stopColor="#7F1D1D" />
        </linearGradient>
      </defs>

      {/* Plane 1: Turbulent bruised indigo-and-crimson storm sky (0.10) */}
      <g transform={layer(0.1)}>
        <rect x={-900} y={-400} width={2900} height={1500} fill={`url(#sky-s5-${uid})`} />
        {[0, 1, 2].map((i) => (
          <PainterlyCloud
            key={i}
            x={100 + i * 420}
            y={185 + (i % 2) * 70}
            scale={1.45}
            fill="#111827"
            rimFill="#7F1D1D"
            opacity={0.72}
          />
        ))}
      </g>

      {/* Plane 2: Same courtyard plunged into cold ominous shadow + organic looming shadow tendrils (0.48) */}
      <g transform={layer(0.48)}>
        <CourtyardArchitecture
          wallLight="#5C4438"
          wallMid="#3B2B23"
          wallDark="#1F1612"
          archShadow="#0F0B0A"
          pergolaWood="#1F1510"
          foliageColor="#36281E"
          dappledOpacity={0}
          now={now}
        />
        {/* Organic looming dark shadow stretching across the courtyard wall */}
        <path
          d={`M1180 260 C${960 - shadowCreep * 320} 340 ${820 - shadowCreep * 350} 510 ${690 - shadowCreep * 320} 670 C${600 - shadowCreep * 280} 760 ${560 - shadowCreep * 240} 850 ${480 - shadowCreep * 180} 920 L1180 920 Z`}
          fill="#070A12"
          opacity={0.68 * shadowCreep}
        />
      </g>

      {/* Plane 3: Swirling ash-gray smoke tendrils curling around the flickering oil lamp (0.88) */}
      <g transform={layer(0.88)}>
        <ellipse cx={540} cy={888} rx={245} ry={40} fill="#5C4433" />
        <rect x={165} y={830} width={145} height={38} rx={4} fill="#44403C" />
        <ellipse cx={275} cy={822} rx={16} ry={9} fill="#7C2D12" />
        <circle cx={275} cy={808} r={20 * lampFlicker} fill="#F59E0B" opacity={0.32} />
        <ellipse cx={275 + Math.sin(now * 20) * 3} cy={808} rx={4} ry={8 * lampFlicker} fill="#FDE68A" />

        {Array.from({ length: 8 }).map((_, i) => {
          const sx = 240 + i * 95 + Math.sin(now * 2.4 + i) * 35;
          const sy = 875 - Math.cos(now * 1.8 + i) * 18;
          return (
            <ellipse
              key={i}
              cx={sx}
              cy={sy}
              rx={75 + shadowCreep * 45}
              ry={26}
              fill="#1F2937"
              opacity={0.55 * shadowCreep}
            />
          );
        })}
      </g>
    </g>
  );
};
KahfFearShadowSet.hasForeground = true;

/* ============================================================================
   SCENE 6: REPLACED WITH GREATER PURITY AND MERCY (00:40.5 - 00:56.0)
   ============================================================================ */
export const KahfMercyReplacedSet: SceneSetComponent = ({
  now,
  uid,
  layer,
  pass = "bg",
}: SceneSetProps) => {
  const localT = Math.max(0, Math.min(1, (now - 40.5) / 15.5));
  const doveDrift = localT * 360;

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.28)}>
          {/* Dew-covered green jasmine vines & blooming white blossoms */}
          <path
            d="M-120 120 Q120 260 40 540"
            fill="none"
            stroke="#15803D"
            strokeWidth="8"
          />
          <path
            d="M1200 100 Q960 250 1040 520"
            fill="none"
            stroke="#15803D"
            strokeWidth="8"
          />
          {[
            { x: 45, y: 210 },
            { x: 92, y: 315 },
            { x: 58, y: 430 },
            { x: 1035, y: 195 },
            { x: 985, y: 310 },
            { x: 1020, y: 425 },
          ].map((b, idx) => (
            <g key={idx} transform={`translate(${b.x}, ${b.y})`}>
              {[0, 72, 144, 216, 288].map((ang) => (
                <ellipse
                  key={ang}
                  cx={0}
                  cy={-10}
                  rx={6}
                  ry={11}
                  transform={`rotate(${ang})`}
                  fill="#FFFFFF"
                  opacity={0.94}
                />
              ))}
              <circle cx={0} cy={0} r={4.5} fill="#A7F3D0" />
            </g>
          ))}
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`sky-s6-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#BAE6FD" />
          <stop offset="58%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#FDBA74" />
        </linearGradient>
        <linearGradient id={`shaft-s6-${uid}`} x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#FFF8E7" stopOpacity="0.65" />
          <stop offset="65%" stopColor="#FDE68A" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Plane 1: Clear dawn sky from pastel azure to soft peach-gold + gliding white doves (0.10) */}
      <g transform={layer(0.1)}>
        <rect x={-900} y={-400} width={2900} height={1500} fill={`url(#sky-s6-${uid})`} />
        {[0, 1, 2, 3, 4].map((i) => (
          <DoveSilhouette
            key={i}
            x={140 + i * 110 + doveDrift * 0.45}
            y={245 + (i % 3) * 38 - localT * 35}
            scale={0.85 + (i % 2) * 0.22}
            flap={now * 5.2 + i * 1.1}
          />
        ))}
      </g>

      {/* Plane 2: Transformed sunlit mudbrick courtyard & volumetric champagne-gold shafts (0.48) */}
      <g transform={layer(0.48)}>
        <CourtyardArchitecture
          wallLight="#FDE68A"
          wallMid="#E7C8A0"
          wallDark="#B89368"
          archShadow="#926F47"
          pergolaWood="#785636"
          foliageColor="#16A34A"
          dappledOpacity={0.12}
          now={now}
        />
        <polygon points="280,-200 800,-200 980,1040 100,1040" fill={`url(#shaft-s6-${uid})`} />
      </g>

      {/* Plane 3: Weightless golden pollen drifting upward in slow motion (0.88) */}
      <g transform={layer(0.88)}>
        <ellipse cx={540} cy={888} rx={245} ry={40} fill="#E9D5B5" opacity={0.85} />
        {Array.from({ length: 24 }).map((_, i) => {
          const px = 120 + random(`pollen-x-${i}`) * 840;
          const py = 940 - ((random(`pollen-y-${i}`) * 720 + now * 26) % 760);
          return (
            <circle
              key={i}
              cx={px}
              cy={py}
              r={2.2 + (i % 3) * 0.9}
              fill="#FFF8E7"
              opacity={0.72}
            />
          );
        })}
      </g>
    </g>
  );
};
KahfMercyReplacedSet.hasForeground = true;
