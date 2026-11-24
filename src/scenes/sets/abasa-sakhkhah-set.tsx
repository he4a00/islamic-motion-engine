import { ClayJars } from "../props/clayJars";
import { DesertVegetation } from "../props/desertVegetation";
import { FlameBrazier } from "../props/flameBrazier";
import { GoodPalmTree } from "../props/goodPalmTree";
import type { SceneSetComponent, SceneSetProps } from "./types";

type AbasaMode =
  | "blast-plain"
  | "fleeing-plain"
  | "radiant-faces"
  | "ash-faces";

const AbasaBaseSet = ({
  mode,
  pal,
  world,
  now,
  uid,
  layer,
  pass = "bg",
}: SceneSetProps & { mode: AbasaMode }) => {
  const slowDrift = (now * 12) % 1600;
  const medSway = Math.sin(now * 1.9);
  const fastWind = Math.sin(now * 4.2);
  const isRadiant = mode === "radiant-faces";
  const isAsh = mode === "ash-faces";
  const isBlast = mode === "blast-plain";
  const isFleeing = mode === "fleeing-plain";
  const dustProg = Math.min(1, Math.max(0, world.ruin ?? 0));

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        {/* Foreground occlusion plane (layer 1.32) — passes across lens during lateral pans */}
        <g transform={layer(1.32)}>
          {/* Left & right framing jagged rock overhangs with rim bevels */}
          <path
            d="M-400 940 C-270 845 -135 830 -10 895 C45 924 78 958 102 990 L102 1310 L-400 1310 Z"
            fill={isRadiant ? "#0b351b" : isAsh ? "#060608" : "#120905"}
            opacity={0.95}
          />
          <path
            d="M-245 858 C-150 840 -75 860 -10 895 C-88 880 -162 882 -245 858 Z"
            fill={isRadiant ? "#166534" : isAsh ? "#27272a" : "#451a03"}
            opacity={0.55}
          />
          <path
            d="M982 990 C1028 930 1110 855 1245 840 C1335 832 1410 885 1475 940 L1475 1310 L982 1310 Z"
            fill={isRadiant ? "#0b351b" : isAsh ? "#060608" : "#120905"}
            opacity={0.95}
          />
          {/* Near-lens occlusion spire on far-left edge */}
          <path
            d="M-190 950 C-178 720 -168 520 -150 380 C-138 520 -128 720 -116 950 Z"
            fill={isRadiant ? "#14532d" : isAsh ? "#09090b" : "#1c0f08"}
            opacity={0.72}
          />
          {/* Swaying foreground grass blades with directional phase delay */}
          <path
            d={`M-90 935 Q${-68 + medSway * 7} 870 -45 925 M-62 935 Q${-36 + fastWind * 4} 882 -14 930 M1065 935 Q${1088 + medSway * 7} 870 1110 930`}
            fill="none"
            stroke={isRadiant ? "#16a34a" : isAsh ? "#18181b" : "#291509"}
            strokeWidth={4.5}
            strokeLinecap="round"
            opacity={0.88}
          />
          {isRadiant && (
            <GoodPalmTree x={-115} y={975} scale={1.18} pal={pal} t={now} />
          )}
          {/* Foreground drifting smoke/ash or Noor veil crossing the lens */}
          {[0, 1].map((i) => {
            const sx = ((i * 620 + now * 62) % 1440) - 180;
            const sy = 755 + i * 95 + Math.sin(now * 1.4 + i) * 14;
            return (
              <ellipse
                key={i}
                cx={sx}
                cy={sy}
                rx={135 + i * 35}
                ry={22 + i * 6}
                fill={isRadiant ? "#fef9c3" : isAsh ? "#18181b" : "#78350f"}
                opacity={isRadiant ? 0.14 : 0.24}
              />
            );
          })}
        </g>
      </g>
    );
  }

  const skyTop = isRadiant ? "#0369a1" : isAsh ? "#08080c" : "#140910";
  const skyMid = isRadiant ? "#d97706" : isAsh ? "#27272a" : "#6b2116";
  const skyBot = isRadiant ? "#fef3c7" : isAsh ? "#52525b" : "#d97706";

  // Directional cloud shadow traveling steadily across the ground plane
  const cloudShadowX = ((now * 48) % 1680) - 300;

  return (
    <g>
      <defs>
        <linearGradient id={`ab-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="52%" stopColor={skyMid} />
          <stop offset="100%" stopColor={skyBot} />
        </linearGradient>
        <linearGradient id={`ab-far-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isRadiant ? "#b45309" : isAsh ? "#3f3f46" : "#7c3215"} />
          <stop offset="100%" stopColor={isRadiant ? "#78350f" : isAsh ? "#18181b" : "#291208"} />
        </linearGradient>
        <linearGradient id={`ab-cliff-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isRadiant ? "#166534" : isAsh ? "#27272a" : "#4a220c"} />
          <stop offset="100%" stopColor="#120b08" />
        </linearGradient>
        <linearGradient id={`ab-dune-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isRadiant ? "#15803d" : isAsh ? "#1f1f23" : "#612e0e"} />
          <stop offset="100%" stopColor="#1c110a" />
        </linearGradient>
        <linearGradient id={`ab-ground-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isRadiant ? "#22c55e" : isAsh ? "#3f3f46" : "#b45309"} />
          <stop offset="42%" stopColor={isRadiant ? "#15803d" : isAsh ? "#27272a" : "#78350f"} />
          <stop offset="100%" stopColor="#1c140e" />
        </linearGradient>
        {/* Bounded procedural surface grain texture (Section 9.4) */}
        <filter id={`ab-grain-${uid}`} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" seed="27" result="noise" />
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.14 0" />
          <feComposite in2="SourceGraphic" operator="atop" />
        </filter>
      </defs>

      {/* Plane 1 (layer 0.09): Sky gradient, stars, sun/Noor bands & painterly clouds */}
      <g transform={layer(0.09)}>
        <rect x="-540" y="-320" width="2160" height="1640" fill={`url(#ab-sky-${uid})`} />

        {[
          [85, 78, 1.8],
          [215, 48, 2.5],
          [390, 112, 1.5],
          [565, 65, 2.2],
          [750, 92, 1.7],
          [940, 128, 2.4],
        ].map(([sx, sy, sr], idx) => (
          <circle
            key={idx}
            cx={sx}
            cy={sy}
            r={sr}
            fill={isRadiant ? "#fef9c3" : isAsh ? "#a1a1aa" : "#fde68a"}
            opacity={0.35 + 0.35 * Math.sin(now * (1.7 + idx * 0.3) + idx)}
          />
        ))}

        {isRadiant && (
          <>
            <circle cx="540" cy="285" r="235" fill="#fef9c3" opacity={0.42} />
            <circle cx="540" cy="285" r="115" fill="#fffbeb" opacity={0.72} />
          </>
        )}

        {(isBlast || isFleeing) && (
          <path
            d="M310 -60 C330 20 355 55 348 100 L318 158 L382 285 M790 -40 C770 30 745 70 752 115 L784 175 L720 300"
            fill="none"
            stroke="#fef08a"
            strokeWidth={isBlast ? 3.5 : 2.2}
            opacity={isBlast ? 0.75 : 0.42}
          />
        )}

        {[
          { cx: 120 + slowDrift * 0.16, cy: 155, s: 1.18 },
          { cx: 510 + slowDrift * 0.09, cy: 102, s: 0.96 },
          { cx: 870 + slowDrift * 0.13, cy: 168, s: 1.12 },
        ].map((cl, idx) => (
          <g key={idx} transform={`translate(${cl.cx} ${cl.cy}) scale(${cl.s})`}>
            <path
              d="M-150 22 C-164 -8 -120 -30 -84 -18 C-66 -50 -12 -56 22 -34 C58 -54 116 -36 128 -6 C162 -2 174 26 142 36 L-136 36 Z"
              fill={isRadiant ? "#fef3c7" : isAsh ? "#3f3f46" : "#451a03"}
              opacity={isRadiant ? 0.72 : 0.6}
            />
            <path
              d="M-128 32 Q0 42 134 32"
              fill="none"
              stroke={isRadiant ? "#fde68a" : isAsh ? "#71717a" : "#f59e0b"}
              strokeWidth={2.5}
              opacity={0.48}
            />
          </g>
        ))}

        {/* Off-screen continuity: distant birds crossing the sky */}
        {[0, 1, 2].map((b) => {
          const bx = ((b * 280 + now * 68) % 1400) - 160;
          const by = 235 + b * 22 + Math.sin(now * 4 + b) * 6;
          const flap = Math.sin(now * 9 + b * 1.4) * 5;
          return (
            <path
              key={b}
              d={`M${bx - 9} ${by + flap} Q${bx - 4} ${by - 4} ${bx} ${by} Q${bx + 4} ${by - 4} ${bx + 9} ${by + flap}`}
              fill="none"
              stroke={isRadiant ? "#78350f" : "#1c100b"}
              strokeWidth={2}
              opacity={0.65}
            />
          );
        })}
      </g>

      {/* Plane 2 (layer 0.2): Craggy, faceted mountain massifs that smoothly turn to dust on Al-Sakhkhah */}
      <g transform={layer(0.2)}>
        <g
          transform={`translate(0 ${(isBlast || isFleeing ? dustProg * 95 : 0).toFixed(1)})`}
          opacity={isBlast || isFleeing ? 1 - dustProg * 0.68 : 0.88}
        >
          {/* Main jagged massif silhouette */}
          <path
            d="M-540 725 L-410 565 L-330 605 L-225 435 L-135 530 L-35 395 L65 510 L175 355 L285 495 L385 375 L485 485 L595 340 L710 480 L820 365 L930 500 L1045 385 L1170 515 L1295 405 L1430 535 L1590 465 L1590 1240 L-540 1240 Z"
            fill={`url(#ab-far-${uid})`}
          />
          {/* Deep shadow faces on right slopes of each peak */}
          <path
            d="M-225 435 L-135 530 L-175 680 L-235 680 Z M-35 395 L65 510 L20 680 L-45 680 Z M175 355 L285 495 L225 690 L165 690 Z M595 340 L710 480 L655 690 L585 690 Z M820 365 L930 500 L875 690 L810 690 Z M1045 385 L1170 515 L1115 690 L1040 690 Z"
            fill="#0b0807"
            opacity={0.42}
          />
          {/* Sunlit / rim-lit left ridge edges & vertical rock crevices */}
          <path
            d="M-330 605 L-225 435 M-135 530 L-35 395 M65 510 L175 355 M485 485 L595 340 M710 480 L820 365 M930 500 L1045 385"
            fill="none"
            stroke={isRadiant ? "#fef08a" : isAsh ? "#ef4444" : "#f59e0b"}
            strokeWidth={3}
            strokeLinecap="round"
            opacity={isAsh ? 0.35 : 0.52}
          />
          {/* Mineral strata & scree lines across mountain faces */}
          <path
            d="M115 475 L235 462 M545 450 L665 440 M775 460 L885 448 M-180 540 L-75 528"
            fill="none"
            stroke={isRadiant ? "#fde68a" : isAsh ? "#52525b" : "#92400e"}
            strokeWidth={2}
            opacity={0.48}
          />
        </g>

        {/* Smooth billowing dust plumes rising as mountains disintegrate (world.ruin) */}
        {(isBlast || isFleeing) && dustProg > 0.04 && (
          <g opacity={Math.min(0.85, dustProg * 0.95)}>
            {[
              { x: 140, y: 540 - dustProg * 65, rx: 140 + dustProg * 90, ry: 48 + dustProg * 30 },
              { x: 460, y: 510 - dustProg * 80, rx: 185 + dustProg * 110, ry: 55 + dustProg * 35 },
              { x: 820, y: 530 - dustProg * 70, rx: 165 + dustProg * 95, ry: 52 + dustProg * 32 },
            ].map((pl, idx) => (
              <ellipse
                key={idx}
                cx={pl.x + Math.sin(now * 1.6 + idx) * 14}
                cy={pl.y}
                rx={pl.rx}
                ry={pl.ry}
                fill="#78350f"
                opacity={0.42}
              />
            ))}
          </g>
        )}
      </g>

      {/* Plane 3 (layer 0.4): Mid-far stratified cliffs, talus slopes, ruins & distant silhouettes */}
      <g transform={layer(0.4)}>
        <path
          d="M-540 795 C-380 710 -285 635 -175 635 C-110 635 -55 715 25 695 C105 675 155 595 245 602 C325 608 375 708 465 668 C545 632 615 722 695 695 C775 668 825 588 915 598 C995 608 1045 698 1135 648 C1225 598 1345 648 1590 770 L1590 1240 L-540 1240 Z"
          fill={`url(#ab-cliff-${uid})`}
          opacity={0.92}
        />
        <path
          d="M-540 795 C-380 710 -285 635 -175 635 C-110 635 -55 715 25 695 C105 675 155 595 245 602 C325 608 375 708 465 668 C545 632 615 722 695 695 C775 668 825 588 915 598 C995 608 1045 698 1135 648 C1225 598 1345 648 1590 770 L1590 1240 L-540 1240 Z"
          fill="#000000"
          filter={`url(#ab-grain-${uid})`}
          opacity={0.18}
        />
        {[0, 1, 2].map((s) => (
          <path
            key={s}
            d={`M-255 ${670 + s * 22} Q-190 ${664 + s * 22} -130 ${672 + s * 22} M135 ${636 + s * 22} Q195 ${628 + s * 22} 265 ${638 + s * 22} M775 ${630 + s * 22} Q845 ${622 + s * 22} 915 ${632 + s * 22}`}
            fill="none"
            stroke={isRadiant ? "#22c55e" : isAsh ? "#52525b" : "#92400e"}
            strokeWidth={2.2}
            opacity={0.55 - s * 0.12}
          />
        ))}
        <path
          d="M245 602 C295 635 320 690 345 735 L265 765 C245 710 230 650 245 602 Z M915 598 C965 630 985 685 1010 730 L930 760 C910 705 895 645 915 598 Z"
          fill="#09090b"
          opacity={0.48}
        />
        {!isRadiant && (
          <path
            d="M155 604 L155 550 L146 550 L146 538 L158 538 L158 544 L168 544 L168 538 L180 538 L180 550 L172 550 L172 604 Z"
            fill={isAsh ? "#18181b" : "#241108"}
            opacity={0.85}
          />
        )}
        {isRadiant && (
          <g>
            <GoodPalmTree x={210} y={760} scale={0.78} pal={pal} t={now} />
            <GoodPalmTree x={880} y={755} scale={0.82} pal={pal} t={now} />
          </g>
        )}
        {isAsh && (
          <g>
            {/* Hellfire horizon glow from below + crumbling worldly palace pillars */}
            <ellipse cx="540" cy="790" rx="520" ry="95" fill="#991b1b" opacity={0.34} />
            {/* Shattered left & right palace columns with hot red-orange rim light */}
            <path
              d="M150 760 L158 585 L198 595 L190 760 Z M142 585 L206 595 L202 572 L146 565 Z"
              fill="#18181b"
              stroke="#dc2626"
              strokeWidth={2}
            />
            <path
              d="M895 760 L885 570 L928 560 L936 760 Z M878 570 L935 558 L930 538 L880 548 Z"
              fill="#18181b"
              stroke="#dc2626"
              strokeWidth={2}
            />
            {/* Fallen broken column segments */}
            <path
              d="M225 745 L295 725 L302 752 L232 768 Z M775 748 L845 732 L850 758 L780 770 Z"
              fill="#27272a"
              stroke="#52525b"
              strokeWidth={1.8}
            />
          </g>
        )}
      </g>

      {/* Plane 4 (layer 0.68): Rolling dunes / lush hills + far-tier fleeing figures */}
      <g transform={layer(0.68)}>
        <path
          d="M-540 825 C-280 765 -55 795 165 820 C395 846 635 772 895 804 C1135 832 1365 782 1590 815 L1590 1220 L-540 1220 Z"
          fill={`url(#ab-dune-${uid})`}
          opacity={0.88}
        />
        <path
          d="M-240 788 C-80 775 65 802 180 820 M560 792 C715 778 835 794 940 808"
          fill="none"
          stroke={isRadiant ? "#4ade80" : isAsh ? "#52525b" : "#d97706"}
          strokeWidth={2.4}
          opacity={0.45}
        />
        {isFleeing && (
          <g opacity={0.5}>
            {[-40, 320, 740, 990].map((fx, idx) => (
              <g
                key={idx}
                transform={`translate(${fx + (idx % 2 === 0 ? -slowDrift * 0.06 : slowDrift * 0.06)} 796) scale(0.32)`}
              >
                <circle cx="0" cy="-120" r="18" fill="#1c100b" />
                <path d="M-22 -95 C-18 -55 -24 -25 -28 0 L28 0 C24 -25 18 -55 22 -95 Z" fill="#1c100b" />
              </g>
            ))}
          </g>
        )}
      </g>

      {/* Diagonal volumetric light shafts crossing multiple planes */}
      {isRadiant && (
        <path
          d="M350 90 L730 90 L980 940 L100 940 Z"
          fill="#fef08a"
          opacity={0.14}
        />
      )}

      {/* Plane 5 (layer 1.0): Textured ground plane with procedural grain, cloud shadow, persistent cracks & props */}
      <g transform={layer(1.0)}>
        <path
          d="M-540 855 Q540 826 1620 855 L1620 1350 L-540 1350 Z"
          fill={`url(#ab-ground-${uid})`}
          stroke="#1c1917"
          strokeWidth={3}
        />
        {/* Procedural grain overlay bounded to the ground slab */}
        <path
          d="M-540 855 Q540 826 1620 855 L1620 1350 L-540 1350 Z"
          fill="#000000"
          filter={`url(#ab-grain-${uid})`}
          opacity={0.22}
        />

        {/* Directional cloud shadow sweeping across ground */}
        <ellipse
          cx={cloudShadowX}
          cy="905"
          rx="220"
          ry="28"
          fill="#090605"
          opacity={0.14}
        />

        {/* Converging perspective ground lines & wind ripples */}
        {[-120, 180, 440, 720, 980].map((gx, idx) => (
          <path
            key={idx}
            d={`M${gx} 855 L${540 + (gx - 540) * 1.45} 1020`}
            stroke={isRadiant ? "#14532d" : isAsh ? "#18181b" : "#451a03"}
            strokeWidth={2}
            opacity={0.28}
          />
        ))}
        {[-90, 160, 460, 760].map((sx, idx) => (
          <path
            key={idx}
            d={`M${sx} ${902 + (idx % 2) * 18} C${sx + 45} ${892 + (idx % 2) * 12} ${sx + 95} ${892 + (idx % 2) * 12} ${sx + 140} ${906 + (idx % 2) * 16}`}
            fill="none"
            stroke={isRadiant ? "#4ade80" : isAsh ? "#52525b" : "#451a03"}
            strokeWidth={2.5}
            opacity={0.55}
          />
        ))}

        {/* Persistent world memory: seismic fractures from Al-Sakhkhah remain visible in fleeing-plain */}
        {(isBlast || isFleeing || isAsh) && (
          <g>
            <ellipse cx="145" cy="877" rx="42" ry="11" fill="#090605" opacity={0.35} />
            <path d="M108 875 C112 852 135 846 162 852 C178 856 184 872 178 878 Z" fill={isAsh ? "#27272a" : "#451a03"} />
            <ellipse cx="935" cy="880" rx="48" ry="12" fill="#090605" opacity={0.35} />
            <path d="M892 878 C898 852 928 845 958 852 C974 858 980 874 974 880 Z" fill={isAsh ? "#27272a" : "#451a03"} />
            {[-80, 220, 520, 820].map((fx, idx) => (
              <path
                key={idx}
                d={`M${fx} 900 L${fx + 45} 885 L${fx + 95} 905`}
                fill="none"
                stroke={isBlast ? "#ef4444" : isAsh ? "#dc2626" : "#7c2d12"}
                strokeWidth={2.8}
                opacity={isBlast ? 0.85 : 0.65}
              />
            ))}
          </g>
        )}

        {isFleeing && (
          <g>
            <ClayJars x={190} y={882} scale={0.85} pal={pal} t={now} />
            <FlameBrazier x={895} y={878} scale={0.85} pal={pal} t={now} />
          </g>
        )}

        {isRadiant && (
          <g>
            <DesertVegetation x={260} y={872} scale={0.82} pal={pal} t={now} />
            <DesertVegetation x={820} y={872} scale={0.85} pal={pal} t={now} />
            {[
              [340, 882],
              [470, 895],
              [620, 890],
              [740, 880],
            ].map(([fx, fy], idx) => (
              <circle
                key={idx}
                cx={fx}
                cy={fy}
                r="4.5"
                fill={idx % 2 === 0 ? "#fde047" : "#f472b6"}
                opacity={0.9}
              />
            ))}
          </g>
        )}

        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const mx = ((i * 195 + now * 44) % 1280) - 100;
          const my = 470 + (i % 4) * 95 + Math.sin(now * 2.3 + i) * 18;
          return (
            <circle
              key={i}
              cx={mx}
              cy={my}
              r={2.5 + (i % 2)}
              fill={isRadiant ? "#fef08a" : isAsh ? "#a1a1aa" : "#fdba74"}
              opacity={0.62}
            />
          );
        })}
      </g>
    </g>
  );
};

export const AbasaBlastPlainSet: SceneSetComponent = (props) => (
  <AbasaBaseSet {...props} mode="blast-plain" />
);
AbasaBlastPlainSet.hasForeground = true;

export const AbasaFleeingPlainSet: SceneSetComponent = (props) => (
  <AbasaBaseSet {...props} mode="fleeing-plain" />
);
AbasaFleeingPlainSet.hasForeground = true;

export const AbasaRadiantFacesSet: SceneSetComponent = (props) => (
  <AbasaBaseSet {...props} mode="radiant-faces" />
);
AbasaRadiantFacesSet.hasForeground = true;

export const AbasaAshFacesSet: SceneSetComponent = (props) => (
  <AbasaBaseSet {...props} mode="ash-faces" />
);
AbasaAshFacesSet.hasForeground = true;
