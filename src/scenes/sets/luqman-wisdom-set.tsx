import { random } from "remotion";
import type { SceneSetComponent, SceneSetProps } from "./types";

const DustMotes = ({
  seedPrefix,
  count,
  now,
  color,
  xMin = -60,
  xMax = 1140,
  yMin = 120,
  yMax = 960,
  driftSpeed = 16,
  opacity = 0.45,
}: {
  seedPrefix: string;
  count: number;
  now: number;
  color: string;
  xMin?: number;
  xMax?: number;
  yMin?: number;
  yMax?: number;
  driftSpeed?: number;
  opacity?: number;
}) => (
  <g pointerEvents="none" opacity={opacity}>
    {Array.from({ length: count }).map((_, i) => {
      const rx = random(`${seedPrefix}-x-${i}`);
      const ry = random(`${seedPrefix}-y-${i}`);
      const rr = random(`${seedPrefix}-r-${i}`);
      const spanX = xMax - xMin;
      const mx = xMin + ((rx * spanX + now * driftSpeed * (0.6 + rr * 0.8)) % spanX);
      const my = yMin + ry * (yMax - yMin) + Math.sin(now * (1.2 + rr) + i) * 14;
      const r = 1.6 + rr * 2.6;
      return (
        <circle
          key={i}
          cx={mx}
          cy={my}
          r={r}
          fill={color}
          opacity={0.35 + 0.55 * (0.5 + 0.5 * Math.sin(now * 2.2 + i * 1.7))}
        />
      );
    })}
  </g>
);

