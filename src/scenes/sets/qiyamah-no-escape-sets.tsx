import { random } from "remotion";
import type { SceneSetComponent } from "./types";

/**
 * 1. Qiyamah Cosmic Eclipse & Terrors Plateau (75:7-9)
 * Deep indigo-crimson Yawm al-Qiyamah sky, volumetric rays, splitting mountain massifs,
 * distant Jahannam horizon glow and smoke, glowing tectonic fissures, and fleeing
 * resurrected silhouettes in the midground.
 */
export const QiyamahEclipseSet: SceneSetComponent = ({
  world,
  now,
  uid,
  horizon,
  layer,
  pass,
}) => {
  const wind = world.wind ?? 0.65;
  const glow = world.glow ?? 0.7;
  const shadow = world.shadow ?? 0.7;
  const fire = world.fire ?? 0.55;

  if (pass === "fg") {
    const swayL = Math.sin(now * 2.4) * (6 + wind * 10);
    const swayR = Math.sin(now * 2.4 - 0.7) * (6 + wind * 10);
    return (
      <g transform={layer(1.28)}>
        <path
          d="M -900 1350 L -900 840 Q -260 870 -35 975 Q 75 1040 150 1350 Z"
          fill="#07050a"
        />
        <g transform={`translate(-15, 905) rotate(${swayL * 0.45})`}>
          <path
            d="M -160 95 Q -35 12 95 -48 Q 145 -68 190 -58"
            fill="none"
            stroke="#140f1b"
            strokeWidth="10"
            strokeLinecap="round"
          />
          {Array.from({ length: 8 }).map((_, i) => (
            <path
              key={i}
              d={`M ${-30 + i * 28} ${8 - i * 9} Q ${-6 + i * 28} ${-26 - i * 8} ${18 + i * 28} ${-18 - i * 9}`}
              fill="none"
              stroke="#1c1426"
              strokeWidth="4"
              strokeLinecap="round"
            />
          ))}
        </g>

        <path
          d="M 2000 1350 L 2000 810 Q 1340 855 1110 970 Q 1005 1040 950 1350 Z"
          fill="#07050a"
        />
        <g transform={`translate(1070, 950) rotate(${swayR * 0.4})`}>
          <path
            d="M 150 75 Q 35 -12 -95 -46"
            fill="none"
            stroke="#140f1b"
            strokeWidth="9"
            strokeLinecap="round"
          />
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-qe-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#050611" />
          <stop offset="36%" stopColor="#1b1128" />
          <stop offset="72%" stopColor="#5c1914" />
          <stop offset="100%" stopColor="#b91c1c" />
        </linearGradient>
        <radialGradient id={`${uid}-qe-haze`} cx="50%" cy="46%" r="54%">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.38 * glow} />
          <stop offset="55%" stopColor="#991b1b" stopOpacity={0.25} />
          <stop offset="100%" stopColor="#050611" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-qe-ridgeFar`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#322342" />
          <stop offset="60%" stopColor="#181224" />
          <stop offset="100%" stopColor="#090710" />
        </linearGradient>
        <linearGradient id={`${uid}-qe-ground`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2c1814" />
          <stop offset="40%" stopColor="#170d0c" />
          <stop offset="100%" stopColor="#080506" />
        </linearGradient>
      </defs>

      {/* Plane 1: Cosmic Sky, Volumetric Rays & Storm Clouds (0.08) */}
      <g transform={layer(0.08)}>
        <rect x="-900" y="-250" width="2900" height="1250" fill={`url(#${uid}-qe-sky)`} />
        <circle cx="540" cy={horizon - 220} r="480" fill={`url(#${uid}-qe-haze)`} />

        {[-380, -190, 0, 190, 380].map((dx, i) => (
          <polygon
            key={i}
            points={`${540 + dx * 0.2},${horizon - 280} ${540 + dx * 1.4},${horizon + 60} ${540 + dx * 1.9},${horizon + 60}`}
            fill="#fbbf24"
            opacity={0.045 * glow}
          />
        ))}

        {Array.from({ length: 52 }).map((_, i) => {
          const sx = -820 + random(`${uid}-qesx-${i}`) * 2700;
          const sy = -220 + random(`${uid}-qesy-${i}`) * 520;
          const tw = Math.max(0.1, 0.5 - shadow * 0.24 + Math.sin(now * 2.2 + i) * 0.16);
          return <circle key={i} cx={sx} cy={sy} r={1.3 + (i % 3) * 0.6} fill="#fde68a" opacity={tw} />;
        })}

        {Array.from({ length: 7 }).map((_, i) => {
          const cx = -500 + ((i * 460 + now * (12 + i * 3)) % 2800);
          const cy = 20 + (i % 4) * 82;
          return (
            <g key={i} transform={`translate(${cx}, ${cy})`} opacity="0.52">
              <ellipse cx="0" cy="0" rx="250" ry="26" fill="#1e132b" />
              <ellipse cx="-75" cy="-12" rx="135" ry="20" fill="#321b40" />
              <path d="M -185 12 Q 0 22 185 12" fill="none" stroke="#ea580c" strokeWidth="2.2" opacity="0.48" />
            </g>
          );
        })}
      </g>

      {/* Plane 2: Splitting Basalt Massifs & Distant Jahannam Horizon Glow (0.20) */}
      <g transform={layer(0.2)}>
        <path
          d={`M -900 ${horizon + 120} L -720 ${horizon - 140} L -450 ${horizon - 65} L -190 ${horizon - 185} L 120 ${horizon - 78} L 390 ${horizon - 170} L 690 ${horizon - 92} L 980 ${horizon - 195} L 1290 ${horizon - 82} L 1620 ${horizon - 155} L 2000 ${horizon + 120} Z`}
          fill={`url(#${uid}-qe-ridgeFar)`}
        />
        {[
          [-190, -185, -135],
          [390, -170, 445],
          [980, -195, 920],
        ].map(([px, py, bx], i) => (
          <polygon
            key={i}
            points={`${px},${horizon + py} ${bx},${horizon + 35} ${px + 130},${horizon + 45}`}
            fill="#0d0914"
            opacity="0.55"
          />
        ))}
        {/* Glowing cracks & rising smoke plumes from splitting mountains */}
        {[-190, 390, 980].map((mx, i) => (
          <path
            key={i}
            d={`M ${mx} ${horizon - 175} L ${mx - 12} ${horizon - 110} L ${mx + 10} ${horizon - 65}`}
            fill="none"
            stroke="#ea580c"
            strokeWidth="2.6"
            opacity={0.45 + fire * 0.4}
          />
        ))}
        <path
          d={`M -720 ${horizon - 140} L -450 ${horizon - 65} L -190 ${horizon - 185} L 120 ${horizon - 78} L 390 ${horizon - 170} L 690 ${horizon - 92} L 980 ${horizon - 195}`}
          fill="none"
          stroke="#f59e0b"
          strokeWidth="2.4"
          opacity={0.55 * glow}
        />
      </g>

      {/* Plane 3: Mid-Far Cracked Monoliths & Fleeing Resurrected Silhouettes (0.42) */}
      <g transform={layer(0.42)}>
        <path
          d={`M -900 ${horizon + 140} L -600 ${horizon - 32} L -280 ${horizon + 28} L 40 ${horizon - 58} L 340 ${horizon + 18} L 760 ${horizon - 48} L 1140 ${horizon + 22} L 1540 ${horizon - 38} L 2000 ${horizon + 140} Z`}
          fill="#18101c"
        />
        {[-320, 140, 890, 1280].map((mx, i) => (
          <g key={i}>
            <path
              d={`M ${mx - 30} ${horizon + 40} L ${mx - 14} ${horizon - 102 - (i % 2) * 35} L ${mx + 14} ${horizon - 92 - (i % 2) * 35} L ${mx + 36} ${horizon + 40} Z`}
              fill="#140c16"
              stroke="#c2410c"
              strokeWidth="1.6"
              strokeOpacity="0.4"
            />
          </g>
        ))}
        {/* Distant fleeing resurrected crowd silhouettes */}
        {[-80, 65, 225, 810, 965, 1110].map((cx, i) => {
          const runStep = Math.sin(now * 7 + i * 1.4) * 5;
          const cy = horizon + 36 + (i % 2) * 14;
          return (
            <g key={i} transform={`translate(${cx + runStep}, ${cy}) scale(0.45)`} opacity="0.72">
              <circle cx="0" cy="-68" r="10" fill="#09070d" />
              <path d="M -12 -52 L 12 -52 L 16 0 L -16 0 Z" fill="#09070d" />
              <path d="M -10 -46 L -28 -25 M 10 -46 L 28 -35" stroke="#09070d" strokeWidth="6" strokeLinecap="round" />
            </g>
          );
        })}
      </g>

      {/* Plane 4: Bespoke Fractured Basalt Stage & Glowing Fissures (0.85) */}
      <g transform={layer(0.85)}>
        <rect x="-900" y={horizon - 10} width="2900" height="720" fill={`url(#${uid}-qe-ground)`} />
        {Array.from({ length: 10 }).map((_, i) => {
          const y = horizon + 20 + i * 48;
          return (
            <path
              key={i}
              d={`M -850 ${y} Q 540 ${y - 12 + (i % 2) * 14} 1950 ${y}`}
              fill="none"
              stroke="#3b1d18"
              strokeWidth={1.6 + i * 0.25}
              opacity="0.48"
            />
          );
        })}
        {[175, 405, 685, 915].map((fx, i) => (
          <g key={i}>
            <path
              d={`M ${fx} ${horizon + 280} L ${fx + (i % 2 === 0 ? -35 : 35)} ${horizon + 170} L ${fx + (i % 2 === 0 ? 15 : -20)} ${horizon + 85} L ${540 + (fx - 540) * 0.55} ${horizon + 18}`}
              fill="none"
              stroke="#ea580c"
              strokeWidth={3.8 + fire * 2.5}
              strokeLinecap="round"
              opacity={0.48 + fire * 0.42}
            />
            <path
              d={`M ${fx} ${horizon + 280} L ${fx + (i % 2 === 0 ? -35 : 35)} ${horizon + 170} L ${fx + (i % 2 === 0 ? 15 : -20)} ${horizon + 85} L ${540 + (fx - 540) * 0.55} ${horizon + 18}`}
              fill="none"
              stroke="#fef08a"
              strokeWidth="1.3"
              opacity={0.35 + fire * 0.45}
            />
          </g>
        ))}
        {[240, 330, 740, 850].map((rx, i) => (
          <polygon
            key={i}
            points={`${rx},${horizon + 68 + i * 10} ${rx + 18},${horizon + 62 + i * 10} ${rx + 24},${horizon + 76 + i * 10} ${rx - 4},${horizon + 78 + i * 10}`}
            fill="#1c1112"
            stroke="#7c2d12"
            strokeWidth="1"
            strokeOpacity="0.4"
          />
        ))}
      </g>

      {/* Plane 5: Near Side Framing Rocks (1.12) */}
      <g transform={layer(1.12)}>
        <path d="M -320 960 L -80 865 L 40 945 L -60 1060 Z" fill="#120b10" stroke="#7c2d12" strokeWidth="1.5" strokeOpacity="0.35" />
        <path d="M 1180 950 L 1060 870 L 960 945 L 1080 1060 Z" fill="#120b10" stroke="#7c2d12" strokeWidth="1.5" strokeOpacity="0.35" />
      </g>
    </g>
  );
};

/**
 * 2. Qiyamah Shattered Refuge & Yawm al-Qiyamah Terrors (75:10-12)
 * Unmistakable Day of Resurrection setting: darkened eclipsed sun & moon in the upper sky,
 * towering distant Jahannam fire & smoke on the horizon ("Where is the escape from the Punishment?"),
 * splitting canyon mountains, panicked fleeing resurrected crowd silhouettes, and glowing ground fissures.
 */
export const QiyamahRefugeSet: SceneSetComponent = ({
  world,
  now,
  uid,
  horizon,
  layer,
  pass,
}) => {
  const glow = world.glow ?? 0.6;
  const ruin = world.ruin ?? 0.4;

  if (pass === "fg") {
    return (
      <g transform={layer(1.28)}>
        <path d="M -900 1350 L -900 720 Q -140 820 40 990 L 130 1350 Z" fill="#09080c" />
        <path d="M 2000 1350 L 2000 710 Q 1240 810 1050 980 L 960 1350 Z" fill="#09080c" />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-qr-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#060711" />
          <stop offset="45%" stopColor="#1f1224" />
          <stop offset="80%" stopColor="#6b1d14" />
          <stop offset="100%" stopColor="#b91c1c" />
        </linearGradient>
        <linearGradient id={`${uid}-qr-shaft`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity={0.5 * glow} />
          <stop offset="55%" stopColor="#fde68a" stopOpacity={0.22 * glow} />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${uid}-qr-hell`} cx="30%" cy="100%" r="60%">
          <stop offset="0%" stopColor="#ea580c" stopOpacity="0.62" />
          <stop offset="55%" stopColor="#991b1b" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-qr-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#291a16" />
          <stop offset="45%" stopColor="#181211" />
          <stop offset="100%" stopColor="#080607" />
        </linearGradient>
      </defs>

      {/* Plane 1: Eclipsed Yawm al-Qiyamah Sky, Dark Sun-Moon & Light Shaft (0.08) */}
      <g transform={layer(0.08)}>
        <rect x="-900" y="-250" width="2900" height="1250" fill={`url(#${uid}-qr-sky)`} />
        <ellipse cx="260" cy={horizon + 20} rx="520" ry="280" fill={`url(#${uid}-qr-hell)`} />
        <polygon points="350,-250 730,-250 860,920 220,920" fill={`url(#${uid}-qr-shaft)`} />

        {/* Distant extinguished sun-and-moon eclipse reminder high in the left sky */}
        <g transform="translate(215, 225) scale(0.55)" opacity="0.88">
          <circle cx="0" cy="0" r="105" fill="#ea580c" opacity="0.22" />
          <circle cx="-12" cy="0" r="56" fill="#d97706" opacity="0.7" />
          <circle cx="10" cy="-4" r="55" fill="#090b14" stroke="#fed7aa" strokeWidth="1.8" strokeOpacity="0.55" />
        </g>
      </g>

      {/* Plane 2: Splitting Canyon Walls & Distant Jahannam Flames on the Left Horizon (0.22) */}
      <g transform={layer(0.22)}>
        {/* Distant organic fire tongues rising behind the left ridge */}
        {Array.from({ length: 7 }).map((_, i) => {
          const fx = -120 + i * 78;
          const fh = 85 + Math.sin(now * 5.2 + i * 1.3) * 28 + (i % 2) * 35;
          return (
            <path
              key={i}
              d={`M ${fx - 34} ${horizon + 30} Q ${fx - 12} ${horizon - fh * 0.6} ${fx} ${horizon - fh} Q ${fx + 18} ${horizon - fh * 0.55} ${fx + 36} ${horizon + 30} Z`}
              fill={i % 2 === 0 ? "#dc2626" : "#ea580c"}
              opacity="0.52"
            />
          );
        })}

        <path
          d={`M -900 ${horizon + 140} L -900 ${horizon - 340} L -160 ${horizon - 230} L 180 ${horizon - 45} L 380 ${horizon + 40} L -900 ${horizon + 140} Z`}
          fill="#140e18"
        />
        <path
          d={`M -480 ${horizon - 210} L -150 ${horizon - 180} M -420 ${horizon - 130} L 20 ${horizon - 95}`}
          stroke="#7c2d12"
          strokeWidth="2.8"
          opacity="0.55"
        />
        <path
          d={`M 2000 ${horizon + 140} L 2000 ${horizon - 350} L 1260 ${horizon - 220} L 890 ${horizon - 55} L 700 ${horizon + 40} L 2000 ${horizon + 140} Z`}
          fill="#140e18"
        />
        <path
          d={`M 1480 ${horizon - 205} L 1120 ${horizon - 170} M 1420 ${horizon - 125} L 980 ${horizon - 90}`}
          stroke="#7c2d12"
          strokeWidth="2.8"
          opacity="0.55"
        />
      </g>

      {/* Plane 3: Swirling Ash/Smoke & Fleeing Resurrected Crowd Silhouettes (0.45) */}
      <g transform={layer(0.45)}>
        <path
          d={`M -900 ${horizon + 120} L -420 ${horizon - 95} L 80 ${horizon + 15} L 380 ${horizon + 40} L 720 ${horizon + 40} L 1060 ${horizon - 85} L 1600 ${horizon + 120} Z`}
          fill="#1d141d"
        />
        {/* Fleeing background crowd silhouettes scattering in terror */}
        {[85, 165, 255, 920].map((cx, i) => {
          const step = Math.sin(now * 6.5 + i * 1.7) * 6;
          return (
            <g key={i} transform={`translate(${cx + step}, ${horizon + 24 + (i % 2) * 12}) scale(0.48)`} opacity="0.78">
              <circle cx="0" cy="-68" r="10" fill="#09070d" />
              <path d="M -12 -52 L 12 -52 L 16 0 L -16 0 Z" fill="#09070d" />
              <path d="M -10 -46 L -30 -32 M 10 -46 L 26 -24" stroke="#09070d" strokeWidth="6" strokeLinecap="round" />
            </g>
          );
        })}
        {Array.from({ length: 6 }).map((_, i) => {
          const dx = -200 + ((i * 350 + now * 22 * (1 + ruin)) % 1600);
          const dy = horizon + 10 + (i % 2) * 35;
          return <ellipse key={i} cx={dx} cy={dy} rx="180" ry="26" fill="#44403c" opacity={0.22 + ruin * 0.25} />;
        })}
      </g>

      {/* Plane 4: Cracked Canyon Floor with Glowing Chasm Fissures (0.85) */}
      <g transform={layer(0.85)}>
        <rect x="-900" y={horizon - 5} width="2900" height="720" fill={`url(#${uid}-qr-floor)`} />
        {[-360, -140, 140, 360].map((offset, i) => (
          <line
            key={i}
            x1={540 + offset * 0.35}
            y1={horizon}
            x2={540 + offset * 2.4}
            y2={horizon + 420}
            stroke="#0c0a09"
            strokeWidth="2.4"
            opacity="0.65"
          />
        ))}
        {/* Glowing tectonic fissures along the canyon floor */}
        <path
          d={`M 90 ${horizon + 145} L 230 ${horizon + 95} L 340 ${horizon + 115}`}
          fill="none"
          stroke="#ea580c"
          strokeWidth="3.2"
          opacity="0.65"
        />
        <path
          d={`M 140 ${horizon + 245} L 310 ${horizon + 205} L 420 ${horizon + 225}`}
          fill="none"
          stroke="#f59e0b"
          strokeWidth="2.4"
          opacity="0.55"
        />
      </g>
    </g>
  );
};

/**
 * 3. Qiyamah Gathering Plain & Reckoning Threshold (75:13-15)
 * Ard al-Mahshar: eclipsed sky, distant Jahannam horizon glow, monumental judgment pillars,
 * receding ranks of resurrected humanity standing in awe, and drifting ash of futile excuses.
 */
export const QiyamahReckoningSet: SceneSetComponent = ({
  world,
  now,
  uid,
  horizon,
  layer,
  pass,
}) => {
  const glow = world.glow ?? 0.75;
  const shadow = world.shadow ?? 0.6;

  if (pass === "fg") {
    return (
      <g transform={layer(1.3)}>
        <rect x="-260" y="-120" width="220" height="1420" fill="#07060a" />
        <rect x="1120" y="-120" width="220" height="1420" fill="#07060a" />
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-qk-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#05050a" />
          <stop offset="48%" stopColor="#1a1126" />
          <stop offset="85%" stopColor="#451912" />
          <stop offset="100%" stopColor="#7c2d12" />
        </linearGradient>
        <radialGradient id={`${uid}-qk-noor`} cx="50%" cy="35%" r="50%">
          <stop offset="0%" stopColor="#fef3c7" stopOpacity={0.48 * glow} />
          <stop offset="55%" stopColor="#d97706" stopOpacity={0.18 * glow} />
          <stop offset="100%" stopColor="#05050a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-qk-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#241816" />
          <stop offset="50%" stopColor="#120d0c" />
          <stop offset="100%" stopColor="#050404" />
        </linearGradient>
      </defs>

      <g transform={layer(0.08)}>
        <rect x="-900" y="-250" width="2900" height="1250" fill={`url(#${uid}-qk-sky)`} />
        <circle cx="540" cy={horizon - 180} r="460" fill={`url(#${uid}-qk-noor)`} />
      </g>

      {/* Fluted Monumental Threshold Pillars (0.24) */}
      <g transform={layer(0.24)}>
        {[-320, 80, 480, 880, 1280].map((px, i) => (
          <g key={i} opacity={0.6 - (i === 2 ? 0.25 : 0)}>
            <rect x={px} y={horizon - 420} width="78" height="460" fill="#14111c" />
            <rect x={px - 10} y={horizon - 428} width="98" height="22" rx="3" fill="#231d30" />
            <rect x={px - 10} y={horizon + 20} width="98" height="22" rx="3" fill="#1c1726" />
            {[18, 39, 60].map((fx) => (
              <line
                key={fx}
                x1={px + fx}
                y1={horizon - 405}
                x2={px + fx}
                y2={horizon + 20}
                stroke="#09070e"
                strokeWidth="2"
              />
            ))}
            <line x1={px + 78} y1={horizon - 420} x2={px + 78} y2={horizon + 40} stroke="#f59e0b" strokeWidth="1.6" opacity="0.32" />
          </g>
        ))}
      </g>

      {/* Mid-far Resurrected Crowd Silhouettes Standing in Awe + Drifting Ash (0.45) */}
      <g transform={layer(0.45)}>
        {[120, 195, 270, 845, 925, 1005].map((cx, i) => (
          <g key={i} transform={`translate(${cx}, ${horizon + 12 + (i % 2) * 10}) scale(0.46)`} opacity="0.58">
            <circle cx="0" cy="-68" r="10" fill="#09070d" />
            <path d="M -12 -52 L 12 -52 L 15 0 L -15 0 Z" fill="#09070d" />
          </g>
        ))}
        {Array.from({ length: 24 }).map((_, i) => {
          const ax = -200 + ((random(`${uid}-qka-${i}`) * 1500 + now * 28) % 1500);
          const ay = 140 + random(`${uid}-qkay-${i}`) * 580;
          return (
            <circle
              key={i}
              cx={ax}
              cy={ay}
              r={1.5 + (i % 3)}
              fill={i % 2 === 0 ? "#fde68a" : "#ea580c"}
              opacity={0.28 + shadow * 0.25}
            />
          );
        })}
      </g>

      <g transform={layer(0.85)}>
        <rect x="-900" y={horizon - 8} width="2900" height="720" fill={`url(#${uid}-qk-floor)`} />
        <ellipse cx="540" cy={horizon + 110} rx="340" ry="48" fill="#f59e0b" opacity={0.16 * glow} />
        {[-450, -180, 180, 450].map((off, i) => (
          <line
            key={i}
            x1={540 + off * 0.3}
            y1={horizon}
            x2={540 + off * 2.5}
            y2={horizon + 440}
            stroke="#292524"
            strokeWidth="2"
            opacity="0.55"
          />
        ))}
      </g>
    </g>
  );
};

/**
 * 4. Cave Hira Revelation Cutaway (75:16-19)
 * Authentic Hijazi granite cave opening onto a pre-dawn Makkan valley,
 * detailed woven prayer mat with border weave, and acacia foreground rim.
 */
export const QiyamahCaveRevelationSet: SceneSetComponent = ({
  world,
  now,
  uid,
  horizon,
  layer,
  pass,
}) => {
  const glow = world.glow ?? 0.9;
  const wind = world.wind ?? 0.25;

  if (pass === "fg") {
    const sway = Math.sin(now * 1.4) * (3 + wind * 5);
    return (
      <g transform={layer(1.3)}>
        <path
          d="M -900 -250 L 2000 -250 L 2000 1350 L 1030 1350 Q 1120 740 940 240 Q 790 25 540 18 Q 280 25 140 255 Q -25 740 55 1350 L -900 1350 Z"
          fill="#0b080d"
        />
        <g transform={`translate(950, 290) rotate(${sway * 0.35})`}>
          <path d="M 120 -35 Q 25 10 -45 38" fill="none" stroke="#16111c" strokeWidth="8" strokeLinecap="round" />
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-qcr-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b132b" />
          <stop offset="52%" stopColor="#1d2d50" />
          <stop offset="85%" stopColor="#7c4a2d" />
          <stop offset="100%" stopColor="#eab308" />
        </linearGradient>
        <radialGradient id={`${uid}-qcr-noor`} cx="50%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity={0.75 * glow} />
          <stop offset="45%" stopColor="#fbbf24" stopOpacity={0.32 * glow} />
          <stop offset="100%" stopColor="#1e293b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-qcr-rock`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#44403c" />
          <stop offset="55%" stopColor="#292524" />
          <stop offset="100%" stopColor="#141110" />
        </linearGradient>
        <linearGradient id={`${uid}-qcr-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b2f28" />
          <stop offset="45%" stopColor="#241c18" />
          <stop offset="100%" stopColor="#120d0b" />
        </linearGradient>
      </defs>

      <g transform={layer(0.08)}>
        <rect x="-900" y="-250" width="2900" height="1250" fill={`url(#${uid}-qcr-sky)`} />
        <circle cx="540" cy="360" r="380" fill={`url(#${uid}-qcr-noor)`} />
        {Array.from({ length: 28 }).map((_, i) => {
          const sx = 80 + random(`${uid}-qcrsx-${i}`) * 920;
          const sy = 10 + random(`${uid}-qcrsy-${i}`) * 340;
          const tw = 0.35 + Math.sin(now * 2.1 + i) * 0.25;
          return <circle key={i} cx={sx} cy={sy} r="1.8" fill="#fef3c7" opacity={tw} />;
        })}
      </g>

      <g transform={layer(0.2)}>
        <path
          d={`M -400 ${horizon + 120} L 40 ${horizon - 95} L 260 ${horizon - 35} L 520 ${horizon - 115} L 760 ${horizon - 45} L 980 ${horizon - 105} L 1400 ${horizon + 120} Z`}
          fill="#1b1829"
        />
        <path
          d={`M 40 ${horizon - 95} L 260 ${horizon - 35} L 520 ${horizon - 115} L 760 ${horizon - 45} L 980 ${horizon - 105}`}
          fill="none"
          stroke="#fbbf24"
          strokeWidth="2"
          opacity={0.42 * glow}
        />
      </g>

      <g transform={layer(0.42)}>
        <path
          d="M -400 -100 L 1480 -100 L 1480 980 L 920 980 C 890 660 830 420 755 265 C 685 130 605 108 540 105 C 475 108 395 130 325 265 C 250 420 190 660 160 980 L -400 980 Z"
          fill={`url(#${uid}-qcr-rock)`}
        />
        <path
          d="M 190 860 C 225 560 275 385 335 265 C 398 140 475 112 540 110 C 605 112 682 140 745 265 C 805 385 855 560 890 860"
          fill="none"
          stroke="#fcd34d"
          strokeWidth="3.2"
          opacity={0.38 * glow}
        />
        <path
          d="M 120 420 Q 210 380 285 410 M 795 390 Q 885 355 965 395 M 140 620 Q 215 585 260 615"
          fill="none"
          stroke="#1c1917"
          strokeWidth="4"
          opacity="0.6"
        />
      </g>

      <g transform={layer(0.85)}>
        <rect x="-900" y={horizon - 5} width="2900" height="720" fill={`url(#${uid}-qcr-floor)`} />
        <ellipse cx="445" cy={horizon + 65} rx="290" ry="44" fill="#fbbf24" opacity={0.2 * glow} />
        <path
          d={`M 275 ${horizon + 34} L 615 ${horizon + 34} L 660 ${horizon + 86} L 230 ${horizon + 86} Z`}
          fill="#78350f"
          stroke="#b45309"
          strokeWidth="2.5"
        />
        <path
          d={`M 290 ${horizon + 44} L 600 ${horizon + 44} M 260 ${horizon + 76} L 630 ${horizon + 76}`}
          stroke="#d97706"
          strokeWidth="2"
          opacity="0.68"
        />
        {[340, 410, 480, 550].map((mx, i) => (
          <polygon
            key={i}
            points={`${mx},${horizon + 53} ${mx + 14},${horizon + 60} ${mx},${horizon + 67} ${mx - 14},${horizon + 60}`}
            fill="#fbbf24"
            opacity="0.28"
          />
        ))}
      </g>
    </g>
  );
};
