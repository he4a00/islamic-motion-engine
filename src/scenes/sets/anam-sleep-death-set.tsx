import { random } from "remotion";
import { OliveTree } from "../props/oliveTree";
import { GoodPalmTree } from "../props/goodPalmTree";
import { HangingLantern } from "../props/hangingLantern";
import { ClayJars } from "../props/clayJars";
import { DesertVegetation } from "../props/desertVegetation";
import type { SceneSetComponent, SceneSetProps } from "./types";

type AnamMode = "slumber" | "awakening" | "angels" | "return";

const PainterlyCloud = ({
  x,
  y,
  scale = 1,
  fill,
  opacity = 0.24,
}: {
  x: number;
  y: number;
  scale?: number;
  fill: string;
  opacity?: number;
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
    <ellipse cx={0} cy={8} rx={92} ry={22} fill={fill} opacity={0.55} />
    <ellipse cx={-38} cy={0} rx={52} ry={24} fill={fill} opacity={0.85} />
    <ellipse cx={12} cy={-8} rx={64} ry={28} fill={fill} />
    <ellipse cx={54} cy={2} rx={44} ry={20} fill={fill} opacity={0.9} />
  </g>
);

const AnamBaseSet = ({
  mode,
  pal,
  now,
  uid,
  layer,
  pass = "bg",
}: SceneSetProps & { mode: AnamMode }) => {
  const drift = (now * 14) % 1800;
  const pulse = 0.78 + 0.22 * Math.sin(now * 2.4);

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.28)}>
          {mode === "slumber" && (
            <>
              {/* Stone bedroom doorway piers framing the night chamber */}
              <path
                d="M-360 -220 L-65 -220 C-100 180 -145 580 -180 1280 L-360 1280 Z"
                fill="#070d1c"
                opacity={0.88}
              />
              <path
                d="M1145 -220 L1440 -220 L1440 1280 L1260 1280 C1225 580 1180 180 1145 -220 Z"
                fill="#070d1c"
                opacity={0.88}
              />
            </>
          )}
          {mode === "awakening" && (
            <>
              <OliveTree x={-70} y={965} scale={1.12} pal={pal} t={now} />
              <OliveTree x={1155} y={975} scale={1.1} pal={pal} t={now} />
            </>
          )}
          {mode === "angels" && (
            <>
              <path
                d="M-340 940 Q-160 855 -30 935 L25 1260 L-340 1260 Z"
                fill="#050914"
                opacity={0.9}
              />
              <path
                d="M1010 945 Q1160 865 1380 935 L1380 1260 L960 1260 Z"
                fill="#050914"
                opacity={0.9}
              />
              <DesertVegetation x={105} y={980} scale={1.1} pal={pal} t={now} />
              <DesertVegetation x={1045} y={975} scale={1.15} pal={pal} t={now} />
            </>
          )}
          {mode === "return" && (
            <>
              {Array.from({ length: 14 }).map((_, i) => {
                const px = -120 + i * 105 + Math.sin(now * 1.4 + i) * 18;
                const py = 920 - ((now * 48 + i * 75) % 880);
                return (
                  <circle
                    key={i}
                    cx={px}
                    cy={py}
                    r={2.8 + (i % 3)}
                    fill="#fef9c3"
                    opacity={0.58 * pulse}
                  />
                );
              })}
            </>
          )}
        </g>
      </g>
    );
  }

  const skyStops =
    mode === "slumber"
      ? ["#030712", "#0f172a", "#1e293b"]
      : mode === "awakening"
        ? ["#0f3f3a", "#d97706", "#fde68a"]
        : mode === "angels"
          ? ["#060b1d", "#1e3a5f", "#475569"]
          : ["#082f49", "#b45309", "#fef08a"];

  return (
    <g>
      <defs>
        <linearGradient id={`an-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyStops[0]} />
          <stop offset="56%" stopColor={skyStops[1]} />
          <stop offset="100%" stopColor={skyStops[2]} />
        </linearGradient>
        <linearGradient id={`an-beam-${uid}`} x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity={0.52 * pulse} />
          <stop offset="65%" stopColor="#fde047" stopOpacity={0.18 * pulse} />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity={0} />
        </linearGradient>
        <radialGradient id={`an-lamp-${uid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fef08a" stopOpacity={0.34 * pulse} />
          <stop offset="60%" stopColor="#f59e0b" stopOpacity={0.12 * pulse} />
          <stop offset="100%" stopColor="#78350f" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* Plane 1: Sky, stars, moon, sun & clouds */}
      <g transform={layer(0.1)}>
        <rect x="-560" y="-280" width="2200" height="1560" fill={`url(#an-sky-${uid})`} />

        {(mode === "slumber" || mode === "angels") && (
          <>
            {Array.from({ length: 36 }).map((_, i) => (
              <circle
                key={i}
                cx={-360 + random(i * 17 + 5) * 1800}
                cy={-180 + random(i * 11 + 9) * 580}
                r={1.2 + random(i * 7) * 1.9}
                fill="#f8fafc"
                opacity={0.42 + 0.44 * Math.sin(now * 1.9 + i)}
              />
            ))}
            <path
              d="M840 120 A46 46 0 1 0 885 182 A36 36 0 1 1 840 120 Z"
              fill="#e2e8f0"
              opacity={0.86}
            />
          </>
        )}

        {(mode === "awakening" || mode === "return") && (
          <>
            <circle cx={540} cy={380} r={205} fill="#fef08a" opacity={0.28 * pulse} />
            <circle cx={540} cy={380} r={120} fill="#fef9c3" opacity={0.48 * pulse} />
            <circle cx={540} cy={380} r={68} fill="#ffffff" opacity={0.78} />
          </>
        )}

        {mode === "return" && (
          /* Concentric cosmic Noor rings for the final return to Allah */
          <g opacity={0.28 * pulse}>
            <circle cx={540} cy={380} r={290} fill="none" stroke="#fef9c3" strokeWidth={2.5} />
            <circle cx={540} cy={380} r={390} fill="none" stroke="#fde047" strokeWidth={1.8} strokeDasharray="12 10" />
            <circle cx={540} cy={380} r={500} fill="none" stroke="#7dd3fc" strokeWidth={1.5} />
          </g>
        )}

        {mode !== "slumber" && (
          <>
            <PainterlyCloud
              x={200 + drift * 0.13}
              y={155}
              scale={1.1}
              fill={mode === "awakening" || mode === "return" ? "#fef3c7" : "#94a3b8"}
              opacity={mode === "angels" ? 0.16 : 0.28}
            />
            <PainterlyCloud
              x={820 + drift * 0.08}
              y={122}
              scale={0.92}
              fill={mode === "awakening" || mode === "return" ? "#fde68a" : "#cbd5e1"}
              opacity={mode === "angels" ? 0.14 : 0.24}
            />
          </>
        )}
      </g>

      {/* Plane 2: Far sculpted ridges, canyon mesas, or cosmic horizon */}
      <g transform={layer(0.22)}>
        {mode === "slumber" && (
          /* Distant moonlit palms visible outside the arched bedroom window */
          <g opacity={0.55}>
            <GoodPalmTree x={450} y={715} scale={0.62} pal={pal} t={now} />
            <GoodPalmTree x={640} y={718} scale={0.58} pal={pal} t={now} />
          </g>
        )}

        {mode === "awakening" && (
          <>
            <path
              d="M-540 645 L-210 520 L130 595 L480 510 L850 588 L1230 505 L1620 625 L1620 1100 L-540 1100 Z"
              fill="#3f6212"
              opacity={0.72}
            />
            <path
              d="M-210 520 L130 595 L480 510 L850 588 L1230 505"
              fill="none"
              stroke="#fde68a"
              strokeWidth={2.8}
              opacity={0.58}
            />
            {/* Distant flying morning birds */}
            {[0, 1, 2, 3].map((b) => {
              const bx = 260 + b * 85 + drift * 0.18;
              const by = 285 + Math.sin(now * 4 + b) * 6;
              return (
                <path
                  key={b}
                  d={`M${bx - 10} ${by + 3} Q${bx - 4} ${by - 5} ${bx} ${by} Q${bx + 4} ${by - 5} ${bx + 10} ${by + 3}`}
                  fill="none"
                  stroke="#fef3c7"
                  strokeWidth={2}
                  opacity={0.7}
                />
              );
            })}
          </>
        )}

        {mode === "angels" && (
          <>
            <path
              d="M-540 655 L-220 530 L80 605 L430 515 L810 595 L1200 510 L1620 630 L1620 1100 L-540 1100 Z"
              fill="#0b1324"
              opacity={0.86}
            />
            <path
              d="M-220 530 L80 605 L430 515 L810 595 L1200 510"
              fill="none"
              stroke="#64748b"
              strokeWidth={2.4}
              opacity={0.5}
            />
          </>
        )}

        {mode === "return" && (
          /* Translucent cosmic horizon planes instead of a plain hill */
          <>
            <path
              d="M-560 690 Q0 625 540 665 T1640 690 L1640 1100 L-560 1100 Z"
              fill="#0c4a6e"
              opacity={0.55}
            />
            <path
              d="M-560 690 Q0 625 540 665 T1640 690"
              fill="none"
              stroke="#fef08a"
              strokeWidth={2.4}
              opacity={0.5}
            />
          </>
        )}
      </g>

      {/* Plane 3: Bespoke mid-far architecture per stage */}
      <g transform={layer(0.45)}>
        {mode === "slumber" && (
          <>
            {/* Detailed stone-and-cedar night chamber wall */}
            <rect x="-480" y="210" width="2040" height="620" fill="#131c31" opacity={0.94} />
            {/* Exposed cedar ceiling beams */}
            <rect x="-480" y="195" width="2040" height="26" fill="#0f172a" stroke="#334155" strokeWidth={2} />
            {[-260, -20, 220, 460, 700, 940, 1180].map((bx, i) => (
              <rect
                key={i}
                x={bx}
                y="182"
                width={34}
                height={40}
                rx={2}
                fill="#1e293b"
                stroke="#090d1a"
                strokeWidth={2}
              />
            ))}
            {/* Stone courses */}
            {[295, 375, 455, 535, 615, 695].map((sy, i) => (
              <line
                key={i}
                x1="-480"
                y1={sy}
                x2="1560"
                y2={sy}
                stroke="#0b1120"
                strokeWidth={1.6}
                opacity={0.55}
              />
            ))}
            {/* Warm lantern glow pools */}
            <circle cx={270} cy={420} r={145} fill={`url(#an-lamp-${uid})`} />
            <circle cx={810} cy={420} r={145} fill={`url(#an-lamp-${uid})`} />
            {/* Carved arched window opening to the night sky */}
            <path
              d="M360 725 L360 440 Q540 310 720 440 L720 725 Z"
              fill="#070d1f"
              fillOpacity={0.35}
              stroke="#475569"
              strokeWidth={4.5}
            />
            {/* Draped woven curtains flanking the window */}
            <path
              d="M348 430 Q382 540 364 725 L335 725 L335 430 Z"
              fill="#1e3a5f"
              stroke="#0f172a"
              strokeWidth={2}
              opacity={0.9}
            />
            <path
              d="M732 430 Q698 540 716 725 L745 725 L745 430 Z"
              fill="#1e3a5f"
              stroke="#0f172a"
              strokeWidth={2}
              opacity={0.9}
            />
            <polygon points="410,-200 670,-200 610,850 470,850" fill={`url(#an-beam-${uid})`} />
          </>
        )}

        {mode === "awakening" && (
          <>
            {/* Sunlit sandstone courtyard parapet wall behind the garden */}
            <rect x="-460" y="645" width="2000" height="175" fill="#92400e" opacity={0.85} />
            <rect x="-460" y="635" width="2000" height="16" fill="#b45309" stroke="#451a03" strokeWidth={2} />
            {[-120, 140, 400, 660, 920].map((ax, i) => (
              <path
                key={i}
                d={`M${ax} 815 L${ax} 710 Q${ax + 65} 660 ${ax + 130} 710 L${ax + 130} 815 Z`}
                fill="#78350f"
                stroke="#451a03"
                strokeWidth={2.5}
                opacity={0.78}
              />
            ))}
            <GoodPalmTree x={165} y={805} scale={0.86} pal={pal} t={now} />
            <OliveTree x={915} y={808} scale={0.9} pal={pal} t={now} />
          </>
        )}

        {mode === "angels" && (
          <>
            <path
              d="M-500 730 Q-120 645 260 705 T960 665 T1580 735 L1580 1060 L-500 1060 Z"
              fill="#172033"
              opacity={0.82}
            />
            <polygon points="340,-240 740,-240 680,860 400,860" fill={`url(#an-beam-${uid})`} />
          </>
        )}

        {mode === "return" && (
          <>
            {/* Ascending golden light-pillars flanking the return horizon */}
            <polygon points="180,-240 290,-240 310,850 150,850" fill={`url(#an-beam-${uid})`} opacity={0.55} />
            <polygon points="790,-240 900,-240 930,850 770,850" fill={`url(#an-beam-${uid})`} opacity={0.55} />
            <polygon points="360,-240 720,-240 680,860 400,860" fill={`url(#an-beam-${uid})`} />
          </>
        )}
      </g>

      {/* Plane 4: Stage props */}
      <g transform={layer(0.78)}>
        {mode === "slumber" && (
          <>
            <HangingLantern x={270} y={335} scale={0.88} pal={pal} t={now} />
            <HangingLantern x={810} y={335} scale={0.88} pal={pal} t={now} />
            <ClayJars x={240} y={828} scale={0.84} pal={pal} t={now} />
          </>
        )}
        {mode === "awakening" && (
          <>
            <OliveTree x={215} y={824} scale={0.86} pal={pal} t={now} />
            <GoodPalmTree x={880} y={822} scale={0.9} pal={pal} t={now} />
            <ClayJars x={145} y={830} scale={0.82} pal={pal} t={now} />
          </>
        )}
        {mode === "angels" && (
          <>
            <DesertVegetation x={190} y={830} scale={0.85} pal={pal} t={now} />
            <DesertVegetation x={885} y={830} scale={0.88} pal={pal} t={now} />
          </>
        )}
      </g>

      {/* Plane 5: Bespoke perspective floor */}
      <g transform={layer(1)}>
        <rect
          x="-560"
          y="805"
          width="2200"
          height="580"
          fill={
            mode === "slumber"
              ? "#1e293b"
              : mode === "awakening"
                ? "#78350f"
                : mode === "angels"
                  ? "#172033"
                  : "#091528"
          }
        />
        {[-320, -120, 80, 280, 480, 680, 880, 1080, 1280].map((fx, i) => (
          <line
            key={i}
            x1={540 + (fx - 540) * 0.45}
            y1={805}
            x2={fx}
            y2={1320}
            stroke={mode === "awakening" ? "#92400e" : "#020617"}
            strokeWidth={2}
            opacity={0.35}
          />
        ))}
        {[835, 875, 925].map((fy, i) => (
          <line
            key={i}
            x1="-560"
            y1={fy}
            x2="1640"
            y2={fy}
            stroke={mode === "awakening" ? "#92400e" : "#020617"}
            strokeWidth={1.6}
            opacity={0.22}
          />
        ))}
        <rect x="-560" y="805" width="2200" height="24" fill="#000000" opacity={0.28} />
      </g>
    </g>
  );
};

export const AnamNightSlumberSet: SceneSetComponent = (props) => (
  <AnamBaseSet {...props} mode="slumber" />
);
export const AnamDayAwakeningSet: SceneSetComponent = (props) => (
  <AnamBaseSet {...props} mode="awakening" />
);
export const AnamGuardianAngelsSet: SceneSetComponent = (props) => (
  <AnamBaseSet {...props} mode="angels" />
);
export const AnamReturnJudgmentSet: SceneSetComponent = (props) => (
  <AnamBaseSet {...props} mode="return" />
);
