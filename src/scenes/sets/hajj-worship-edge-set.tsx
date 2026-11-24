import { DesertVegetation } from "../props/desertVegetation";
import { FlameBrazier } from "../props/flameBrazier";
import { GoodPalmTree } from "../props/goodPalmTree";
import type { SceneSetComponent, SceneSetProps } from "./types";

/**
 * Multi-pass organic cloud rendered in 4 passes:
 * 1. Dark offset underside shadow mass
 * 2. Layered overlapping cubic-bezier puffs
 * 3. Top-rim light highlight arcs along puff crowns
 * 4. Drifting trailing vapor wisps
 */
const DetailedCloud = ({
  x,
  y,
  s = 1,
  body,
  shadow,
  light,
  underRim,
  opacity = 0.78,
  t,
}: {
  x: number;
  y: number;
  s?: number;
  body: string;
  shadow: string;
  light: string;
  underRim?: string;
  opacity?: number;
  t: number;
}) => {
  const wispShift = Math.sin(t * 1.3 + x * 0.01) * 5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity}>
      {/* Pass 1: Offset dark underside shadow */}
      <path
        d="M -172 34 C -186 12 -144 -14 -102 -6 C -76 -40 -22 -48 16 -24 C 52 -52 114 -38 134 -6 C 174 -2 186 24 156 38 C 110 46 -125 46 -172 34 Z"
        fill={shadow}
        opacity={0.78}
      />
      {/* Optional storm/dusk under-lighting */}
      {underRim && (
        <path
          d="M -140 34 C -85 40 35 42 136 33"
          fill="none"
          stroke={underRim}
          strokeWidth={3.5}
          strokeLinecap="round"
          opacity={0.55}
        />
      )}
      {/* Pass 2: Layered overlapping cubic-bezier puffs */}
      <path
        d="M -166 24 C -178 2 -140 -24 -102 -14 C -84 -48 -32 -54 2 -32 C 26 -62 84 -58 106 -22 C 138 -36 174 -12 162 14 C 168 28 148 32 120 30 L -148 30 C -160 30 -164 28 -166 24 Z"
        fill={body}
      />
      {/* Secondary inner puff depth */}
      <path
        d="M -108 14 C -96 -14 -56 -22 -28 -6 C -4 -28 42 -26 62 -4 C 84 -16 116 -4 118 16 C 65 24 -52 24 -108 14 Z"
        fill={shadow}
        opacity={0.22}
      />
      {/* Pass 3: Crown rim highlights */}
      <path
        d="M -154 2 C -144 -16 -122 -22 -102 -14 M -80 -34 C -56 -48 -24 -48 -2 -32 M 26 -46 C 54 -58 88 -48 102 -24 M 126 -24 C 146 -22 160 -8 158 6"
        fill="none"
        stroke={light}
        strokeWidth={2.6}
        strokeLinecap="round"
        opacity={0.62}
      />
      {/* Pass 4: Thin trailing vapor wisps */}
      <path
        d={`M -185 ${20 + wispShift * 0.4} C -150 14 -115 24 -85 18 M 130 ${16 - wispShift * 0.4} C 165 10 192 20 218 ${14 + wispShift * 0.3}`}
        fill="none"
        stroke={light}
        strokeWidth={1.8}
        strokeLinecap="round"
        opacity={0.35}
      />
    </g>
  );
};

/**
 * Bespoke scene sets for Surah Al-Hajj (22:11-13) — four distinct environments
 * with zero generic mountain silhouettes:
 * 1. HajjCliffEdgeSet: High sandstone precipice plunging into a deep foggy chasm.
 * 2. HajjProsperityEaseSet: Sun-drenched oasis courtyard, archway & terraced orchard.
 * 3. HajjStormTrialSet: Tempest-lashed cliff brink with boiling storm clouds & rain.
 * 4. HajjIdolRuinsSet: Nocturnal ruined pagan sanctuary with broken fluted columns.
 */

