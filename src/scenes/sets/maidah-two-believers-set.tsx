import { BedouinTent } from "../props/bedouinTent";
import { GoodPalmTree } from "../props/goodPalmTree";
import { ClayJars } from "../props/clayJars";
import { FlameBrazier } from "../props/flameBrazier";
import { Camel } from "../props/camel";
import { FortifiedCityGateProp } from "../props/MaidahStoryProps";
import type { SceneSetComponent, SceneSetProps } from "./types";

type MaidahMode = "courage" | "defiance";

const MaidahBaseSet = ({
  mode,
  pal,
  now,
  uid,
  layer,
  pass = "bg",
}: SceneSetProps & { mode: MaidahMode }) => {
  const drift = (now * 18) % 1600;
  const isDefiance = mode === "defiance";

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.26)}>
          <path
            d="M-340 920 C-210 835 -60 855 85 935 L85 1280 L-340 1280 Z"
            fill={isDefiance ? "#1c120d" : "#451a03"}
            opacity={0.85}
          />
          <path
            d="M995 935 C1130 845 1270 835 1420 920 L1420 1280 L995 1280 Z"
            fill={isDefiance ? "#1c120d" : "#451a03"}
            opacity={0.85}
          />
          <GoodPalmTree x={-95} y={960} scale={1.15} pal={pal} t={now} />
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`mc-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isDefiance ? "#1e1b2e" : "#0284c7"} />
          <stop offset="56%" stopColor={isDefiance ? "#78350f" : "#fde68a"} />
          <stop offset="100%" stopColor={isDefiance ? "#9a3412" : "#f59e0b"} />
        </linearGradient>
        <linearGradient id={`mc-mtn-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isDefiance ? "#3b2318" : "#92400e"} />
          <stop offset="100%" stopColor={isDefiance ? "#1c100b" : "#5c3309"} />
        </linearGradient>
      </defs>

      {/* Sky with multi-puff painterly clouds & distant stratified Sinai mountains */}
      <g transform={layer(0.14)}>
        <rect x="-480" y="-280" width="2040" height="1560" fill={`url(#mc-sky-${uid})`} />
        {!isDefiance && <circle cx="885" cy="195" r="78" fill="#fef9c3" opacity={0.88} />}

        {/* Multi-puff painterly clouds */}
        {[
          { cx: 210 + drift * 0.16, cy: 155, s: 1.05 },
          { cx: 690 + drift * 0.11, cy: 125, s: 0.88 },
        ].map((cl, idx) => (
          <g key={idx} transform={`translate(${cl.cx} ${cl.cy}) scale(${cl.s})`}>
            <path
              d="M-130 18 C-145 -6 -108 -24 -76 -16 C-62 -44 -14 -50 18 -30 C50 -48 102 -32 112 -6 C144 -2 156 22 128 32 L-118 32 Z"
              fill={isDefiance ? "#334155" : "#fffbeb"}
              opacity={isDefiance ? 0.55 : 0.45}
            />
          </g>
        ))}

        {/* Distant jagged Sinai ridges with crevices & sunlit faces */}
        <path
          d="M-480 650 L-260 510 L-95 570 L65 455 L235 555 L415 475 L585 575 L760 445 L935 545 L1120 480 L1560 610 L1560 1200 L-480 1200 Z"
          fill={`url(#mc-mtn-${uid})`}
          opacity={0.72}
        />
        <path
          d="M65 455 L88 545 L45 620 M415 475 L435 550 L395 625 M760 445 L785 535 L735 615"
          fill="none"
          stroke="#271303"
          strokeWidth={2.5}
          opacity={0.5}
        />
      </g>

      {/* Mid-distant ridge & Fortified City Gate of the Holy Land */}
      <g transform={layer(0.45)}>
        <path
          d="M-480 730 Q-120 645 260 715 T880 675 T1560 725 L1560 1240 L-480 1240 Z"
          fill={isDefiance ? "#2c1a12" : "#78350f"}
        />
        <FortifiedCityGateProp x={820} y={712} scale={0.72} pal={pal} t={now} />
        {/* Receding desert trail leading from the distant gate toward foreground */}
        <path
          d="M820 712 C690 735 510 765 360 820 L480 820 C590 770 720 740 850 712 Z"
          fill={isDefiance ? "#452818" : "#d97706"}
          opacity={0.45}
        />
        <Camel x={150} y={740} scale={0.55} pal={pal} t={now} />
        <GoodPalmTree x={965} y={770} scale={0.84} pal={pal} t={now} />
      </g>

      {/* Midground Sinai encampment: Bedouin tents, braziers, clay jars, boulders */}
      <g transform={layer(0.78)}>
        <BedouinTent x={135} y={820} scale={0.85} pal={pal} t={now} />
        <ClayJars x={260} y={825} scale={0.85} pal={pal} t={now} />
        <FlameBrazier x={520} y={825} scale={0.82} pal={pal} t={now} />
        {/* Stratified desert boulder with sunlit facet & crevice */}
        <g transform="translate(930 822)">
          <path
            d="M-65 0 C-55 -37 -25 -62 2 -64 C25 -66 42 -42 65 0 Z"
            fill="#5c3309"
            stroke="#271303"
            strokeWidth={2.5}
          />
          <path d="M2 -64 L-12 -30 L-48 -12" fill="none" stroke="#271303" strokeWidth={2} />
          <path d="M2 -64 L-32 -36 L-12 -30 Z" fill="#92400e" opacity={0.5} />
        </g>
      </g>

      {/* Hero foreground desert sand floor extending below reels-safe card */}
      <g transform={layer(1)}>
        <rect
          x="-460"
          y="815"
          width="2000"
          height="520"
          fill={isDefiance ? "#3b2314" : "#b45309"}
        />
        <path
          d="M-460 865 Q180 835 540 872 T1540 850 L1540 1330 L-460 1330 Z"
          fill={isDefiance ? "#2c1a0e" : "#92400e"}
        />
        {[120, 310, 485, 670, 860, 1020].map((px, i) => (
          <ellipse
            key={i}
            cx={px}
            cy={848 + (i % 3) * 16}
            rx={9 + (i % 2) * 4}
            ry={3.5}
            fill="#271303"
            opacity={0.38}
          />
        ))}
      </g>
    </g>
  );
};

export const SinaiCampCityGateSet: SceneSetComponent = (p) => (
  <MaidahBaseSet {...p} mode="courage" />
);
export const SinaiTwilightDefianceSet: SceneSetComponent = (p) => (
  <MaidahBaseSet {...p} mode="defiance" />
);
