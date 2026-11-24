import { ClayJars } from "../props/clayJars";
import { DesertVegetation } from "../props/desertVegetation";
import type { SceneSetComponent, SceneSetProps } from "./types";

type QamarMode =
  | "nuh-dua"
  | "heaven-gates"
  | "earth-springs"
  | "deluge-ark";

/**
 * Colossal multi-deck wooden Ark of Prophet Nuh (فُلْكٌ مَّشْحُونٌ) built from
 * heavy timber planks, structural ribs, upper deckhouse, and twin storm masts.
 */
const MassiveArkStructure = ({
  x,
  y,
  scale,
  now,
  uid,
}: {
  x: number;
  y: number;
  scale: number;
  now: number;
  uid: string;
}) => {
  const billow = Math.sin(now * 3.1) * 14;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <defs>
        <linearGradient id={`ark-hull-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7c4a21" />
          <stop offset="50%" stopColor="#5c3310" />
          <stop offset="100%" stopColor="#2e1806" />
        </linearGradient>
        <linearGradient id={`ark-sail-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="65%" stopColor="#e7d3b0" />
          <stop offset="100%" stopColor="#bfa074" />
        </linearGradient>
      </defs>

      {/* Twin tall timber masts & rigging */}
      {[-120, 95].map((mx, idx) => (
        <g key={idx}>
          <rect x={mx - 7} y="-340" width="14" height="240" fill="#3b1f09" stroke="#1a0d04" strokeWidth={2.5} />
          <rect x={mx - 85} y="-295" width="170" height="10" rx="3" fill="#4a280d" />
          {/* Billowing storm sail */}
          <path
            d={`M${mx - 78} -285 Q${mx + billow} -220 ${mx - 72} -145 L${mx + 78} -145 Q${mx + 85 + billow} -220 ${mx + 78} -285 Z`}
            fill={`url(#ark-sail-${uid})`}
            stroke="#5c3310"
            strokeWidth={2.5}
          />
          <line x1={mx} y1="-335" x2={mx - 150} y2="-100" stroke="#92400e" strokeWidth={2.2} opacity={0.8} />
          <line x1={mx} y1="-335" x2={mx + 150} y2="-100" stroke="#92400e" strokeWidth={2.2} opacity={0.8} />
        </g>
      ))}

      {/* Upper timber cabin / deckhouse */}
      <rect
        x="-185"
        y="-145"
        width="165"
        height="68"
        rx="4"
        fill="#5c3310"
        stroke="#1a0d04"
        strokeWidth={3}
      />
      {/* Warm lantern portholes */}
      {[-145, -102, -58].map((px, idx) => (
        <circle key={idx} cx={px} cy="-112" r="9" fill="#fef08a" stroke="#3b1f09" strokeWidth={2.5} />
      ))}

      {/* Upper deck promenade & wooden safety railing (Nuh stands behind/on this deck) */}
      <rect x="-250" y="-82" width="510" height="14" fill="#854d1e" stroke="#1a0d04" strokeWidth={2.5} />
      <line x1="-245" y1="-102" x2="255" y2="-102" stroke="#b45309" strokeWidth={4} />
      {[-220, -140, -60, 20, 100, 180, 245].map((rx, idx) => (
        <line key={idx} x1={rx} y1="-102" x2={rx} y2="-82" stroke="#5c3310" strokeWidth={3.5} />
      ))}

      {/* Colossal sweeping timber hull */}
      <path
        d="M-345 -115 C-315 -65 -270 -50 -250 -70 L255 -70 C285 -50 325 -75 365 -130 C320 -10 265 48 185 68 L-195 68 C-275 48 -320 -10 -345 -115 Z"
        fill={`url(#ark-hull-${uid})`}
        stroke="#1a0d04"
        strokeWidth={4}
      />
      {/* Horizontal plank seams & heavy vertical structural ribs */}
      {[-42, -14, 16, 42].map((py, idx) => (
        <path
          key={idx}
          d={`M${-285 + idx * 18} ${py} Q0 ${py + 12} ${295 - idx * 18} ${py}`}
          fill="none"
          stroke="#241105"
          strokeWidth={2.6}
          opacity={0.75}
        />
      ))}
    </g>
  );
};