export const HajjCliffEdgeSet: SceneSetComponent = ({
  pal,
  now,
  uid,
  layer,
  pass = "bg",
}: SceneSetProps) => {
  const drift = (now * 18) % 1600;
  const sway = Math.sin(now * 2.4);

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.32)}>
          {/* Left foreground jagged sandstone boulder */}
          <path
            d="M-380 960 C-260 855 -115 840 15 915 C65 945 95 995 110 1050 L110 1320 L-380 1320 Z"
            fill="#1f0e07"
            opacity={0.95}
          />
          {/* Foreground chasm rim shadow on right */}
          <path
            d="M1010 990 C1065 925 1140 875 1265 865 C1355 858 1420 910 1480 965 L1480 1320 L1010 1320 Z"
            fill="#0d080c"
            opacity={0.92}
          />
          <path
            d={`M-70 935 Q${-42 + sway * 8} 865 -16 925 M-35 942 Q${-12 + sway * 6} 885 10 938`}
            fill="none"
            stroke="#5c2d12"
            strokeWidth={4}
            strokeLinecap="round"
            opacity={0.85}
          />
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`hce-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e1b2e" />
          <stop offset="52%" stopColor="#7c2d12" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <linearGradient id={`hce-chasm-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#431407" />
          <stop offset="45%" stopColor="#1c0a04" />
          <stop offset="100%" stopColor="#07050a" />
        </linearGradient>
        <linearGradient id={`hce-plat-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#b45309" />
          <stop offset="55%" stopColor="#6b2e0a" />
          <stop offset="100%" stopColor="#261006" />
        </linearGradient>
        <linearGradient id={`hce-canyon-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5c280e" />
          <stop offset="55%" stopColor="#3b1708" />
          <stop offset="100%" stopColor="#160904" />
        </linearGradient>
        <filter id={`hce-grain-${uid}`} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="3" seed="11" result="noise" />
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.14 0" />
          <feComposite in2="SourceGraphic" operator="atop" />
        </filter>
      </defs>

      {/* Plane 1 (layer 0.09): Dusk sky, hazy sun glow, multi-pass clouds, circling birds */}
      <g transform={layer(0.09)}>
        <rect x="-540" y="-320" width="2160" height="1640" fill={`url(#hce-sky-${uid})`} />
        <ellipse cx="830" cy="480" rx="340" ry="220" fill="#fbbf24" opacity={0.22} />

        <DetailedCloud
          x={140 + drift * 0.14}
          y={165}
          s={1.12}
          body="#572109"
          shadow="#290f04"
          light="#f59e0b"
          underRim="#b45309"
          opacity={0.76}
          t={now}
        />
        <DetailedCloud
          x={620 + drift * 0.1}
          y={115}
          s={0.96}
          body="#63260b"
          shadow="#290f04"
          light="#fbbf24"
          underRim="#92400e"
          opacity={0.72}
          t={now + 1.5}
        />
        <DetailedCloud
          x={960 + drift * 0.12}
          y={205}
          s={1.08}
          body="#4a1a07"
          shadow="#220b03"
          light="#d97706"
          opacity={0.75}
          t={now + 3.0}
        />

        {[0, 1, 2].map((b) => {
          const bx = ((b * 310 + now * 55) % 1450) - 180;
          const by = 240 + b * 26 + Math.sin(now * 3.8 + b) * 7;
          const flap = Math.sin(now * 8.5 + b) * 4.5;
          return (
            <path
              key={b}
              d={`M${bx - 9} ${by + flap} Q${bx - 4} ${by - 4} ${bx} ${by} Q${bx + 4} ${by - 4} ${bx + 9} ${by + flap}`}
              fill="none"
              stroke="#1c0a04"
              strokeWidth={2}
              opacity={0.62}
            />
          );
        })}
      </g>

      {/* Plane 2 (layer 0.2): Sculpted eroded canyon walls across the abyss with strata & crevices */}
      <g transform={layer(0.2)}>
        {/* Pass 1: Main eroded canyon mesa silhouette using organic cubic curves */}
        <path
          d="M 505 525
             C 560 495 620 468 685 472
             C 735 475 775 492 820 478
             C 865 464 895 422 955 426
             C 1015 430 1065 452 1130 438
             C 1195 424 1255 388 1335 394
             C 1420 400 1510 432 1600 426
             L 1600 1240 L 505 1240 Z"
          fill={`url(#hce-canyon-${uid})`}
          opacity={0.88}
        />
        {/* Pass 2: Recessed shadow buttress face */}
        <path
          d="M 505 525 C 570 510 625 545 645 640 L 665 880 L 505 880 Z M 890 436 C 930 490 950 570 960 710 L 845 710 C 835 585 830 505 820 478 Z"
          fill="#160804"
          opacity={0.55}
        />
        {/* Pass 3: Horizontal sedimentary strata bands */}
        <path
          d="M 555 545 C 740 538 1020 515 1520 505 L 1520 532 C 1020 542 740 564 555 570 Z"
          fill="#7c2d12"
          opacity={0.42}
        />
        <path
          d="M 605 612 C 810 598 1110 582 1540 572 L 1540 594 C 1110 604 810 620 605 634 Z"
          fill="#451a03"
          opacity={0.55}
        />
        <path
          d="M 635 678 C 860 668 1180 652 1540 644"
          fill="none"
          stroke="#9a3412"
          strokeWidth={2.5}
          opacity={0.45}
        />
        {/* Pass 4: Vertical erosion crevices & sunlit canyon crest rim */}
        <path
          d="M 745 480 C 740 535 748 590 735 655 M 1065 446 C 1058 515 1068 585 1055 660 M 1265 402 C 1272 475 1260 545 1268 625"
          fill="none"
          stroke="#120603"
          strokeWidth={2.8}
          strokeLinecap="round"
          opacity={0.62}
        />
        <path
          d="M 510 524 C 562 496 620 469 685 473 C 735 476 775 492 820 479 C 865 465 895 423 955 427 C 1015 431 1065 452 1130 439"
          fill="none"
          stroke="#f59e0b"
          strokeWidth={2.5}
          opacity={0.48}
        />
      </g>

      {/* Plane 3 (layer 0.42): Stratified left rock spur & deep abyssal fog */}
      <g transform={layer(0.42)}>
        <path
          d="M -540 595 C -380 572 -255 562 -150 585 C -55 606 45 632 135 648 C 215 662 275 688 310 735 L 360 1240 L -540 1240 Z"
          fill="#3b180a"
          opacity={0.94}
        />
        <path
          d="M -540 645 C -290 632 -75 655 190 692 M -540 702 C -260 688 -35 715 245 752 M -140 588 C -132 638 -144 690 -136 742"
          fill="none"
          stroke="#160804"
          strokeWidth={2.6}
          opacity={0.65}
        />
        <path
          d="M -255 566 C -150 586 -45 608 135 648"
          fill="none"
          stroke="#d97706"
          strokeWidth={2.2}
          opacity={0.42}
        />
        <ellipse cx="860" cy="830" rx="460" ry="125" fill="#fbbf24" opacity={0.09} />
        <path
          d={`M 480 760 C 660 ${742 + Math.sin(now * 1.4) * 12} 920 790 1280 750 L 1580 1240 L 440 1240 Z`}
          fill="#0f070a"
          opacity={0.55}
        />
      </g>

      {/* Plane 4 (layer 0.68): Terraced sandstone rim & chasm void */}
      <g transform={layer(0.68)}>
        <path
          d="M -540 765 C -240 745 80 758 340 785 C 460 798 540 865 565 1220 L -540 1220 Z"
          fill="#4a1d09"
          opacity={0.92}
        />
      </g>

      {/* Plane 5 (layer 1.0): Left sandstone plateau dropping sharply off into the right chasm */}
      <g transform={layer(1.0)}>
        <path
          d="M 590 830 L 1620 830 L 1620 1350 L 520 1350 Z"
          fill={`url(#hce-chasm-${uid})`}
        />
        <path
          d="M -540 852 C -220 842 180 845 590 848 C 638 848 665 862 652 895 C 632 945 612 1030 585 1350 L -540 1350 Z"
          fill={`url(#hce-plat-${uid})`}
          stroke="#1c0a04"
          strokeWidth={3}
        />
        <path
          d="M -540 852 C -220 842 180 845 590 848 C 638 848 665 862 652 895 C 632 945 612 1030 585 1350 L -540 1350 Z"
          fill="#000"
          filter={`url(#hce-grain-${uid})`}
          opacity={0.22}
        />
        <path
          d="M -540 853 C -220 843 180 846 590 849"
          fill="none"
          stroke="#fbbf24"
          strokeWidth={3}
          opacity={0.55}
        />
        <DesertVegetation x={120} y={874} scale={0.78} pal={pal} t={now} />
      </g>
    </g>
  );
};
HajjCliffEdgeSet.hasForeground = true;