const CloudPuff = ({
  x,
  y,
  scale = 1,
  fill,
  rimFill,
  opacity = 0.5,
}: {
  x: number;
  y: number;
  scale?: number;
  fill: string;
  rimFill?: string;
  opacity?: number;
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
    <ellipse cx={0} cy={14} rx={120} ry={22} fill={fill} opacity={0.45} />
    <ellipse cx={-54} cy={3} rx={68} ry={25} fill={fill} opacity={0.85} />
    <ellipse cx={16} cy={-8} rx={86} ry={34} fill={fill} />
    <ellipse cx={74} cy={5} rx={58} ry={22} fill={fill} opacity={0.9} />
    {rimFill && <ellipse cx={14} cy={-18} rx={64} ry={13} fill={rimFill} opacity={0.48} />}
  </g>
);

/* ============================================================================
 * SCENE 1: Establish Prayer — Dawn Stone Courtyard & Hand-Woven Reed Mat
 * ============================================================================ */
export const LuqmanWisdomPrayerSet: SceneSetComponent = ({
  now,
  uid,
  layer,
  pass = "bg",
}: SceneSetProps) => {
  const sway = Math.sin(now * 1.3) * 4;

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.28)}>
          <path
            d="M -260 -160 L 1340 -160 L 1340 1240 L 1005 1240 L 1005 280 Q 1005 70 540 70 Q 75 70 75 280 L 75 1240 L -260 1240 Z"
            fill="#1C1917"
            opacity={0.76}
          />
          <path
            d="M 75 1240 L 75 280 Q 75 70 540 70 Q 1005 70 1005 280 L 1005 1240"
            fill="none"
            stroke="#A89F91"
            strokeWidth={5}
            opacity={0.45}
          />
          <g transform={`translate(62 210) rotate(${sway * 0.4})`}>
            <path
              d="M 0 0 Q 45 75 26 165 Q 10 245 36 320"
              fill="none"
              stroke="#365314"
              strokeWidth={4}
              strokeLinecap="round"
            />
            {[45, 95, 150, 215, 275].map((vy, idx) => (
              <g key={idx} transform={`translate(${idx % 2 === 0 ? 22 : 34} ${vy})`}>
                <ellipse cx={-6} cy={0} rx={9} ry={4.5} fill="#4D7C0F" transform="rotate(-24)" />
                <ellipse cx={8} cy={4} rx={8} ry={4} fill="#65A30D" transform="rotate(20)" />
                <circle cx={2} cy={-4} r={4.2} fill="#FFFFFF" />
                <circle cx={2} cy={-4} r={1.8} fill="#FDE68A" />
              </g>
            ))}
          </g>
          <g transform={`translate(1018 190) rotate(${-sway * 0.35})`}>
            <path
              d="M 0 0 Q -42 80 -22 175 Q -8 245 -32 310"
              fill="none"
              stroke="#365314"
              strokeWidth={4}
              strokeLinecap="round"
            />
            {[42, 96, 154, 224].map((vy, idx) => (
              <g key={idx} transform={`translate(${idx % 2 === 0 ? -22 : -32} ${vy})`}>
                <ellipse cx={6} cy={0} rx={9} ry={4.5} fill="#4D7C0F" transform="rotate(24)" />
                <circle cx={-2} cy={-4} r={4.2} fill="#FFFFFF" />
                <circle cx={-2} cy={-4} r={1.8} fill="#FDE68A" />
              </g>
            ))}
          </g>
        </g>

        <g transform={layer(1.22)}>
          <DustMotes
            seedPrefix="lw-s1-motes"
            count={18}
            now={now}
            color="#FEF3C7"
            yMin={160}
            yMax={920}
            driftSpeed={14}
            opacity={0.55}
          />
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-s1-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4A5568" />
          <stop offset="42%" stopColor="#718096" />
          <stop offset="76%" stopColor="#D69E7E" />
          <stop offset="100%" stopColor="#F6AD55" />
        </linearGradient>
        <radialGradient id={`${uid}-s1-sun`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFBEB" stopOpacity="0.95" />
          <stop offset="35%" stopColor="#FDE68A" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#F6AD55" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-s1-ray`} x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FEF3C7" stopOpacity="0.42" />
          <stop offset="65%" stopColor="#FDE68A" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#F6AD55" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-s1-stone`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E7E0D8" />
          <stop offset="55%" stopColor="#D6CFC7" />
          <stop offset="100%" stopColor="#B8AFA4" />
        </linearGradient>
        <linearGradient id={`${uid}-s1-floor`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C8BFB5" />
          <stop offset="35%" stopColor="#D6CFC7" />
          <stop offset="100%" stopColor="#B0A699" />
        </linearGradient>
        <linearGradient id={`${uid}-s1-reed`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#9C7640" />
          <stop offset="50%" stopColor="#C9A36B" />
          <stop offset="100%" stopColor="#856232" />
        </linearGradient>
      </defs>

      <g transform={layer(0.08)}>
        <rect x="-320" y="-260" width="1720" height="1220" fill={`url(#${uid}-s1-sky)`} />
        <circle cx="835" cy="480" r="310" fill={`url(#${uid}-s1-sun)`} />
        <circle cx="835" cy="480" r="64" fill="#FEF3C7" opacity={0.85} />
        <CloudPuff
          x={240 + Math.sin(now * 0.14) * 28}
          y={220}
          scale={1.1}
          fill="#64748B"
          rimFill="#FBD38D"
          opacity={0.45}
        />
        <CloudPuff
          x={740 - Math.sin(now * 0.12) * 24}
          y={275}
          scale={0.92}
          fill="#94A3B8"
          rimFill="#FDE68A"
          opacity={0.4}
        />
      </g>

      <g transform={layer(0.22)}>
        <path
          d="M -360 720 Q 40 605 340 650 Q 680 610 1020 645 Q 1260 615 1480 685 L 1480 860 L -360 860 Z"
          fill="#64748B"
          opacity={0.55}
        />
        <path
          d="M -360 760 Q 120 675 460 705 Q 820 660 1160 705 L 1480 735 L 1480 880 L -360 880 Z"
          fill="#8D8278"
          opacity={0.72}
        />
      </g>

      <g transform={layer(0.48)}>
        <rect x="-260" y="655" width="1600" height="145" fill={`url(#${uid}-s1-stone)`} />
        <rect x="-260" y="650" width="1600" height="14" fill="#EBE5DD" />

        {[210, 540, 870].map((ax, idx) => (
          <g key={idx} transform={`translate(${ax} 290)`}>
            <rect x="-155" y="135" width="44" height="365" fill={`url(#${uid}-s1-stone)`} />
            <rect x="111" y="135" width="44" height="365" fill={`url(#${uid}-s1-stone)`} />
            {[180, 240, 300, 360, 420].map((sy) => (
              <g key={sy} stroke="#9E9488" strokeWidth={1.6} opacity={0.5}>
                <line x1="-155" y1={sy} x2="-111" y2={sy} />
                <line x1="111" y1={sy} x2="155" y2={sy} />
              </g>
            ))}
            <path
              d="M -155 145 L -155 -20 L 155 -20 L 155 145 L 112 145 C 112 52 62 12 0 12 C -62 12 -112 52 -112 145 Z"
              fill={`url(#${uid}-s1-stone)`}
              stroke="#A89F91"
              strokeWidth={2}
            />
            <path
              d="M -112 145 C -112 52 -62 12 0 12 C 62 12 112 52 112 145"
              fill="none"
              stroke="#78716C"
              strokeWidth={2.5}
              opacity={0.45}
            />
            <rect x="-162" y="132" width="58" height="16" rx="3" fill="#E7E0D8" stroke="#A89F91" strokeWidth={1.5} />
            <rect x="104" y="132" width="58" height="16" rx="3" fill="#E7E0D8" stroke="#A89F91" strokeWidth={1.5} />

            <path
              d={`M -132 365 Q ${-145 + sway * 0.3} 270 -126 175 Q -114 115 -134 55`}
              fill="none"
              stroke="#3F6212"
              strokeWidth={3.5}
            />
            {[90, 155, 225, 305].map((jy, j) => (
              <g key={j} transform={`translate(${-130 + (j % 2 === 0 ? -4 : 6)} ${jy})`}>
                <ellipse cx={-5} cy={0} rx={7} ry={3.5} fill="#4D7C0F" transform="rotate(-25)" />
                <ellipse cx={6} cy={3} rx={7} ry={3.5} fill="#65A30D" transform="rotate(18)" />
                <circle cx={0} cy={-3} r={3.2} fill="#FFFFFF" />
                <circle cx={0} cy={-3} r={1.4} fill="#FDE68A" />
              </g>
            ))}
          </g>
        ))}

        <polygon points="940,-100 1240,-100 580,980 260,980" fill={`url(#${uid}-s1-ray)`} />
        <polygon points="620,-100 840,-100 220,980 -40,980" fill={`url(#${uid}-s1-ray)`} opacity={0.75} />
      </g>

      <g transform={layer(0.84)}>
        <rect x="-320" y="765" width="1720" height="480" fill={`url(#${uid}-s1-floor)`} />
        {[790, 825, 868, 920, 985, 1060].map((py) => (
          <line key={py} x1="-260" y1={py} x2="1340" y2={py} stroke="#9E9488" strokeWidth={2} opacity={0.5} />
        ))}
        {[-120, 90, 310, 540, 770, 990, 1200].map((px, i) => (
          <line
            key={i}
            x1={540 + (px - 540) * 0.68}
            y1={765}
            x2={px}
            y2={1160}
            stroke="#A89F91"
            strokeWidth={2}
            opacity={0.48}
          />
        ))}
        {Array.from({ length: 28 }).map((_, i) => (
          <circle
            key={i}
            cx={80 + random(`s1-sand-${i}`) * 920}
            cy={785 + random(`s1-sandy-${i}`) * 260}
            r={1.4 + random(`s1-sandr-${i}`) * 1.8}
            fill="#C2B280"
            opacity={0.45}
          />
        ))}

        {/* Hand-woven palm-reed prayer mat */}
        <g transform="translate(630 872)">
          <ellipse cx="0" cy="6" rx="112" ry="23" fill="#292524" opacity={0.28} />
          <polygon
            points="-94,-16 94,-16 118,19 -118,19"
            fill={`url(#${uid}-s1-reed)`}
            stroke="#78562A"
            strokeWidth={2.2}
          />
          {[-10, -4, 2, 8, 13].map((ry, idx) => (
            <line
              key={idx}
              x1={-90 - idx * 4}
              y1={ry}
              x2={90 + idx * 4}
              y2={ry}
              stroke="#E6C995"
              strokeWidth={1.4}
              strokeDasharray="7 4"
              opacity={0.68}
            />
          ))}
          <polygon
            points="-55,-11 55,-11 66,11 -66,11"
            fill="none"
            stroke="#5C3D18"
            strokeWidth={1.6}
            opacity={0.45}
          />
          {[-90, -66, -42, -18, 18, 42, 66, 90].map((fx, idx) => (
            <line key={idx} x1={fx} y1="19" x2={fx * 1.04} y2="28" stroke="#D6B57E" strokeWidth={2} />
          ))}
        </g>
      </g>
    </g>
  );
};
LuqmanWisdomPrayerSet.hasForeground = true;

/* ============================================================================
 * SCENE 2: Enjoin Good & Forbid Wrong — Split Sunlit Market vs Shadowed Alley
 * ============================================================================ */
export const LuqmanWisdomMarketSet: SceneSetComponent = ({
  world,
  now,
  uid,
  layer,
  pass = "bg",
}: SceneSetProps) => {
  const mistPulse = 0.72 + 0.28 * Math.sin(now * 2.1);
  const mistRecoil = Math.max(0.25, 1 - world.glow * 0.45);
  const fabricSway = Math.sin(now * 2.4) * (4 + world.wind * 8);

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.26)}>
          <path d="M -260 -120 L 78 -120 L 78 1220 L -260 1220 Z" fill="#0F172A" opacity={0.82} />
          <path d="M 1340 -120 L 1002 -120 L 1002 1220 L 1340 1220 Z" fill="#291D12" opacity={0.68} />
          {/* Sunlit market awning corner with scalloped cloth fold */}
          <path
            d="M 820 -40 Q 930 85 1030 120 Q 1085 135 1140 125 L 1180 -40 Z"
            fill="#92400E"
            opacity={0.85}
          />
          <path
            d="M 855 -20 Q 950 75 1045 104"
            fill="none"
            stroke="#F59E0B"
            strokeWidth={2.5}
            opacity={0.45}
          />
        </g>
        <g transform={layer(1.22)}>
          <DustMotes
            seedPrefix="lw-s2-gold"
            count={16}
            now={now}
            color="#FDE68A"
            xMin={520}
            xMax={1100}
            yMin={180}
            yMax={900}
            opacity={0.58}
          />
          <DustMotes
            seedPrefix="lw-s2-mist"
            count={12}
            now={now}
            color="#64748B"
            xMin={40}
            xMax={470}
            yMin={360}
            yMax={940}
            driftSpeed={-18}
            opacity={0.45 * mistRecoil}
          />
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-s2-sky`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0F172A" />
          <stop offset="38%" stopColor="#1E293B" />
          <stop offset="56%" stopColor="#92400E" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
        <linearGradient id={`${uid}-s2-wall-r`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D6A979" />
          <stop offset="60%" stopColor="#C69C6D" />
          <stop offset="100%" stopColor="#9E774E" />
        </linearGradient>
        <linearGradient id={`${uid}-s2-wall-l`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="60%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
        <linearGradient id={`${uid}-s2-cobble`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="44%" stopColor="#475569" />
          <stop offset="58%" stopColor="#9A7B56" />
          <stop offset="100%" stopColor="#C8A274" />
        </linearGradient>
      </defs>

      <g transform={layer(0.08)}>
        <rect x="-320" y="-260" width="1720" height="1220" fill={`url(#${uid}-s2-sky)`} />
        <circle cx="910" cy="360" r="320" fill="#FDE68A" opacity={0.3 + world.glow * 0.14} />
        <circle cx="190" cy="420" r="290" fill="#0F172A" opacity={0.45 * mistRecoil} />
      </g>

      <g transform={layer(0.24)}>
        {/* Right sunlit market skyline & domes */}
        <path
          d="M 540 760 L 540 420 L 680 420 Q 740 330 800 420 L 1020 420 L 1020 390 L 1380 390 L 1380 760 Z"
          fill="#B48454"
          opacity={0.78}
        />
        {[660, 845, 1025].map((ax, i) => (
          <path
            key={i}
            d={`M ${ax - 55} 760 L ${ax - 55} 535 Q ${ax} 470 ${ax + 55} 535 L ${ax + 55} 760 Z`}
            fill="#F59E0B"
            opacity={0.32}
          />
        ))}
        {/* Left crooked shadowed alleyway */}
        <path
          d="M -280 760 L -280 380 L 530 430 L 530 760 Z"
          fill="#0F172A"
          opacity={0.88}
        />
        <path
          d="M 185 760 L 235 485 Q 305 440 355 495 L 405 760 Z"
          fill="#1E293B"
          stroke="#475569"
          strokeWidth={2}
        />
        <path
          d="M 275 755 L 285 595 Q 308 575 325 602 L 335 755 Z"
          fill="#38BDF8"
          opacity={0.18 * mistRecoil}
        />
      </g>

      <g transform={layer(0.48)}>
        {/* Right textured ochre mudbrick building */}
        <rect x="650" y="210" width="660" height="565" fill={`url(#${uid}-s2-wall-r)`} />
        <rect x="642" y="210" width="16" height="565" fill="#8C6239" opacity={0.5} />
        {/* Mudbrick plaster courses & weathering patches */}
        {[295, 410, 560, 675].map((wy, i) => (
          <line key={i} x1="655" y1={wy} x2="1280" y2={wy} stroke="#9E774E" strokeWidth={1.6} opacity={0.42} />
        ))}
        <path d="M 920 510 L 945 545 L 932 585" fill="none" stroke="#8C6239" strokeWidth={2.2} opacity={0.45} />
        {/* Timber roof beam ends */}
        {[705, 785, 865, 945, 1025].map((bx) => (
          <g key={bx}>
            <rect x={bx - 8} y={266} width="16" height="16" rx="4" fill="#451A03" />
            <ellipse cx={bx} cy={274} rx={5} ry={5} fill="#78350F" />
          </g>
        ))}

        {/* Carved wooden lattice window (mashrabiya) with arched lintel */}
        <g transform="translate(755 315)">
          <path d="M -8 148 L -8 32 Q 66 -20 140 32 L 140 148 Z" fill="#5C3A21" />
          <path d="M 4 142 L 4 38 Q 66 -4 128 38 L 128 142 Z" fill="#291A0D" stroke="#8C5A30" strokeWidth={3.5} />
          {[24, 44, 66, 88, 108].map((gx) => (
            <line key={gx} x1={gx} y1="22" x2={gx} y2="140" stroke="#9E6B3B" strokeWidth={2.2} />
          ))}
          {[42, 66, 90, 114].map((gy) => (
            <line key={gy} x1="6" y1={gy} x2="126" y2={gy} stroke="#9E6B3B" strokeWidth={2.2} />
          ))}
        </g>

        {/* Draped woven balcony tapestries with natural folds */}
        <g transform="translate(690 482)">
          <rect x="-12" y="-6" width="214" height="10" rx="4" fill="#451A03" />
          <path
            d={`M 0 4 C 35 14 65 18 96 10 C 128 4 155 16 190 4 L ${186 + fabricSway} 78 Q 140 94 95 76 Q 48 92 ${6 + fabricSway * 0.6} 76 Z`}
            fill="#B45309"
            stroke="#78350F"
            strokeWidth={2}
          />
          <path
            d={`M 24 8 Q 52 50 ${34 + fabricSway * 0.5} 82 M 96 10 Q 108 48 ${96 + fabricSway * 0.6} 76 M 156 8 Q 166 52 ${154 + fabricSway * 0.8} 82`}
            fill="none"
            stroke="#F59E0B"
            strokeWidth={2}
            opacity={0.45}
          />
          <path
            d={`M 42 12 L 146 12 L ${142 + fabricSway * 0.7} 56 Q 94 68 ${46 + fabricSway * 0.6} 56 Z`}
            fill="#0F766E"
            opacity={0.88}
          />
        </g>

        {/* Lower market arch doorway on right */}
        <path
          d="M 885 775 L 885 635 Q 945 570 1005 635 L 1005 775 Z"
          fill="#3E2712"
          stroke="#8C6239"
          strokeWidth={4}
        />

        {/* Left shadowed mudbrick building facade */}
        <rect x="-240" y="195" width="495" height="580" fill={`url(#${uid}-s2-wall-l)`} />
        <rect x="242" y="195" width="16" height="580" fill="#0F172A" opacity={0.65} />
        <g transform="translate(88 340)">
          <path d="M 0 122 L 0 26 Q 48 -10 96 26 L 96 122 Z" fill="#0F172A" stroke="#334155" strokeWidth={3} />
          {[24, 48, 72].map((gx) => (
            <line key={gx} x1={gx} y1="16" x2={gx} y2="118" stroke="#334155" strokeWidth={2} />
          ))}
        </g>

        {/* Swirling cold slate-gray mist on left */}
        <g opacity={0.58 * mistPulse * mistRecoil}>
          <ellipse cx={210 - world.glow * 30} cy={715} rx={175} ry={42} fill="#1E293B" />
          <ellipse cx={165 - world.glow * 25} cy={665} rx={125} ry={34} fill="#334155" />
        </g>
      </g>

      {/* Plane 4: Organic Stone-Paved Street & Fallen Woven Basket */}
      <g transform={layer(0.84)}>
        <rect x="-320" y="765" width="1720" height="460" fill={`url(#${uid}-s2-cobble)`} />
        {/* Perspective stone paver rows with organic staggered joints */}
        {[790, 822, 860, 905, 958, 1020].map((py, rIdx) => (
          <g key={rIdx}>
            <line x1="-260" y1={py} x2="1340" y2={py} stroke="#1E293B" strokeWidth={2.2} opacity={0.38} />
            {Array.from({ length: 12 }).map((_, cIdx) => {
              const jx = -120 + cIdx * 115 + (rIdx % 2) * 58;
              const isRight = jx > 520;
              return (
                <line
                  key={cIdx}
                  x1={jx}
                  y1={py}
                  x2={jx + (jx - 540) * 0.08}
                  y2={py + 42}
                  stroke={isRight ? "#7C5B36" : "#0F172A"}
                  strokeWidth={2}
                  opacity={0.42}
                />
              );
            })}
          </g>
        ))}

        {/* Fallen woven wicker basket with spilled fruit */}
        <g transform="translate(765 876)">
          <ellipse cx="4" cy="14" rx="48" ry="11" fill="#291D12" opacity={0.35} />
          <g transform="rotate(24)">
            <path
              d="M -30 -16 C -16 -24 14 -22 30 -12 L 24 16 C 8 22 -14 20 -26 12 Z"
              fill="#A16207"
              stroke="#451A03"
              strokeWidth={2.2}
            />
            {[-14, -4, 6].map((by, idx) => (
              <path
                key={idx}
                d={`M -26 ${by} Q 0 ${by + 4} 24 ${by + 1}`}
                fill="none"
                stroke="#FDE68A"
                strokeWidth={1.3}
                opacity={0.52}
              />
            ))}
            <ellipse cx="27" cy="2" rx="8" ry="15" fill="#78350F" stroke="#451A03" strokeWidth={2} />
          </g>
          <circle cx="42" cy="14" r="6.5" fill="#B91C1C" />
          <circle cx="56" cy="8" r="5.5" fill="#D97706" />
          <circle cx="48" cy="-3" r="6" fill="#991B1B" />
        </g>
      </g>
    </g>
  );
};
LuqmanWisdomMarketSet.hasForeground = true;

