import { OliveTree } from "../props/oliveTree";
import { GoodPalmTree } from "../props/goodPalmTree";
import { HangingLantern } from "../props/hangingLantern";
import { ClayJars } from "../props/clayJars";
import { Column } from "../props/column";
import type { SceneSetComponent, SceneSetProps } from "./types";

type MaryamMode = "courtyard" | "miracle";

const MaryamBaseSet = ({
  mode,
  pal,
  now,
  uid,
  layer,
  pass = "bg",
}: SceneSetProps & { mode: MaryamMode }) => {
  const drift = (now * 16) % 1600;
  const pulse = 0.8 + 0.2 * Math.sin(now * 3.8);

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.26)}>
          <path
            d="M-320 -180 L-75 -180 C-130 160 -200 560 -230 1240 L-340 1240 Z"
            fill={mode === "miracle" ? "#0b191e" : "#24160e"}
            opacity={0.78}
          />
          <path
            d="M1155 -180 L1420 -180 L1420 1240 L1290 1240 C1260 560 1200 160 1155 -180 Z"
            fill={mode === "miracle" ? "#0b191e" : "#24160e"}
            opacity={0.78}
          />
          <OliveTree x={-85} y={935} scale={1.12} pal={pal} t={now} />
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`mc-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={mode === "miracle" ? "#0c2d3a" : "#1e3a5f"} />
          <stop offset="58%" stopColor={mode === "miracle" ? "#115e59" : "#d97706"} />
          <stop offset="100%" stopColor={mode === "miracle" ? "#fde68a" : "#f59e0b"} />
        </linearGradient>
        <linearGradient id={`mc-ray-${uid}`} x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity={0.55 * pulse} />
          <stop offset="60%" stopColor="#fde047" stopOpacity={0.22 * pulse} />
          <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
        </linearGradient>
      </defs>

      {/* Distant sky, clouds & Jerusalem hills */}
      <g transform={layer(0.14)}>
        <rect x="-480" y="-280" width="2040" height="1560" fill={`url(#mc-sky-${uid})`} />
        <ellipse cx={280 + drift * 0.14} cy={175} rx={155} ry={34} fill="#ffffff" opacity={0.32} />
        <ellipse cx={780 + drift * 0.1} cy={140} rx={120} ry={26} fill="#ffffff" opacity={0.28} />
        <path
          d="M-480 650 Q-140 530 220 620 T880 570 T1560 640 L1560 1200 L-480 1200 Z"
          fill={mode === "miracle" ? "#0f2930" : "#78350f"}
          opacity={0.62}
        />
      </g>

      {/* Sandstone Jerusalem colonnade & arched sanctuary wall */}
      <g transform={layer(0.45)}>
        <rect
          x="-420"
          y="330"
          width="1920"
          height="520"
          fill={mode === "miracle" ? "#1e293b" : "#92400e"}
          opacity={0.86}
        />
        {[-120, 160, 440, 720, 1000].map((ax, i) => (
          <path
            key={i}
            d={`M${ax} 820 L${ax} 475 Q${ax + 100} 355 ${ax + 200} 475 L${ax + 200} 820 Z`}
            fill={mode === "miracle" ? "#0f172a" : "#451a03"}
            stroke={mode === "miracle" ? "#fbbf24" : "#d97706"}
            strokeWidth={3.5}
            opacity={0.88}
          />
        ))}
        <GoodPalmTree x={960} y={795} scale={0.88} pal={pal} t={now} />
        <OliveTree x={135} y={810} scale={0.85} pal={pal} t={now} />
      </g>

      {/* Midground columns, lanterns, clay amphorae, and miracle light shafts */}
      <g transform={layer(0.78)}>
        <Column x={185} y={825} scale={0.9} pal={pal} t={now} />
        <Column x={900} y={825} scale={0.9} pal={pal} t={now} />
        <HangingLantern x={270} y={335} scale={0.88} pal={pal} t={now} />
        <HangingLantern x={810} y={335} scale={0.88} pal={pal} t={now} />
        <ClayJars x={140} y={828} scale={0.86} pal={pal} t={now} />

        {mode === "miracle" && (
          <g>
            {/* Volumetric golden-emerald miracle beam descending onto Maryam & infant Isa */}
            <polygon points="180,-220 480,-220 560,860 120,860" fill={`url(#mc-ray-${uid})`} />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <circle
                key={i}
                cx={230 + i * 52}
                cy={260 + ((i * 85 + now * 30) % 520)}
                r={3}
                fill="#fef9c3"
                opacity={0.65}
              />
            ))}
          </g>
        )}
      </g>

      {/* Stone courtyard floor extending past reels-safe card */}
      <g transform={layer(1)}>
        <rect
          x="-460"
          y="815"
          width="2000"
          height="520"
          fill={mode === "miracle" ? "#1e293b" : "#78350f"}
        />
        <line
          x1="-460"
          y1="815"
          x2="1540"
          y2="815"
          stroke={mode === "miracle" ? "#fbbf24" : "#b45309"}
          strokeWidth={3}
        />
        {[-220, 0, 220, 440, 660, 880, 1100].map((fx, i) => (
          <line
            key={i}
            x1={fx}
            y1={815}
            x2={fx - 80}
            y2={1250}
            stroke="#0f172a"
            strokeWidth={2}
            opacity={0.35}
          />
        ))}
      </g>
    </g>
  );
};

export const JerusalemSanctuaryCourtyardSet: SceneSetComponent = (p) => (
  <MaryamBaseSet {...p} mode="courtyard" />
);
export const MiracleNoorCourtyardSet: SceneSetComponent = (p) => (
  <MaryamBaseSet {...p} mode="miracle" />
);