export const HajjProsperityEaseSet: SceneSetComponent = ({
  pal,
  now,
  uid,
  layer,
  pass = "bg",
}: SceneSetProps) => {
  const drift = (now * 12) % 1600;
  const sway = Math.sin(now * 2.0);

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.32)}>
          <path
            d="M-380 965 C-250 870 -115 860 10 925 C52 948 82 978 96 1015 L96 1310 L-380 1310 Z"
            fill="#14532d"
            opacity={0.94}
          />
          <path
            d="M990 1010 C1040 945 1135 865 1270 855 C1355 850 1425 895 1480 950 L1480 1310 L990 1310 Z"
            fill="#14532d"
            opacity={0.94}
          />
          <GoodPalmTree x={-95} y={975} scale={1.18} pal={pal} t={now} />
          <path
            d={`M1055 940 Q${1085 + sway * 7} 870 1112 930`}
            fill="none"
            stroke="#16a34a"
            strokeWidth={4.5}
            strokeLinecap="round"
          />
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`hpe-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0284c7" />
          <stop offset="56%" stopColor="#fcd34d" />
          <stop offset="100%" stopColor="#fef9c3" />
        </linearGradient>
        <linearGradient id={`hpe-ground-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d97706" />
          <stop offset="32%" stopColor="#92400e" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
        <filter id={`hpe-grain-${uid}`} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.58" numOctaves="3" seed="17" result="noise" />
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.12 0" />
          <feComposite in2="SourceGraphic" operator="atop" />
        </filter>
      </defs>

      {/* Plane 1 (layer 0.09): Radiant golden sky, warm sun glow & detailed sunlit cream clouds */}
      <g transform={layer(0.09)}>
        <rect x="-540" y="-320" width="2160" height="1640" fill={`url(#hpe-sky-${uid})`} />
        <circle cx="540" cy="300" r="240" fill="#fef08a" opacity={0.42} />
        <circle cx="540" cy="300" r="105" fill="#fffbeb" opacity={0.78} />

        <DetailedCloud
          x={180 + drift * 0.12}
          y={145}
          s={1.1}
          body="#fef9c3"
          shadow="#fde68a"
          light="#ffffff"
          opacity={0.85}
          t={now}
        />
        <DetailedCloud
          x={840 + drift * 0.09}
          y={175}
          s={0.96}
          body="#fef3c7"
          shadow="#fcd34d"
          light="#ffffff"
          opacity={0.82}
          t={now + 2.2}
        />
      </g>

      {/* Plane 2 (layer 0.2): Sunlit mud-brick oasis arches & distant orchard canopy */}
      <g transform={layer(0.2)}>
        <path
          d="M-540 735 C-420 675 -310 680 -210 715 C-110 665 10 675 110 710 C220 655 340 665 440 705 C560 660 680 670 790 715 C910 655 1040 670 1160 715 C1290 665 1420 685 1590 730 L1590 1240 L-540 1240 Z"
          fill="#15803d"
          opacity={0.48}
        />
        <path
          d="M 110 735 L 110 565 L 410 565 L 410 735 Z M 670 735 L 670 555 L 970 555 L 970 735 Z"
          fill="#b45309"
          opacity={0.45}
        />
        <path
          d="M 210 735 L 210 645 C 210 605 310 605 310 645 L 310 735 Z M 770 735 L 770 635 C 770 595 870 595 870 635 L 870 735 Z"
          fill="#fef3c7"
          opacity={0.55}
        />
      </g>

      {/* Plane 3 (layer 0.42): Midground date palms & terraced garden hedge */}
      <g transform={layer(0.42)}>
        <path
          d="M-540 785 C-280 735 -30 760 220 750 C490 740 760 765 1060 745 C1280 730 1440 755 1590 780 L1590 1240 L-540 1240 Z"
          fill="#166534"
          opacity={0.86}
        />
        <GoodPalmTree x={185} y={765} scale={0.82} pal={pal} t={now} />
        <GoodPalmTree x={895} y={760} scale={0.85} pal={pal} t={now} />
      </g>

      {/* Plane 4 (layer 0.68): Low carved sandstone courtyard balustrade */}
      <g transform={layer(0.68)}>
        <path
          d="M-540 822 L1590 822 L1590 865 L-540 865 Z"
          fill="#d97706"
          stroke="#78350f"
          strokeWidth={2}
          opacity={0.9}
        />
        <path d="M-540 822 L1590 822" stroke="#fef3c7" strokeWidth={2.5} opacity={0.65} />
      </g>

      {/* Plane 5 (layer 1.0): Warm sandstone courtyard terrace & garden shrubs */}
      <g transform={layer(1.0)}>
        <path
          d="M-540 855 Q540 832 1620 855 L1620 1350 L-540 1350 Z"
          fill={`url(#hpe-ground-${uid})`}
          stroke="#451a03"
          strokeWidth={3}
        />
        <path
          d="M-540 855 Q540 832 1620 855 L1620 1350 L-540 1350 Z"
          fill="#000"
          filter={`url(#hpe-grain-${uid})`}
          opacity={0.18}
        />
        <path
          d="M 160 855 L 40 1120 M 410 850 L 365 1120 M 670 850 L 715 1120 M 920 855 L 1040 1120"
          stroke="#78350f"
          strokeWidth={2}
          opacity={0.45}
        />
        <DesertVegetation x={200} y={874} scale={0.82} pal={pal} t={now} />
        <DesertVegetation x={880} y={874} scale={0.85} pal={pal} t={now} />
      </g>
    </g>
  );
};
HajjProsperityEaseSet.hasForeground = true;