/* ============================================================================
 * SCENE 3: Patience Through Adversity — Stormy Granite Outcrop & Bent Cedar
 * ============================================================================ */
export const LuqmanWisdomStormSet: SceneSetComponent = ({
  world,
  now,
  uid,
  layer,
  pass = "bg",
}: SceneSetProps) => {
  const windForce = 0.6 + world.wind * 0.4;
  const horizonGlow = world.glow;
  const flash = Math.max(0, Math.sin(now * 5.7) * Math.sin(now * 13.3)) * world.lightning;
  const cedarBend = 18 + Math.sin(now * 4.2) * 5 * windForce;

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.3)}>
          <path d="M -260 1120 L -260 885 L 65 945 L 155 1030 L 210 1140 Z" fill="#0B1120" />
          <path d="M 1340 1120 L 1340 870 L 1010 935 L 925 1020 L 875 1140 Z" fill="#0B1120" />
        </g>
        <g transform={layer(1.25)} opacity={0.76}>
          {Array.from({ length: 48 }).map((_, i) => {
            const rx = random(`s3-rx-${i}`);
            const ry = random(`s3-ry-${i}`);
            const speed = 1450 + (i % 4) * 280;
            const x = ((rx * 1500 + now * speed) % 1500) - 240;
            const y = 40 + ry * 940 + ((now * 420 + i * 70) % 180) * 0.35;
            return (
              <line
                key={i}
                x1={x}
                y1={y}
                x2={x + 82}
                y2={y + 18}
                stroke={horizonGlow > 0.4 && i % 5 === 0 ? "#FDE68A" : "#CBD5E1"}
                strokeWidth={1.6 + (i % 2) * 0.8}
                strokeLinecap="round"
                opacity={0.42 + (i % 3) * 0.18}
              />
            );
          })}
          {[320, 465, 625, 760].map((dx, i) => {
            const phase = (now * 3.8 + i * 0.35) % 1;
            const r = 4 + phase * 18;
            return (
              <g key={i} transform={`translate(${dx} ${885 + (i % 2) * 16})`} opacity={1 - phase}>
                <ellipse cx="0" cy="0" rx={r} ry={r * 0.32} fill="none" stroke="#94A3B8" strokeWidth={1.6} />
                <circle cx={-r * 0.7} cy={-phase * 14} r={1.8} fill="#E2E8F0" />
                <circle cx={r * 0.6} cy={-phase * 18} r={1.6} fill="#E2E8F0" />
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
        <linearGradient id={`${uid}-s3-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#070B14" />
          <stop offset="55%" stopColor="#0F172A" />
          <stop offset="100%" stopColor={horizonGlow > 0.2 ? "#451A03" : "#1E293B"} />
        </linearGradient>
        <linearGradient id={`${uid}-s3-ribbon`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F59E0B" stopOpacity="0" />
          <stop offset="35%" stopColor="#FDE68A" stopOpacity={0.92 * horizonGlow} />
          <stop offset="70%" stopColor="#F59E0B" stopOpacity={0.78 * horizonGlow} />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${uid}-s3-basalt`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#334155" />
          <stop offset="30%" stopColor="#1F2937" />
          <stop offset="100%" stopColor="#090D16" />
        </linearGradient>
      </defs>

      <g transform={layer(0.08)}>
        <rect x="-320" y="-260" width="1720" height="1220" fill={`url(#${uid}-s3-sky)`} />
        {flash > 0.05 && (
          <ellipse cx="420" cy="240" rx="520" ry="180" fill="#E2E8F0" opacity={flash * 0.35} />
        )}
        <CloudPuff x={200 + Math.sin(now * 0.6) * 35} y={175} scale={1.65} fill="#0B1120" rimFill="#475569" opacity={0.94} />
        <CloudPuff x={660 - Math.sin(now * 0.5) * 30} y={230} scale={1.55} fill="#1E293B" rimFill="#64748B" opacity={0.9} />
        <CloudPuff x={960 + Math.sin(now * 0.4) * 25} y={165} scale={1.35} fill="#0F172A" rimFill="#475569" opacity={0.92} />

        {horizonGlow > 0.05 && (
          <g>
            <rect x="-240" y="555" width="1560" height="18" fill={`url(#${uid}-s3-ribbon)`} />
            <rect x="-240" y="520" width="1560" height="92" fill={`url(#${uid}-s3-ribbon)`} opacity={0.4} />
          </g>
        )}
      </g>

      {/* Plane 2: Sculpted Jagged Mountain Valley Ridges (layer 0.22) */}
      <g transform={layer(0.22)}>
        <path
          d="M -360 775 Q -180 545 -65 515 Q 55 595 190 565 Q 315 475 445 530 Q 595 620 745 510 Q 890 445 1045 565 Q 1240 505 1480 610 L 1480 880 L -360 880 Z"
          fill="#0F172A"
          stroke={horizonGlow > 0.2 ? "#D97706" : "#334155"}
          strokeWidth={horizonGlow > 0.2 ? 2.6 : 1.5}
          opacity={0.95}
        />
        <path
          d="M 315 505 Q 380 570 435 645 M 745 515 Q 815 585 875 675"
          fill="none"
          stroke="#1E293B"
          strokeWidth={3}
          opacity={0.75}
        />
      </g>

      {/* Plane 3: Gnarled Ancient Cedar Tree Bending Deeply in the Gale (layer 0.52) */}
      <g transform={layer(0.52)}>
        <g transform="translate(270 822)">
          {/* Exposed root grip on granite */}
          <path d="M -38 8 Q -18 -6 -8 -18 M 28 8 Q 12 -6 4 -18" fill="none" stroke="#1C1917" strokeWidth={8} strokeLinecap="round" />
          {/* Twisted bending trunk */}
          <path
            d={`M -16 4 C -10 -75 ${cedarBend * 0.8} -155 ${cedarBend * 2.1} -245`}
            fill="none"
            stroke="#1C1917"
            strokeWidth={22}
            strokeLinecap="round"
          />
          <path
            d={`M -12 4 C -6 -75 ${cedarBend * 0.8} -155 ${cedarBend * 2.1} -245`}
            fill="none"
            stroke="#44403C"
            strokeWidth={6}
            strokeLinecap="round"
            opacity={0.55}
          />
          {/* Secondary gnarled limbs */}
          <path
            d={`M ${cedarBend * 0.9} -135 Q ${cedarBend * 1.4 + 45} -150 ${cedarBend * 1.6 + 88} -142`}
            fill="none"
            stroke="#1C1917"
            strokeWidth={10}
            strokeLinecap="round"
          />
          <path
            d={`M ${cedarBend * 1.4} -190 Q ${cedarBend * 1.8 - 25} -205 ${cedarBend * 1.8 - 68} -195`}
            fill="none"
            stroke="#1C1917"
            strokeWidth={8}
            strokeLinecap="round"
          />
          {/* Organic needle clusters bending with wind */}
          {[
            { dy: -142, dx: 62, w: 96, h: 24 },
            { dy: -195, dx: -35, w: 72, h: 20 },
            { dy: -195, dx: 74, w: 108, h: 26 },
            { dy: -245, dx: 52, w: 84, h: 22 },
          ].map((b, idx) => (
            <g
              key={idx}
              transform={`translate(${cedarBend * (1 + idx * 0.32) + b.dx} ${b.dy}) rotate(${10 + Math.sin(now * 5 + idx) * 4})`}
            >
              <path
                d={`M ${-b.w} 4 Q ${-b.w * 0.5} ${-b.h} 0 ${-b.h * 0.7} Q ${b.w * 0.55} ${-b.h * 0.9} ${b.w} 2 Q ${b.w * 0.45} ${b.h * 0.55} 0 ${b.h * 0.38} Q ${-b.w * 0.5} ${b.h * 0.6} ${-b.w} 4 Z`}
                fill="#14532D"
              />
              <path
                d={`M ${-b.w * 0.7} 0 Q ${-b.w * 0.2} ${-b.h * 0.7} ${b.w * 0.65} -2 Q ${b.w * 0.2} ${b.h * 0.3} ${-b.w * 0.7} 0 Z`}
                fill="#166534"
                opacity={0.78}
              />
              {horizonGlow > 0.2 && (
                <path
                  d={`M ${-b.w * 0.4} ${-b.h * 0.55} Q ${b.w * 0.2} ${-b.h * 0.75} ${b.w * 0.85} -2`}
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth={3}
                  opacity={0.45 * horizonGlow}
                />
              )}
            </g>
          ))}
        </g>
      </g>

      {/* Plane 4: Rain-Slicked Dark Basalt/Granite Outcrop & Bent Mountain Grass */}
      <g transform={layer(0.86)}>
        <path
          d="M -260 1140 L -260 885 L 140 845 L 365 820 L 540 808 L 735 825 L 965 860 L 1340 910 L 1340 1140 Z"
          fill={`url(#${uid}-s3-basalt)`}
        />
        <path
          d="M 140 845 L 365 820 L 540 808 L 735 825 L 965 860"
          fill="none"
          stroke={horizonGlow > 0.25 ? "#FDE68A" : "#94A3B8"}
          strokeWidth={3.5}
          opacity={0.55 + horizonGlow * 0.35}
        />
        <path d="M 240 865 L 430 852 L 580 875" fill="none" stroke="#475569" strokeWidth={2.5} opacity={0.55} />
        <path d="M 480 915 L 720 895 L 890 930" fill="none" stroke="#334155" strokeWidth={2.8} opacity={0.6} />

        {[210, 290, 390, 685, 765, 845].map((gx, i) => {
          const gy = gx < 540 ? 836 : 846;
          const gust = Math.sin(now * 9 + i * 1.4) * 4;
          return (
            <g key={i} transform={`translate(${gx} ${gy})`}>
              <path d={`M 0 0 Q 18 -4 ${42 + gust} -2`} fill="none" stroke="#4D7C0F" strokeWidth={2.6} />
              <path d={`M 4 0 Q 22 -8 ${38 + gust} -6`} fill="none" stroke="#65A30D" strokeWidth={2} />
            </g>
          );
        })}
      </g>
    </g>
  );
};
LuqmanWisdomStormSet.hasForeground = true;

/* ============================================================================
 * SCENE 4: Matters of True Determination — Cleared Sunlit Mountain Vista
 * ============================================================================ */
export const LuqmanWisdomSummitSet: SceneSetComponent = ({
  now,
  uid,
  layer,
  pass = "bg",
}: SceneSetProps) => {
  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.28)}>
          <path d="M -260 1160 L -260 935 L 145 995 L 220 1160 Z" fill="#451A03" opacity={0.78} />
          <path d="M 1340 1160 L 1340 925 L 955 985 L 860 1160 Z" fill="#451A03" opacity={0.78} />
        </g>
        <g transform={layer(1.22)}>
          {[280, 410, 665, 795].map((sx, idx) => {
            const rise = (now * 42 + idx * 35) % 110;
            const op = Math.sin((rise / 110) * Math.PI) * 0.45;
            return (
              <path
                key={idx}
                d={`M ${sx} ${890 - rise} Q ${sx - 12} ${865 - rise} ${sx + 8} ${840 - rise}`}
                fill="none"
                stroke="#F8FAFC"
                strokeWidth={3}
                strokeLinecap="round"
                opacity={op}
              />
            );
          })}
          <DustMotes
            seedPrefix="lw-s4-pollen"
            count={22}
            now={now}
            color="#FEF3C7"
            yMin={120}
            yMax={920}
            driftSpeed={12}
            opacity={0.62}
          />
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-s4-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="35%" stopColor="#FDE68A" />
          <stop offset="78%" stopColor="#F4A261" />
          <stop offset="100%" stopColor="#FEF3C7" />
        </linearGradient>
        <radialGradient id={`${uid}-s4-sun`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
          <stop offset="32%" stopColor="#FDE68A" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-s4-ray`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFBEB" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
        </linearGradient>
      </defs>

      <g transform={layer(0.08)}>
        <rect x="-320" y="-260" width="1720" height="1220" fill={`url(#${uid}-s4-sky)`} />
        <circle cx="540" cy="310" r="340" fill={`url(#${uid}-s4-sun)`} />
        <circle cx="540" cy="310" r="76" fill="#FFFFFF" opacity={0.85} />
        {[-38, -20, -4, 14, 32].map((deg, idx) => (
          <polygon
            key={idx}
            points="540,310 475,1120 605,1120"
            transform={`rotate(${deg + Math.sin(now * 0.4 + idx) * 1.5} 540 310)`}
            fill={`url(#${uid}-s4-ray)`}
            opacity={0.42}
          />
        ))}
      </g>

      <g transform={layer(0.22)}>
        <path
          d="M -360 760 Q -120 490 45 545 Q 240 605 420 455 Q 585 570 765 510 Q 945 465 1120 565 L 1480 495 L 1480 860 L -360 860 Z"
          fill="#B4845C"
          opacity={0.68}
        />
        <rect x="-320" y="610" width="1720" height="72" fill="#FEF3C7" opacity={0.34} />
        <path
          d="M -360 800 Q -40 570 190 655 Q 380 565 540 540 Q 740 645 960 560 L 1460 675 L 1460 900 L -360 900 Z"
          fill="#92400E"
          opacity={0.72}
        />
      </g>

      <g transform={layer(0.48)}>
        <path
          d="M -320 840 Q 120 695 340 770 Q 540 715 775 775 Q 1020 680 1380 820 L 1380 960 L -320 960 Z"
          fill="#78350F"
          opacity={0.82}
        />
      </g>

      <g transform={layer(0.86)}>
        <path
          d="M -260 1140 L -260 885 L 165 842 L 385 818 L 540 808 L 710 822 L 945 858 L 1340 910 L 1340 1140 Z"
          fill="#573B26"
        />
        <path
          d="M 165 842 L 385 818 L 540 808 L 710 822 L 945 858"
          fill="none"
          stroke="#FDE68A"
          strokeWidth={4.5}
          opacity={0.85}
        />
        {/* Sculpted granite strata on summit ledge */}
        <path d="M 195 895 Q 360 872 510 888" fill="none" stroke="#785233" strokeWidth={3} opacity={0.65} />
        <path d="M 610 885 Q 785 868 920 902" fill="none" stroke="#785233" strokeWidth={3} opacity={0.65} />
        {/* Natural multi-blade dewy grass tufts */}
        {[240, 335, 425, 670, 765, 845].map((gx, idx) => (
          <g key={idx} transform={`translate(${gx} ${gx < 540 ? 835 : 845})`}>
            <path d="M 0 0 Q -6 -10 -12 -16" fill="none" stroke="#65A30D" strokeWidth={2.2} strokeLinecap="round" />
            <path d="M 1 0 Q 0 -14 -2 -22" fill="none" stroke="#84CC16" strokeWidth={2.4} strokeLinecap="round" />
            <path d="M 3 0 Q 7 -12 12 -18" fill="none" stroke="#A3E635" strokeWidth={2} strokeLinecap="round" />
          </g>
        ))}
      </g>
    </g>
  );
};
LuqmanWisdomSummitSet.hasForeground = true;

/* ============================================================================
 * SCENE 5: Warning Against Arrogance — Cold Veined Marble Plaza & Tarnishing Mirrors
 * ============================================================================ */
export const LuqmanWisdomMarbleSet: SceneSetComponent = ({
  world,
  now,
  uid,
  layer,
  pass = "bg",
}: SceneSetProps) => {
  const shadow = world.shadow;
  const crackProg = world.clock;
  const tarnish = Math.min(1, shadow * 1.15);

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.28)}>
          <rect x="-180" y="-120" width="245" height="1280" fill="#1E293B" opacity={0.78} />
          <rect x="1015" y="-120" width="245" height="1280" fill="#1E293B" opacity={0.78} />
          <line x1="65" y1="-120" x2="65" y2="1160" stroke="#94A3B8" strokeWidth={3} opacity={0.45} />
          <line x1="1015" y1="-120" x2="1015" y2="1160" stroke="#94A3B8" strokeWidth={3} opacity={0.45} />
        </g>
        <g transform={layer(1.22)}>
          <DustMotes
            seedPrefix="lw-s5-motes"
            count={14}
            now={now}
            color={tarnish > 0.5 ? "#64748B" : "#E2E8F0"}
            yMin={140}
            yMax={940}
            driftSpeed={9}
            opacity={0.38}
          />
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-s5-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={tarnish > 0.5 ? "#0F172A" : "#E2E8F0"} />
          <stop offset="55%" stopColor={tarnish > 0.5 ? "#1E293B" : "#CBD5E1"} />
          <stop offset="100%" stopColor={tarnish > 0.5 ? "#334155" : "#94A3B8"} />
        </linearGradient>
        <linearGradient id={`${uid}-s5-marble`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={tarnish > 0.5 ? "#475569" : "#CBD5E1"} />
          <stop offset="42%" stopColor={tarnish > 0.5 ? "#334155" : "#E2E8F0"} />
          <stop offset="100%" stopColor={tarnish > 0.5 ? "#1E293B" : "#CBD5E1"} />
        </linearGradient>
        <linearGradient id={`${uid}-s5-pillar`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={tarnish > 0.5 ? "#1E293B" : "#94A3B8"} />
          <stop offset="45%" stopColor={tarnish > 0.5 ? "#475569" : "#F8FAFC"} />
          <stop offset="100%" stopColor={tarnish > 0.5 ? "#0F172A" : "#64748B"} />
        </linearGradient>
      </defs>

      <g transform={layer(0.08)}>
        <rect x="-320" y="-260" width="1720" height="1220" fill={`url(#${uid}-s5-sky)`} />
      </g>

      <g transform={layer(0.24)}>
        <rect x="-260" y="640" width="1600" height="140" fill={tarnish > 0.5 ? "#1E293B" : "#94A3B8"} opacity={0.75} />
        {[160, 320, 480, 640, 800, 960].map((cx, i) => (
          <rect key={i} x={cx - 12} y="390" width="24" height="280" fill={tarnish > 0.5 ? "#334155" : "#CBD5E1"} opacity={0.65} />
        ))}
        <rect x="-200" y="370" width="1480" height="28" fill={tarnish > 0.5 ? "#1E293B" : "#94A3B8"} opacity={0.75} />
      </g>

      <g transform={layer(0.48)}>
        {[175, 420, 665, 905].map((px, idx) => (
          <g key={idx} transform={`translate(${px} 140)`}>
            <rect x="-28" y="0" width="56" height="620" fill={`url(#${uid}-s5-pillar)`} />
            {[-14, 0, 14].map((fx) => (
              <line key={fx} x1={fx} y1="18" x2={fx} y2="600" stroke="#475569" strokeWidth={1.6} opacity={0.35} />
            ))}
            <rect x="-38" y="-12" width="76" height="22" rx="3" fill={tarnish > 0.5 ? "#334155" : "#F1F5F9"} />
            <rect x="-42" y="-20" width="84" height="10" rx="2" fill={tarnish > 0.5 ? "#1E293B" : "#CBD5E1"} />
            <rect x="-36" y="605" width="72" height="20" rx="2" fill={tarnish > 0.5 ? "#1E293B" : "#CBD5E1"} />
          </g>
        ))}

        {[298, 785].map((mx, idx) => (
          <g key={idx} transform={`translate(${mx} 385)`}>
            <rect
              x="-54"
              y="-115"
              width="108"
              height="230"
              rx="52"
              fill={tarnish > 0.5 ? "#475569" : "#D97706"}
              stroke={tarnish > 0.5 ? "#1E293B" : "#92400E"}
              strokeWidth={4}
            />
            <rect
              x="-42"
              y="-102"
              width="84"
              height="204"
              rx="42"
              fill={tarnish > 0.5 ? "#1E293B" : "#E2E8F0"}
              opacity={0.92}
            />
            <polygon
              points="-24,-75 18,-75 -16,65 -36,65"
              fill={tarnish > 0.5 ? "#475569" : "#FFFFFF"}
              opacity={tarnish > 0.5 ? 0.18 : 0.45}
            />
          </g>
        ))}
      </g>

      <g transform={layer(0.84)}>
        <rect x="-320" y="755" width="1720" height="460" fill={`url(#${uid}-s5-marble)`} />
        {[
          "M -80 810 Q 140 835 310 895",
          "M 210 785 Q 420 845 585 960",
          "M 520 770 Q 710 830 895 925",
          "M 760 805 Q 960 875 1120 960",
        ].map((vd, idx) => (
          <path
            key={idx}
            d={vd}
            fill="none"
            stroke={tarnish > 0.5 ? "#1E293B" : "#94A3B8"}
            strokeWidth={2.2}
            opacity={0.45}
          />
        ))}
        {[-120, 120, 340, 540, 740, 960, 1180].map((tx, i) => (
          <line
            key={i}
            x1={540 + (tx - 540) * 0.62}
            y1={755}
            x2={tx}
            y2={1160}
            stroke="#64748B"
            strokeWidth={1.6}
            opacity={0.35}
          />
        ))}

        {/* Faint crimson reflection & distorted stretching shadow of arrogance */}
        <ellipse
          cx="540"
          cy="905"
          rx="26"
          ry="44"
          fill="#7F1D1D"
          opacity={tarnish > 0.5 ? 0.08 : 0.22}
        />
        <ellipse
          cx="450"
          cy="905"
          rx={145 + shadow * 45}
          ry="24"
          fill="#090D16"
          opacity={0.36 + shadow * 0.2}
          transform="rotate(-14 450 905)"
        />

        {/* Fine branching hairline cracks splintering beneath proud heel */}
        {crackProg > 0.05 && (
          <g transform="translate(540 882)" opacity={Math.min(1, crackProg * 1.4)}>
            <path d="M 0 0 L -22 8 L -56 14 L -94 6 L -132 18" fill="none" stroke="#0F172A" strokeWidth={1.8} />
            <path d="M 0 0 L 28 10 L 64 16 L 104 10 L 140 24" fill="none" stroke="#0F172A" strokeWidth={1.8} />
            <path d="M -22 8 L -38 28 L -58 46" fill="none" stroke="#1E293B" strokeWidth={1.3} />
            <path d="M 28 10 L 42 32 L 70 48" fill="none" stroke="#1E293B" strokeWidth={1.3} />
            <path d="M -56 14 L -78 30 M 64 16 L 88 32" fill="none" stroke="#334155" strokeWidth={1.1} />
          </g>
        )}
      </g>
    </g>
  );
};
LuqmanWisdomMarbleSet.hasForeground = true;

/* ============================================================================
 * SCENE 6: Moderation in Pace & Lowering Voice — Sunlit Garden Path & Water Channel
 * ============================================================================ */
export const LuqmanWisdomGardenSet: SceneSetComponent = ({
  world,
  now,
  uid,
  layer,
  pass = "bg",
}: SceneSetProps) => {
  const rippleProg = (now * 0.45) % 1;
  const leafSway = Math.sin(now * 1.5) * 4;

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.28)}>
          <g transform={`translate(-20 -10) rotate(${leafSway * 0.35})`}>
            <path d="M 0 40 Q 120 95 235 125" fill="none" stroke="#5C3A21" strokeWidth={12} strokeLinecap="round" />
            {[75, 130, 185, 225].map((lx, i) => (
              <g key={i} transform={`translate(${lx} ${62 + i * 16})`}>
                <ellipse cx="0" cy="0" rx="22" ry="8" fill="#4D7C0F" transform="rotate(-18)" />
                <ellipse cx="14" cy="12" rx="18" ry="7" fill="#65A30D" transform="rotate(22)" />
              </g>
            ))}
          </g>
          <g transform={`translate(1100 -10) scale(-1 1) rotate(${-leafSway * 0.35})`}>
            <path d="M 0 40 Q 120 95 235 125" fill="none" stroke="#5C3A21" strokeWidth={12} strokeLinecap="round" />
            {[75, 130, 185, 225].map((lx, i) => (
              <g key={i} transform={`translate(${lx} ${62 + i * 16})`}>
                <ellipse cx="0" cy="0" rx="22" ry="8" fill="#4D7C0F" transform="rotate(-18)" />
                <ellipse cx="14" cy="12" rx="18" ry="7" fill="#65A30D" transform="rotate(22)" />
              </g>
            ))}
          </g>
          <ellipse cx="45" cy="1025" rx="85" ry="38" fill="#475569" />
          <ellipse cx="52" cy="1008" rx="64" ry="18" fill="#4D7C0F" opacity={0.75} />
          <ellipse cx="1035" cy="1025" rx="85" ry="38" fill="#475569" />
          <ellipse cx="1028" cy="1008" rx="64" ry="18" fill="#4D7C0F" opacity={0.75} />
        </g>

        <g transform={layer(1.22)}>
          <DustMotes
            seedPrefix="lw-s6-pollen"
            count={22}
            now={now}
            color="#FEF3C7"
            yMin={160}
            yMax={940}
            driftSpeed={8}
            opacity={0.68}
          />
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-s6-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="48%" stopColor="#FEF3C7" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id={`${uid}-s6-earth`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A68251" />
          <stop offset="55%" stopColor="#8C6A3E" />
          <stop offset="100%" stopColor="#6B4F2B" />
        </linearGradient>
        <linearGradient id={`${uid}-s6-water`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1E5F5B" />
          <stop offset="48%" stopColor="#2A7B74" />
          <stop offset="100%" stopColor="#C9A86A" />
        </linearGradient>
      </defs>

      <g transform={layer(0.08)}>
        <rect x="-320" y="-260" width="1720" height="1220" fill={`url(#${uid}-s6-sky)`} />
        <circle cx="810" cy="310" r="240" fill="#FFFBEB" opacity={0.45} />
        <CloudPuff x={340 + Math.sin(now * 0.2) * 18} y={210} scale={1.1} fill="#FEF3C7" opacity={0.5} />
      </g>

      <g transform={layer(0.24)}>
        <path
          d="M -360 720 Q 120 560 520 620 Q 910 570 1460 665 L 1460 880 L -360 880 Z"
          fill="#B48446"
          opacity={0.72}
        />
        <path
          d="M -360 770 Q 190 655 560 705 Q 920 645 1460 740 L 1460 900 L -360 900 Z"
          fill="#65A30D"
          opacity={0.58}
        />
      </g>

      {/* Plane 3: Gnarled Asymmetric Ancient Olive Trees */}
      <g transform={layer(0.48)}>
        {[
          { x: 165, flip: 1, s: 1.0 },
          { x: 885, flip: -1, s: 0.94 },
        ].map((tree, idx) => (
          <g key={idx} transform={`translate(${tree.x} 785) scale(${tree.flip * tree.s} ${tree.s})`}>
            {/* Knotted trunk and roots */}
            <path
              d="M -28 8 Q -12 -14 -14 -72 Q -16 -128 -36 -175 M 24 8 Q 10 -16 12 -78 Q 14 -135 42 -178"
              fill="none"
              stroke="#4A2E16"
              strokeWidth={14}
              strokeLinecap="round"
            />
            <path
              d="M -12 4 Q 0 -65 -4 -145 Q -2 -178 18 -208"
              fill="none"
              stroke="#6B4423"
              strokeWidth={18}
              strokeLinecap="round"
            />
            {/* Multi-clustered organic olive foliage canopies */}
            <g transform={`rotate(${leafSway * 0.22} 0 -210)`}>
              <ellipse cx="-48" cy="-198" rx="68" ry="38" fill="#3F6212" />
              <ellipse cx="42" cy="-195" rx="72" ry="40" fill="#365314" />
              <ellipse cx="4" cy="-232" rx="84" ry="46" fill="#4D7C0F" />
              <ellipse cx="-24" cy="-244" rx="58" ry="30" fill="#65A30D" />
              <ellipse cx="32" cy="-238" rx="52" ry="26" fill="#84CC16" opacity={0.65} />
              <ellipse cx="14" cy="-254" rx="34" ry="14" fill="#FEF3C7" opacity={0.28} />
            </g>
          </g>
        ))}
      </g>

      {/* Plane 4: Packed Earth Path, Wild Thyme, River Stones & Stone-Lined Water Channel */}
      <g transform={layer(0.84)}>
        <rect x="-320" y="755" width="1720" height="460" fill="#4D7C0F" />
        <path
          d="M -120 1120 L 220 755 L 700 755 L 790 1120 Z"
          fill={`url(#${uid}-s6-earth)`}
        />
        {/* Soft multi-scale dappled sunlight bokeh patches */}
        {Array.from({ length: 14 }).map((_, i) => {
          const bx = 180 + random(`s6-bx-${i}`) * 460;
          const by = 785 + random(`s6-by-${i}`) * 240;
          const rx = 24 + random(`s6-br-${i}`) * 34;
          return (
            <ellipse
              key={i}
              cx={bx + Math.sin(now * 0.8 + i) * 5}
              cy={by}
              rx={rx}
              ry={rx * 0.34}
              fill="#FEF3C7"
              opacity={0.16 + (i % 3) * 0.05}
            />
          );
        })}

        {/* Wild thyme & moss border along left path edge */}
        {[785, 845, 910, 985].map((ty, i) => (
          <g key={i} transform={`translate(${185 - i * 32} ${ty})`}>
            <ellipse cx="0" cy="0" rx="24" ry="10" fill="#3F6212" />
            <circle cx="-8" cy="-4" r="3" fill="#C084FC" opacity={0.85} />
            <circle cx="6" cy="-5" r="2.6" fill="#E9D5FF" opacity={0.85} />
          </g>
        ))}

        {/* Tranquil stone-lined water channel on right */}
        <path
          d="M 725 758 L 990 758 L 1245 1120 L 810 1120 Z"
          fill={`url(#${uid}-s6-water)`}
        />
        {/* Natural limestone coping wall along left edge of water channel */}
        {[0, 1, 2, 3, 4, 5].map((idx) => {
          const y0 = 760 + idx * 54;
          const x0 = 710 + idx * 14;
          return (
            <g key={idx}>
              <polygon
                points={`${x0},${y0} ${x0 + 26},${y0} ${x0 + 38},${y0 + 48} ${x0 + 12},${y0 + 48}`}
                fill={idx % 2 === 0 ? "#94A3B8" : "#64748B"}
                stroke="#334155"
                strokeWidth={1.6}
              />
              <ellipse cx={x0 + 6} cy={y0 + 22} rx={9} ry={5} fill="#65A30D" opacity={0.75} />
            </g>
          );
        })}

        {/* Subtle golden leaf reflections & water caustics */}
        <ellipse cx="905" cy="835" rx="52" ry="18" fill="#84CC16" opacity={0.2} />
        <ellipse cx="945" cy="925" rx="64" ry="22" fill="#FDE68A" opacity={0.18} />

        {/* Gentle expanding water ripple settling into stillness */}
        <g transform="translate(885 885)" opacity={(1 - rippleProg) * (0.45 + world.river * 0.45)}>
          <ellipse
            cx="0"
            cy="0"
            rx={16 + rippleProg * 74}
            ry={5 + rippleProg * 22}
            fill="none"
            stroke="#FEF3C7"
            strokeWidth={2.2}
          />
          <ellipse
            cx="0"
            cy="0"
            rx={8 + rippleProg * 42}
            ry={2.5 + rippleProg * 12}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={1.5}
          />
        </g>
      </g>
    </g>
  );
};
LuqmanWisdomGardenSet.hasForeground = true;