const QamarBaseSet = ({
  mode,
  pal,
  world,
  now,
  uid,
  layer,
  pass = "bg",
}: SceneSetProps & { mode: QamarMode }) => {
  const slowDrift = (now * 14) % 1600;
  const medSway = Math.sin(now * 2.1);
  const waveHeave = Math.sin(now * 2.4) * 12;
  const isDua = mode === "nuh-dua";
  const isGates = mode === "heaven-gates";
  const isSprings = mode === "earth-springs";
  const isDeluge = mode === "deluge-ark";

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.32)}>
          <path
            d="M-400 940 C-265 845 -135 830 -10 895 C45 924 78 958 102 990 L102 1310 L-400 1310 Z"
            fill={isDeluge ? "#082f49" : "#0f172a"}
            opacity={0.94}
          />
          <path
            d="M982 990 C1028 930 1110 855 1245 840 C1335 832 1410 885 1475 940 L1475 1310 L982 1310 Z"
            fill={isDeluge ? "#082f49" : "#0f172a"}
            opacity={0.94}
          />
          <path
            d={`M-85 935 Q${-60 + medSway * 8} 865 -38 925 M1065 935 Q${1090 + medSway * 8} 865 1112 930`}
            fill="none"
            stroke="#334155"
            strokeWidth={4.5}
            strokeLinecap="round"
            opacity={0.85}
          />
          {[0, 1].map((i) => {
            const sx = ((i * 620 + now * 85) % 1440) - 180;
            const sy = 740 + i * 95 + Math.sin(now * 1.8 + i) * 14;
            return (
              <ellipse
                key={i}
                cx={sx}
                cy={sy}
                rx={140 + i * 35}
                ry={22 + i * 6}
                fill="#bae6fd"
                opacity={isDua ? 0.1 : 0.22}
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
        <linearGradient id={`qm-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#090d16" />
          <stop offset="52%" stopColor={isDeluge ? "#0c4a6e" : "#1e293b"} />
          <stop offset="100%" stopColor={isDua ? "#334155" : "#0284c7"} />
        </linearGradient>
        <linearGradient id={`qm-mtn-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <linearGradient id={`qm-cliff-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#090d16" />
        </linearGradient>
        <linearGradient id={`qm-ground-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isDeluge || isSprings ? "#0369a1" : isGates ? "#0c4a6e" : "#475569"} />
          <stop offset="48%" stopColor={isDeluge || isSprings ? "#0c4a6e" : "#334155"} />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
        <filter id={`qm-grain-${uid}`} x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="3" seed="28" result="noise" />
          <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.14 0" />
          <feComposite in2="SourceGraphic" operator="atop" />
        </filter>
      </defs>

      {/* Plane 1 (layer 0.09): Stormy indigo-slate night sky, stars, lightning & storm cloud banks */}
      <g transform={layer(0.09)}>
        <rect x="-540" y="-320" width="2160" height="1640" fill={`url(#qm-sky-${uid})`} />

        {isDua &&
          [
            [95, 78, 1.8],
            [260, 52, 2.4],
            [450, 108, 1.6],
            [680, 68, 2.2],
            [890, 96, 1.9],
          ].map(([sx, sy, sr], idx) => (
            <circle
              key={idx}
              cx={sx}
              cy={sy}
              r={sr}
              fill="#e0f2fe"
              opacity={0.35 + 0.35 * Math.sin(now * 2 + idx)}
            />
          ))}

        {(isGates || isSprings || isDeluge || world.lightning > 0.2) && (
          <path
            d="M280 -60 L325 95 L295 155 L365 290 M810 -50 L765 105 L798 168 L735 305"
            fill="none"
            stroke="#bae6fd"
            strokeWidth={3.2}
            opacity={0.68}
          />
        )}

        {[
          { cx: 140 + slowDrift * 0.16, cy: 155, s: 1.18 },
          { cx: 520 + slowDrift * 0.1, cy: 105, s: 0.98 },
          { cx: 880 + slowDrift * 0.14, cy: 170, s: 1.12 },
        ].map((cl, idx) => (
          <g key={idx} transform={`translate(${cl.cx} ${cl.cy}) scale(${cl.s})`}>
            <path
              d="M-150 22 C-164 -8 -120 -30 -84 -18 C-66 -50 -12 -56 22 -34 C58 -54 116 -36 128 -6 C162 -2 174 26 142 36 L-136 36 Z"
              fill="#1e293b"
              opacity={0.78}
            />
            <path
              d="M-128 32 Q0 42 134 32"
              fill="none"
              stroke="#7dd3fc"
              strokeWidth={2.2}
              opacity={0.4}
            />
          </g>
        ))}
      </g>

      {/* Plane 2 (layer 0.2): Craggy storm-lit mountain peaks */}
      <g transform={layer(0.2)}>
        <path
          d="M-540 720 L-395 545 L-295 585 L-185 415 L-90 515 L25 385 L145 500 L265 360 L375 495 L495 375 L615 490 L735 355 L855 485 L975 385 L1105 510 L1245 415 L1410 535 L1590 470 L1590 1240 L-540 1240 Z"
          fill={`url(#qm-mtn-${uid})`}
          opacity={0.84}
        />
        <path
          d="M-185 415 L-90 515 L-145 680 L-195 680 Z M265 360 L375 495 L315 690 L255 690 Z M735 355 L855 485 L795 690 L725 690 Z"
          fill="#090d16"
          opacity={0.48}
        />
        <path
          d="M-295 585 L-185 415 M145 500 L265 360 M615 490 L735 355"
          fill="none"
          stroke="#7dd3fc"
          strokeWidth={2.6}
          opacity={0.42}
        />
      </g>

      {/* Plane 3 (layer 0.42): Stratified valley cliffs */}
      <g transform={layer(0.42)}>
        <path
          d="M-540 795 C-380 710 -285 635 -175 635 C-110 635 -55 715 25 695 C105 675 155 595 245 602 C325 608 375 708 465 668 C545 632 615 722 695 695 C775 668 825 588 915 598 C995 608 1045 698 1135 648 C1225 598 1345 648 1590 770 L1590 1240 L-540 1240 Z"
          fill={`url(#qm-cliff-${uid})`}
          opacity={0.92}
        />
        <path
          d="M-540 795 C-380 710 -285 635 -175 635 C-110 635 -55 715 25 695 C105 675 155 595 245 602 C325 608 375 708 465 668 C545 632 615 722 695 695 C775 668 825 588 915 598 C995 608 1045 698 1135 648 C1225 598 1345 648 1590 770 L1590 1240 L-540 1240 Z"
          fill="#000000"
          filter={`url(#qm-grain-${uid})`}
          opacity={0.2}
        />
      </g>

      {/* Colossal Ark: under construction on land (54:10-11) or towering center-stage on the deluge (54:12b) */}
      {(isDua || isGates) && (
        <g transform={layer(0.58)}>
          <MassiveArkStructure x={760} y={795} scale={0.62} now={now} uid={uid} />
        </g>
      )}
      {isDeluge && (
        <g transform={layer(0.95)}>
          <g transform={`translate(0 ${waveHeave}) rotate(${Math.sin(now * 1.8) * 2.2} 540 800)`}>
            <MassiveArkStructure x={540} y={810} scale={1.18} now={now} uid={uid} />
          </g>
        </g>
      )}

      {/* Plane 4 (layer 0.68): Subterranean cutaway strata (54:12a) or rising ocean swells */}
      <g transform={layer(0.68)}>
        {isSprings ? (
          <g>
            <path d="M-540 835 L1590 835 L1590 1220 L-540 1220 Z" fill="#1c1917" />
            <path d="M-540 890 Q0 875 540 895 T1590 890" fill="none" stroke="#0284c7" strokeWidth={24} opacity={0.82} />
            <path d="M-540 945 Q120 930 620 950 T1590 945" fill="none" stroke="#44403c" strokeWidth={12} opacity={0.7} />
          </g>
        ) : (
          <path
            d={`M-540 825 C-280 ${770 + waveHeave * 0.4} -55 795 165 820 C395 846 635 ${772 - waveHeave * 0.4} 895 804 L1590 815 L1590 1220 L-540 1220 Z`}
            fill={isDeluge || isGates ? "#0284c7" : "#1e293b"}
            opacity={0.88}
          />
        )}
      </g>

      {/* Plane 5 (layer 1.0): Textured active stage ground / surging flood ocean */}
      <g transform={layer(1.0)}>
        <path
          d="M-540 855 Q540 826 1620 855 L1620 1350 L-540 1350 Z"
          fill={`url(#qm-ground-${uid})`}
          stroke="#090d16"
          strokeWidth={3}
        />
        <path
          d="M-540 855 Q540 826 1620 855 L1620 1350 L-540 1350 Z"
          fill="#000000"
          filter={`url(#qm-grain-${uid})`}
          opacity={0.22}
        />

        {isDua && (
          <g>
            <ClayJars x={190} y={882} scale={0.85} pal={pal} t={now} />
            <DesertVegetation x={860} y={874} scale={0.8} pal={pal} t={now} />
          </g>
        )}

        {/* Heavy storm rain streaks */}
        {Array.from({ length: isDua ? 6 : 22 }).map((_, i) => {
          const mx = ((i * 115 + now * 85) % 1360) - 140;
          const my = 380 + ((i * 65 + now * 320) % 520);
          return (
            <line
              key={i}
              x1={mx}
              y1={my}
              x2={mx - 8}
              y2={my + (isDua ? 16 : 36)}
              stroke="#bae6fd"
              strokeWidth={isDua ? 1.8 : 2.4}
              opacity={isDua ? 0.25 : 0.62}
            />
          );
        })}
      </g>
    </g>
  );
};

export const QamarNuhDuaSet: SceneSetComponent = (props) => (
  <QamarBaseSet {...props} mode="nuh-dua" />
);
QamarNuhDuaSet.hasForeground = true;

export const QamarHeavenGatesSet: SceneSetComponent = (props) => (
  <QamarBaseSet {...props} mode="heaven-gates" />
);
QamarHeavenGatesSet.hasForeground = true;

export const QamarEarthSpringsSet: SceneSetComponent = (props) => (
  <QamarBaseSet {...props} mode="earth-springs" />
);
QamarEarthSpringsSet.hasForeground = true;

export const QamarDelugeArkSet: SceneSetComponent = (props) => (
  <QamarBaseSet {...props} mode="deluge-ark" />
);
QamarDelugeArkSet.hasForeground = true;