export const HajjStormTrialSet: SceneSetComponent = ({
  now,
  uid,
  layer,
  pass = "bg",
}: SceneSetProps) => {
  const drift = (now * 34) % 1600;
  const flash = Math.max(0, Math.sin(now * 7.5)) > 0.78 ? 0.9 : 0.45;

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.32)}>
          <path
            d="M-380 950 C-240 855 -105 845 15 910 L100 985 L100 1320 L-380 1320 Z"
            fill="#14090c"
            opacity={0.95}
          />
          <path
            d="M995 995 C1050 930 1135 875 1265 865 L1480 950 L1480 1320 L995 1320 Z"
            fill="#14090c"
            opacity={0.95}
          />
          {[0, 1, 2, 3, 4, 5, 6].map((r) => {
            const rx = ((r * 190 + now * 420) % 1280) - 100;
            const ry = ((r * 210 + now * 880) % 1050) - 80;
            return (
              <line
                key={r}
                x1={rx}
                y1={ry}
                x2={rx - 32}
                y2={ry + 92}
                stroke="#cbd5e1"
                strokeWidth={2.2}
                opacity={0.32}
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
        <linearGradient id={`hst-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#140b14" />
          <stop offset="52%" stopColor="#7f1d1d" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
        <linearGradient id={`hst-ground-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5c2810" />
          <stop offset="50%" stopColor="#29120a" />
          <stop offset="100%" stopColor="#090507" />
        </linearGradient>
        <linearGradient id={`hst-basalt-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2f1419" />
          <stop offset="60%" stopColor="#190b0f" />
          <stop offset="100%" stopColor="#090508" />
        </linearGradient>
        <filter id={`hst-grain-${uid}`} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="3" seed="23" result="noise" />
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.16 0" />
          <feComposite in2="SourceGraphic" operator="atop" />
        </filter>
      </defs>

      {/* Plane 1 (layer 0.09): Violent crimson-charcoal tempest sky, towering detailed thunderheads & lightning */}
      <g transform={layer(0.09)}>
        <rect x="-540" y="-320" width="2160" height="1640" fill={`url(#hst-sky-${uid})`} />

        <path
          d="M 275 -40 L 325 105 L 290 165 L 365 320 M 325 105 L 385 150"
          fill="none"
          stroke="#fef08a"
          strokeWidth={3.8}
          opacity={flash}
        />
        <path
          d="M 815 -40 L 765 110 L 800 175 L 730 330"
          fill="none"
          stroke="#fde047"
          strokeWidth={3.2}
          opacity={flash * 0.85}
        />

        <DetailedCloud
          x={-20 + drift * 0.16}
          y={115}
          s={1.4}
          body="#1a0d16"
          shadow="#09050a"
          light="#94a3b8"
          underRim="#991b1b"
          opacity={0.9}
          t={now}
        />
        <DetailedCloud
          x={240 + drift * 0.2}
          y={145}
          s={1.45}
          body="#1f1019"
          shadow="#0b060c"
          light="#cbd5e1"
          underRim="#b91c1c"
          opacity={0.88}
          t={now + 1.1}
        />
        <DetailedCloud
          x={570 + drift * 0.14}
          y={95}
          s={1.35}
          body="#170b14"
          shadow="#09050a"
          light="#94a3b8"
          underRim="#991b1b"
          opacity={0.92}
          t={now + 2.4}
        />
        <DetailedCloud
          x={910 + drift * 0.18}
          y={140}
          s={1.42}
          body="#1c0e18"
          shadow="#09050a"
          light="#cbd5e1"
          underRim="#b91c1c"
          opacity={0.89}
          t={now + 3.6}
        />
      </g>

      {/* Plane 2 (layer 0.2): Sculpted basalt cliff buttresses with strata, cracks & crimson rim light */}
      <g transform={layer(0.2)}>
        {/* Left buttress */}
        <path
          d="M -540 520 C -420 500 -350 476 -265 486 C -195 494 -145 538 -95 595 C -55 642 -20 688 35 760 L 65 1240 L -540 1240 Z"
          fill={`url(#hst-basalt-${uid})`}
          opacity={0.9}
        />
        <path
          d="M -420 555 C -290 546 -185 572 -85 605 M -440 622 C -280 612 -150 645 -45 685 M -255 492 C -248 565 -262 635 -252 715"
          fill="none"
          stroke="#070408"
          strokeWidth={2.6}
          opacity={0.7}
        />
        <path
          d="M -350 482 C -265 486 -170 518 -95 595"
          fill="none"
          stroke="#ef4444"
          strokeWidth={2.4}
          opacity={0.48}
        />

        {/* Right buttress */}
        <path
          d="M 960 665 C 1025 588 1095 524 1175 504 C 1255 484 1320 468 1410 472 C 1485 475 1545 498 1600 495 L 1600 1240 L 940 1240 Z"
          fill={`url(#hst-basalt-${uid})`}
          opacity={0.9}
        />
        <path
          d="M 1035 615 C 1185 595 1365 568 1560 555 M 995 692 C 1185 672 1385 648 1560 638 M 1265 490 C 1258 575 1272 655 1262 735"
          fill="none"
          stroke="#070408"
          strokeWidth={2.6}
          opacity={0.7}
        />
        <path
          d="M 965 660 C 1030 584 1098 524 1175 505 C 1255 485 1320 469 1410 473"
          fill="none"
          stroke="#ef4444"
          strokeWidth={2.4}
          opacity={0.5}
        />
      </g>

      {/* Plane 3 (layer 0.42): Driving mid-layer rain & abyssal storm mist */}
      <g transform={layer(0.42)}>
        <ellipse cx="780" cy="760" rx="520" ry="130" fill="#ef4444" opacity={0.1} />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((r) => {
          const rx = ((r * 145 + now * 310) % 1220) - 80;
          const ry = ((r * 185 + now * 680) % 980) - 60;
          return (
            <line
              key={r}
              x1={rx}
              y1={ry}
              x2={rx - 22}
              y2={ry + 68}
              stroke="#fca5a5"
              strokeWidth={1.6}
              opacity={0.28}
            />
          );
        })}
      </g>

      {/* Plane 4 (layer 0.68): Wind-swept cliff shelf edge */}
      <g transform={layer(0.68)}>
        <path
          d="M -540 795 C -220 778 120 790 420 806 C 530 812 605 845 640 1220 L -540 1220 Z"
          fill="#2d130e"
          opacity={0.9}
        />
      </g>

      {/* Plane 5 (layer 1.0): Rain-slicked precipice dropping off into stormy chasm */}
      <g transform={layer(1.0)}>
        <path d="M 650 830 L 1620 830 L 1620 1350 L 580 1350 Z" fill="#090509" />
        <path
          d="M -540 855 C -180 842 220 846 655 848 C 700 848 725 868 708 905 C 685 955 660 1050 620 1350 L -540 1350 Z"
          fill={`url(#hst-ground-${uid})`}
          stroke="#14090c"
          strokeWidth={3}
        />
        <path
          d="M -540 855 C -180 842 220 846 655 848 C 700 848 725 868 708 905 C 685 955 660 1050 620 1350 L -540 1350 Z"
          fill="#000"
          filter={`url(#hst-grain-${uid})`}
          opacity={0.24}
        />
        <path
          d="M -540 856 C -180 843 220 847 655 849"
          fill="none"
          stroke="#fca5a5"
          strokeWidth={2.4}
          opacity={0.5}
        />
      </g>
    </g>
  );
};
HajjStormTrialSet.hasForeground = true;

export const HajjIdolRuinsSet: SceneSetComponent = ({
  pal,
  now,
  uid,
  layer,
  pass = "bg",
}: SceneSetProps) => {
  const drift = (now * 10) % 1600;

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.32)}>
          <path
            d="M-380 940 L-120 925 L-40 1015 L60 1045 L60 1310 L-380 1310 Z"
            fill="#07080f"
            opacity={0.95}
          />
          <path
            d="M1015 1030 L1115 940 L1275 915 L1480 945 L1480 1310 L1015 1310 Z"
            fill="#07080f"
            opacity={0.95}
          />
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`hir-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05060c" />
          <stop offset="56%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id={`hir-ground-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="52%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#090d16" />
        </linearGradient>
        <filter id={`hir-grain-${uid}`} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.64" numOctaves="3" seed="31" result="noise" />
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.16 0" />
          <feComposite in2="SourceGraphic" operator="atop" />
        </filter>
      </defs>

      {/* Plane 1 (layer 0.09): Cold nocturnal sky, pale crescent moon & moon-silver detailed clouds */}
      <g transform={layer(0.09)}>
        <rect x="-540" y="-320" width="2160" height="1640" fill={`url(#hir-sky-${uid})`} />
        <path
          d="M 835 165 A 42 42 0 1 0 875 225 A 34 34 0 1 1 835 165 Z"
          fill="#e2e8f0"
          opacity={0.68}
        />

        <DetailedCloud
          x={210 + drift * 0.1}
          y={190}
          s={1.15}
          body="#1e293b"
          shadow="#020617"
          light="#cbd5e1"
          opacity={0.72}
          t={now}
        />
        <DetailedCloud
          x={720 + drift * 0.08}
          y={150}
          s={1.0}
          body="#1e293b"
          shadow="#020617"
          light="#e2e8f0"
          opacity={0.68}
          t={now + 2.0}
        />
      </g>

      {/* Plane 2 (layer 0.2): Distant ruined pagan sanctuary colonnade & broken archways */}
      <g transform={layer(0.2)}>
        <path
          d="M -320 790 L -320 480 L -140 435 L 40 470 L 40 790 Z M 820 790 L 820 460 L 1060 420 L 1320 465 L 1320 790 Z"
          fill="#0f172a"
          opacity={0.78}
        />
        <path
          d="M 115 510 L 395 495 L 385 538 L 115 545 Z M 675 495 L 955 512 L 955 546 L 685 538 Z"
          fill="#1e293b"
          stroke="#090d16"
          strokeWidth={2}
        />
      </g>

      {/* Plane 3 (layer 0.42): Sculpted broken fluted temple columns */}
      <g transform={layer(0.42)}>
        <ellipse cx="540" cy="805" rx="490" ry="85" fill="#7f1d1d" opacity={0.22} />
        {[
          { cx: 175, top: 535 },
          { cx: 345, top: 610 },
          { cx: 745, top: 595 },
          { cx: 905, top: 520 },
        ].map((col, idx) => (
          <g key={idx}>
            <path
              d={`M ${col.cx - 22} 790 L ${col.cx - 20} ${col.top} L ${col.cx - 6} ${col.top + 14} L ${col.cx + 8} ${col.top - 8} L ${col.cx + 20} ${col.top + 6} L ${col.cx + 22} 790 Z`}
              fill="#1e293b"
              stroke="#090d16"
              strokeWidth={2.4}
            />
            <path
              d={`M ${col.cx - 8} ${col.top + 16} L ${col.cx - 8} 785 M ${col.cx + 8} ${col.top + 10} L ${col.cx + 8} 785`}
              stroke="#090d16"
              strokeWidth={1.6}
              opacity={0.7}
            />
            <rect
              x={col.cx - 28}
              y={776}
              width={56}
              height={18}
              rx={2}
              fill="#334155"
              stroke="#090d16"
              strokeWidth={2}
            />
          </g>
        ))}
      </g>

      {/* Plane 4 (layer 0.68): Cracked temple courtyard steps */}
      <g transform={layer(0.68)}>
        <path
          d="M -540 818 L 1590 818 L 1590 860 L -540 860 Z"
          fill="#1e293b"
          stroke="#090d16"
          strokeWidth={2}
          opacity={0.92}
        />
      </g>

      {/* Plane 5 (layer 1.0): Cold stone sanctuary flagstones & dying ember braziers */}
      <g transform={layer(1.0)}>
        <path
          d="M -540 855 Q 540 832 1620 855 L 1620 1350 L -540 1350 Z"
          fill={`url(#hir-ground-${uid})`}
          stroke="#090d16"
          strokeWidth={3}
        />
        <path
          d="M -540 855 Q 540 832 1620 855 L 1620 1350 L -540 1350 Z"
          fill="#000"
          filter={`url(#hir-grain-${uid})`}
          opacity={0.22}
        />
        <path
          d="M 180 860 L 90 1120 M 440 852 L 415 1120 M 650 852 L 685 1120 M 890 860 L 985 1120"
          stroke="#0f172a"
          strokeWidth={2.2}
          opacity={0.55}
        />
        <FlameBrazier x={175} y={878} scale={0.82} pal={pal} t={now} />
        <FlameBrazier x={905} y={878} scale={0.82} pal={pal} t={now} />
      </g>
    </g>
  );
};
HajjIdolRuinsSet.hasForeground = true;