/* ============================================================================
 * SCENE 7: Most Disagreeable of Sounds — Dusk Outcrop, Donkey Silhouette, Dead Acacia & Birds
 * ============================================================================ */
export const LuqmanWisdomDuskSet: SceneSetComponent = ({
  world,
  now,
  uid,
  layer,
  pass = "bg",
}: SceneSetProps) => {
  const twilight = world.shadow;
  const brayActive = world.wind;
  const birdScatter = world.birds;
  const waveRing1 = (now * 1.7) % 1;
  const waveRing2 = (now * 1.7 + 0.5) % 1;
  const headTilt = brayActive > 0.2 ? 22 + Math.sin(now * 14) * 3.5 : -6;

  if (pass === "fg") {
    return (
      <g pointerEvents="none">
        <g transform={layer(1.28)}>
          <path
            d="M 45 1080 L 72 985 M 72 1020 L 118 965 M 68 1035 L 25 970"
            fill="none"
            stroke="#1C1917"
            strokeWidth={4}
            strokeLinecap="round"
          />
          <path
            d="M 1035 1080 L 1008 985 M 1008 1020 L 962 965 M 1012 1035 L 1055 970"
            fill="none"
            stroke="#1C1917"
            strokeWidth={4}
            strokeLinecap="round"
          />
        </g>
        <g transform={layer(1.22)}>
          <DustMotes
            seedPrefix="lw-s7-dust"
            count={16}
            now={now}
            color="#D97706"
            yMin={360}
            yMax={950}
            driftSpeed={18}
            opacity={0.42 * (1 - twilight * 0.55)}
          />
        </g>
      </g>
    );
  }

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-s7-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={twilight > 0.6 ? "#111827" : "#4B5563"} />
          <stop offset="55%" stopColor={twilight > 0.6 ? "#1F2937" : "#78350F"} />
          <stop offset="100%" stopColor={twilight > 0.6 ? "#374151" : "#B45309"} />
        </linearGradient>
        <linearGradient id={`${uid}-s7-ground`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#785C3A" />
          <stop offset="45%" stopColor="#574128" />
          <stop offset="100%" stopColor="#291D12" />
        </linearGradient>
      </defs>

      <g transform={layer(0.08)}>
        <rect x="-320" y="-260" width="1720" height="1220" fill={`url(#${uid}-s7-sky)`} />
        <ellipse cx="540" cy="680" rx="580" ry="180" fill="#B45309" opacity={0.32 * (1 - twilight * 0.7)} />
      </g>

      <g transform={layer(0.22)}>
        <path
          d="M -360 765 L -110 660 L 180 680 L 420 645 L 740 675 L 1060 635 L 1460 725 L 1460 880 L -360 880 Z"
          fill="#3F2E21"
          opacity={0.85}
        />
      </g>

      {/* Plane 3: Gnarled Dead Acacia Skeleton & Startled Birds */}
      <g transform={layer(0.52)}>
        <g transform="translate(240 822)">
          {/* Exposed desert roots */}
          <path d="M -34 12 Q -14 0 -4 -12 M 28 12 Q 12 0 4 -12" fill="none" stroke="#1C1917" strokeWidth={7} strokeLinecap="round" />
          {/* Gnarled trunk splitting into flat-topped umbrella acacia limbs */}
          <path
            d="M 0 4 Q -12 -65 -4 -130 Q 12 -168 48 -198 M -4 -130 Q -36 -165 -72 -194 M 18 -155 Q 68 -178 112 -192"
            fill="none"
            stroke="#1C1917"
            strokeWidth={11}
            strokeLinecap="round"
          />
          {/* Fine dry twigs & thorny umbrella crown */}
          <path
            d="M -72 -194 Q -105 -206 -132 -202 M -72 -194 Q -52 -218 -38 -226 M 48 -198 Q 32 -224 18 -232 M 48 -198 Q 84 -216 118 -214 M 112 -192 Q 142 -200 165 -194"
            fill="none"
            stroke="#1C1917"
            strokeWidth={4.5}
            strokeLinecap="round"
          />
        </g>

        <g opacity={Math.max(0.15, 1 - twilight * 0.5)}>
          {Array.from({ length: 12 }).map((_, i) => {
            const rx = random(`s7-bx-${i}`);
            const ry = random(`s7-by-${i}`);
            const bx = 215 + rx * 280 - birdScatter * (110 + rx * 220);
            const by = 565 - ry * 95 - birdScatter * (190 + ry * 240);
            const flap = Math.sin(now * 16 + i * 1.9) * 7;
            return (
              <path
                key={i}
                d={`M ${bx - 13} ${by + flap} Q ${bx - 6} ${by - 7} ${bx} ${by} Q ${bx + 6} ${by - 7} ${bx + 13} ${by + flap}`}
                fill="none"
                stroke="#0F172A"
                strokeWidth={2.5}
                strokeLinecap="round"
              />
            );
          })}
        </g>
      </g>

      {/* Plane 4: Dusty Rocky Outcrop & Stark Silhouetted Braying Donkey */}
      <g transform={layer(0.86)}>
        <path
          d="M -260 1140 L -260 885 L 220 845 L 490 818 L 725 805 L 975 848 L 1340 905 L 1340 1140 Z"
          fill={`url(#${uid}-s7-ground)`}
        />
        <path d="M 310 895 L 365 925 L 340 955" fill="none" stroke="#1C1917" strokeWidth={2.2} opacity={0.55} />
        <path d="M 740 905 L 795 935 L 845 925" fill="none" stroke="#1C1917" strokeWidth={2.2} opacity={0.55} />

        {/* Stark high-contrast donkey silhouette on rocky outcrop */}
        <g transform="translate(690 816)">
          <ellipse cx="-6" cy="8" rx="78" ry="13" fill="#090D16" opacity={0.45} />
          {/* Rear & front legs */}
          <path d="M 38 -24 L 46 6 L 56 6 L 50 -24 Z" fill="#0F172A" />
          <path d="M 18 -20 L 14 7 L 23 7 L 29 -18 Z" fill="#1E293B" />
          <path d="M -36 -24 L -40 7 L -30 7 L -26 -22 Z" fill="#0F172A" />
          <path d="M -52 -20 L -60 6 L -50 6 L -42 -20 Z" fill="#1E293B" />
          {/* Tail */}
          <path d="M 52 -42 Q 74 -26 70 2" fill="none" stroke="#0F172A" strokeWidth={4} strokeLinecap="round" />
          <ellipse cx="70" cy="4" rx="4.5" ry="7" fill="#090D16" />
          {/* Body silhouette */}
          <path
            d="M -52 -34 C -54 -56 -36 -66 -12 -64 C 14 -62 36 -58 50 -46 C 58 -36 56 -22 46 -18 L -42 -20 C -50 -22 -52 -28 -52 -34 Z"
            fill="#111827"
            stroke="#F59E0B"
            strokeOpacity={0.25}
            strokeWidth={1.5}
          />
          {/* Articulated neck & braying head */}
          <g transform={`translate(-42 -48) rotate(${headTilt})`}>
            <path d="M -10 12 L -22 -34 L 4 -38 L 16 8 Z" fill="#111827" />
            {/* Long donkey ears */}
            <path d="M -12 -36 L -2 -68 L 4 -34 Z" fill="#0F172A" />
            <path d="M -18 -34 L -14 -66 L -6 -34 Z" fill="#111827" />
            {/* Muzzle & open braying jaw */}
            <path d="M -18 -34 L -56 -24 L -52 -14 L -14 -18 Z" fill="#111827" />
            <path d="M -18 -18 L -48 -10 L -45 -4 L -12 -10 Z" fill="#090D16" />
          </g>
        </g>

        {/* Translucent acoustic heat-haze distortion arcs during the bray */}
        {brayActive > 0.2 && (
          <g transform="translate(590 715)" opacity={brayActive * 0.65}>
            <path
              d={`M ${-25 - waveRing1 * 95} ${-45 - waveRing1 * 65} Q ${-60 - waveRing1 * 125} 0 ${-25 - waveRing1 * 95} ${45 + waveRing1 * 65}`}
              fill="none"
              stroke="#F59E0B"
              strokeWidth={3 * (1 - waveRing1)}
              strokeLinecap="round"
              opacity={(1 - waveRing1) * 0.75}
            />
            <path
              d={`M ${-20 - waveRing2 * 85} ${-38 - waveRing2 * 55} Q ${-52 - waveRing2 * 112} 0 ${-20 - waveRing2 * 85} ${38 + waveRing2 * 55}`}
              fill="none"
              stroke="#CBD5E1"
              strokeWidth={2.2 * (1 - waveRing2)}
              strokeLinecap="round"
              opacity={(1 - waveRing2) * 0.6}
            />
          </g>
        )}
      </g>
    </g>
  );
};
LuqmanWisdomDuskSet.hasForeground = true;
