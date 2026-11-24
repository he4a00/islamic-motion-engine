import React from "react";
import type { SceneSetProps } from "./types";
import { clamp01 } from "../../engine/theme";
import { interpolateColors } from "remotion";

export const DukhanSet: React.FC<SceneSetProps> = ({
  pal: _pal,
  world,
  now,
  uid,
  layer,
  pass = "bg",
}) => {
  // Environmental Animation Dynamics
  const windFactor = world.wind ?? 0.5;
  const divineLight = world.glow ?? 0.5; // Beat 4: celestial light breaks through
  const fireGlow = world.fire ?? 0.4; // ember intensity

  // Dynamic Peaceful-to-Apocalyptic Shift (Beat 1: peaceful until ~2.6s, then smoke arrives)
  // At now < 2.5s: peaceful morning. From 2.5s to 6.2s: the sky shifts and smoke descends!
  const smokeOnset = clamp01((now - 2.5) / 3.7);
  const smokeProgress = (world.ruin ?? 0.5) * smokeOnset;

  // Light Hellfire Torment for the 4 Disbelievers in the Valley
  // In Beat 2 (44:11: يَغْشَى النَّاسَ ۖ هَٰذَا عَذَابٌ أَلِيمٌ):
  // As the torment strikes ("يغشى الناس عذاب أليم"), the 4 disbelievers in the valley
  // are enveloped in light hellfire (fissures, licking flame tongues, molten glow).
  let fireTorment = 0;
  if (now >= 9.6 && now < 12.0) {
    // Rising as "يَغْشَى النَّاسَ" is recited
    fireTorment = ((now - 9.6) / 2.4) * 0.75;
  } else if (now >= 12.0 && now < 18.2) {
    // Peak light-hellfire torment during "هَٰذَا عَذَابٌ أَلِيمٌ"!
    fireTorment = 0.88 + Math.sin(now * 3.4) * 0.12;
  } else if (now >= 18.2 && now < 26.5) {
    // Smoldering embers & waning flames as they plead "رَّبَّنَا اكْشِفْ عَنَّا الْعَذَابَ"
    fireTorment = Math.max(0.2, 0.65 - ((now - 18.2) / 8.3) * 0.45);
  } else {
    fireTorment = Math.min(0.12, (world.fire ?? 0) * 0.2);
  }
  fireTorment = Math.max(fireTorment, (world.fire ?? 0) * (now >= 9.6 && now < 26.5 ? 0.85 : 0.1));

  // Sky Colors interpolation (From peaceful serene desert dawn to apocalyptic smoke storm)
  const skyTop = interpolateColors(smokeOnset, [0, 1], ["#0f2b48", "#040101"]);
  const skyMid1 = interpolateColors(smokeOnset, [0, 1], ["#1e5b88", "#140602"]);
  const skyMid2 = interpolateColors(smokeOnset, [0, 1], ["#388bbd", "#280f05"]);
  const skyBottom = interpolateColors(smokeOnset, [0, 1], ["#fed7aa", "#3e1707"]);

  // Dynamic smoke churning
  const smokeSway1 = Math.sin(now * 1.2) * 30;
  const smokeSway2 = Math.cos(now * 0.9) * 40;
  const smokeSway3 = Math.sin(now * 1.5 + 2) * 24;

  // Lightning / Apocalyptic cosmic storm flash (active only once smoke arrives)
  const lightningCycle = (now * 0.8) % 7;
  const isFlash = smokeOnset > 0.6 && lightningCycle > 6.78 && lightningCycle < 6.92;
  const skyFlashOpacity = isFlash ? 0.38 : 0;

  // =========================================================================
  // BACKGROUND PASS: Sky, Sun, Distant Mountains, Promontory, Ground
  // =========================================================================
  if (pass === "bg") {
    return (
      <>
        <defs>
          {/* Apocalyptic Smoke Sky Gradient */}
          <linearGradient id={`sky-dukhan-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={skyTop} />
            <stop offset="30%" stopColor={skyMid1} />
            <stop offset="65%" stopColor={skyMid2} />
            <stop offset="100%" stopColor={skyBottom} />
          </linearGradient>

          {/* Peaceful Radiant Sun (Before smoke) */}
          <radialGradient id={`peaceful-sun-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="40%" stopColor="#fef08a" />
            <stop offset="75%" stopColor="#f59e0b" stopOpacity={0.6} />
            <stop offset="100%" stopColor="#d97706" stopOpacity={0} />
          </radialGradient>

          {/* Eclipsed Sun Smoldering Amber Corona (After smoke) */}
          <radialGradient id={`eclipsed-sun-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" />
            <stop offset="60%" stopColor="#120501" />
            <stop offset="82%" stopColor="#d97706" stopOpacity={0.9} />
            <stop offset="100%" stopColor="#78350f" stopOpacity={0} />
          </radialGradient>

          {/* Distant Basalt Mountains Gradient */}
          <linearGradient id={`basalt-mountain-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={interpolateColors(smokeOnset, [0, 1], ["#475569", "#261208"])} />
            <stop offset="50%" stopColor={interpolateColors(smokeOnset, [0, 1], ["#334155", "#190a04"])} />
            <stop offset="100%" stopColor={interpolateColors(smokeOnset, [0, 1], ["#1e293b", "#0c0401"])} />
          </linearGradient>

          {/* Elevated Basalt Promontory (The Prophet's Bluff) */}
          <linearGradient id={`promontory-rock-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4a2c1a" />
            <stop offset="45%" stopColor="#321b0e" />
            <stop offset="100%" stopColor="#180a04" />
          </linearGradient>

          {/* Volumetric Descending Smoke Plumes */}
          <radialGradient id={`smoke-plume-amber-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#682c0b" stopOpacity={0.95} />
            <stop offset="45%" stopColor="#3a1606" stopOpacity={0.88} />
            <stop offset="80%" stopColor="#1a0802" stopOpacity={0.7} />
            <stop offset="100%" stopColor="#0c0301" stopOpacity={0} />
          </radialGradient>

          <radialGradient id={`smoke-plume-dark-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2c1106" stopOpacity={0.96} />
            <stop offset="55%" stopColor="#180903" stopOpacity={0.85} />
            <stop offset="85%" stopColor="#0c0301" stopOpacity={0.55} />
            <stop offset="100%" stopColor="#000000" stopOpacity={0} />
          </radialGradient>

          {/* Celestial Divine Ray of Light (Beat 4: رَسُولٌ مُّبِينٌ) */}
          <linearGradient id={`celestial-beam-${uid}`} x1="0.3" y1="0" x2="0.65" y2="1">
            <stop offset="0%" stopColor="#fef08a" stopOpacity={0.85} />
            <stop offset="35%" stopColor="#f59e0b" stopOpacity={0.5} />
            <stop offset="70%" stopColor="#d97706" stopOpacity={0.2} />
            <stop offset="100%" stopColor="#78350f" stopOpacity={0} />
          </linearGradient>

          {/* Valley Floor Ground Gradient */}
          <linearGradient id={`valley-ground-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={interpolateColors(smokeOnset, [0, 1], ["#78533b", "#2c160b"])} />
            <stop offset="30%" stopColor={interpolateColors(smokeOnset, [0, 1], ["#573b28", "#1e0e06"])} />
            <stop offset="70%" stopColor={interpolateColors(smokeOnset, [0, 1], ["#3b2618", "#140803"])} />
            <stop offset="100%" stopColor={interpolateColors(smokeOnset, [0, 1], ["#23150c", "#080201"])} />
          </linearGradient>

          {/* Light Hellfire Gradients for the 4 disbelievers in torment */}
          <linearGradient id={`light-flame-tongue-${uid}`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#7f1d1d" stopOpacity={0.92} />
            <stop offset="30%" stopColor="#c2410c" stopOpacity={0.88} />
            <stop offset="65%" stopColor="#ea580c" stopOpacity={0.85} />
            <stop offset="90%" stopColor="#f59e0b" stopOpacity={0.8} />
            <stop offset="100%" stopColor="#fef08a" stopOpacity={0.35} />
          </linearGradient>

          <linearGradient id={`light-flame-crest-${uid}`} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#ea580c" stopOpacity={0.9} />
            <stop offset="45%" stopColor="#f97316" stopOpacity={0.85} />
            <stop offset="80%" stopColor="#facc15" stopOpacity={0.8} />
            <stop offset="100%" stopColor="#ffffff" stopOpacity={0.55} />
          </linearGradient>

          <radialGradient id={`magma-underglow-${uid}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.75} />
            <stop offset="35%" stopColor="#ea580c" stopOpacity={0.55} />
            <stop offset="70%" stopColor="#991b1b" stopOpacity={0.25} />
            <stop offset="100%" stopColor="#450a0a" stopOpacity={0} />
          </radialGradient>

          <filter id={`soft-flame-glow-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>

        {/* ===================================================================== */}
        {/* Layer 0.08: Vast Sky, Peaceful Sun turning into Eclipse, Cloud Banks  */}
        {/* ===================================================================== */}
        <g transform={layer(0.08)}>
          <rect x={-120} y={-60} width={1320} height={1100} fill={`url(#sky-dukhan-${uid})`} />

          {/* The Sun: Starts Radiant Peaceful Golden, Transitions into Eclipsed Corona */}
          <g transform="translate(760, 190)">
            {/* Peaceful Sun (Fades out as smoke onset increases) */}
            <g opacity={1 - smokeOnset}>
              <circle cx="0" cy="0" r="95" fill={`url(#peaceful-sun-${uid})`} />
              <circle cx="0" cy="0" r="32" fill="#ffffff" />
            </g>

            {/* Eclipsed Sun (Fades in as smoke onset increases) */}
            <g opacity={smokeOnset}>
              <circle cx="0" cy="0" r="85" fill={`url(#eclipsed-sun-${uid})`} />
              <circle cx="0" cy="0" r="34" fill="#040101" stroke="#f59e0b" strokeWidth={1.8} opacity={0.7} />
            </g>
          </g>

          {/* Lightning / Ominous Atmospheric Flash */}
          <rect
            x={-120}
            y={-60}
            width={1320}
            height={1100}
            fill="#fed7aa"
            opacity={skyFlashOpacity}
            pointerEvents="none"
          />

          {/* Scudding Cloud Banks (Soft white dawn clouds fading to dark storm banks) */}
          <path
            d="M -80 150
               C 140 85 360 115 560 165
               C 760 95 980 105 1220 175
               L 1220 390 L -80 390 Z"
            fill={smokeOnset > 0.3 ? "#090301" : "#ffffff"}
            opacity={smokeOnset > 0.3 ? 0.9 * smokeOnset : 0.3}
          />
        </g>

        {/* ===================================================================== */}
        {/* Layer 0.16: Distant Mountains & Ancient Mudbrick City Towers          */}
        {/* ===================================================================== */}
        <g transform={layer(0.16)}>
          {/* Far Mountain Peaks spanning the wide horizon */}
          <path
            d="M -60 720
               L 100 535 L 240 605 L 390 485 L 560 575
               L 740 455 L 900 555 L 1060 465 L 1220 575
               L 1220 860 L -60 860 Z"
            fill={`url(#basalt-mountain-${uid})`}
            opacity={0.85}
          />

          {/* Distant Ancient Mudbrick Towers & Ramparts of the City in Perspective */}
          <g opacity={0.75} transform="translate(860, 510)">
            {/* Tower 1 */}
            <rect x="0" y="30" width="42" height="95" fill="#180b05" stroke="#0a0402" strokeWidth={1.5} />
            <polygon points="-4,30 46,30 41,16 1,16" fill="#241108" />
            {/* Rampart wall */}
            <rect x="42" y="68" width="95" height="58" fill="#140904" />
            {/* Tower 2 */}
            <rect x="137" y="15" width="48" height="110" fill="#190c05" stroke="#0a0402" strokeWidth={1.5} />
            <polygon points="133,15 189,15 184,3 138,3" fill="#281409" />
            {/* Arrow slits */}
            <rect x="20" y="55" width="5" height="14" fill="#080301" />
            <rect x="158" y="45" width="5" height="15" fill="#080301" />

            {/* Distant Palm Tree Silhouettes at the Oasis Edge */}
            {[
              { px: -40, py: 85 },
              { px: -22, py: 92 },
              { px: 200, py: 88 },
            ].map((palm, pIdx) => (
              <g key={pIdx} transform={`translate(${palm.px} ${palm.py})`}>
                <line x1="0" y1="0" x2="2" y2="40" stroke="#120602" strokeWidth={3} strokeLinecap="round" />
                <path d="M 0 0 Q -15 -8 -25 -2" stroke="#180a03" strokeWidth={2.2} fill="none" />
                <path d="M 0 0 Q 15 -8 25 -2" stroke="#180a03" strokeWidth={2.2} fill="none" />
                <path d="M 0 0 Q -10 -15 -18 -18" stroke="#180a03" strokeWidth={2} fill="none" />
                <path d="M 0 0 Q 10 -15 18 -18" stroke="#180a03" strokeWidth={2} fill="none" />
              </g>
            ))}
          </g>
        </g>

        {/* ===================================================================== */}
        {/* Layer 0.32: VOLUMETRIC SMOKE PLUMES (الدخان المبين الهابط من السماء)   */}
        {/* Billowing, churning volumetric smoke clouds rolling down from heaven  */}
        {/* Animated to appear and descend dynamically as smokeOnset rises!       */}
        {/* ===================================================================== */}
        {smokeOnset > 0.05 && (
          <g transform={layer(0.32)} opacity={smokeOnset}>
            <g transform={`translate(${smokeSway1} ${-60 + smokeOnset * 120 + smokeProgress * 50})`}>
              {/* Upper Massive Billowing Smoke Clouds */}
              <circle cx="280" cy="180" r="160" fill={`url(#smoke-plume-amber-${uid})`} />
              <circle cx="450" cy="140" r="185" fill={`url(#smoke-plume-dark-${uid})`} />
              <circle cx="630" cy="205" r="175" fill={`url(#smoke-plume-amber-${uid})`} />
              <circle cx="810" cy="165" r="195" fill={`url(#smoke-plume-dark-${uid})`} />
              <circle cx="1000" cy="225" r="155" fill={`url(#smoke-plume-amber-${uid})`} />

              {/* Mid Descending Plumes */}
              <circle cx="380" cy="305" r="155" fill={`url(#smoke-plume-dark-${uid})`} opacity={0.88} />
              <circle cx="560" cy="285" r="180" fill={`url(#smoke-plume-amber-${uid})`} opacity={0.92} />
              <circle cx="740" cy="315" r="170" fill={`url(#smoke-plume-dark-${uid})`} opacity={0.88} />
              <circle cx="910" cy="295" r="160" fill={`url(#smoke-plume-amber-${uid})`} opacity={0.85} />
            </g>

            {/* Lower Rolling Heavy Smoke Bank cascading towards the valley */}
            <path
              d={`M -60 450
                  C 150 ${410 + Math.sin(now * 1.5) * 20} 380 ${460 + Math.cos(now * 1.5) * 20} 580 ${430 + Math.sin(now * 1.5) * 20}
                  C 780 ${400 + Math.cos(now * 1.5) * 20} 980 ${440 + Math.sin(now * 1.5) * 20} 1220 420
                  L 1220 680 L -60 680 Z`}
              fill="#120703"
              opacity={0.9 * Math.min(1, smokeOnset * 1.2)}
            />
          </g>
        )}

        {/* ===================================================================== */}
        {/* Layer 1.0: THE ELEVATED BASALT BLUFF & VALLEY FLOOR                   */}
        {/* In the exact same depth layer as characters so feet lock to stone!    */}
        {/* ===================================================================== */}
        <g transform={layer(1.0)}>
          {/* Celestial Divine Light Beam (Active strictly during Beat 4: رَسُولٌ مُّبِينٌ) */}
          {divineLight > 0.82 && (
            <polygon
              points="190,0 270,0 350,680 110,680"
              fill={`url(#celestial-beam-${uid})`}
              opacity={clamp01((divineLight - 0.82) / 0.18)}
            />
          )}

          {/* Elevated Basalt Rocky Bluff (Left side where Prophet stands at x: 230, y: 535) */}
          <g>
            {/* Main Craggy Plateau Massif */}
            <path
              d="M 40 880
                 L 60 630
                 L 110 548
                 C 150 532 230 530 290 538
                 C 330 542 365 552 380 578
                 L 395 650
                 L 430 730
                 L 460 880 Z"
              fill={`url(#promontory-rock-${uid})`}
              stroke="#0a0401"
              strokeWidth={3.8}
              strokeLinejoin="round"
            />

            {/* Stepped Basalt Flagstones on the Bluff under Prophet's feet */}
            {/* Top standing shelf (y: 535 under Prophet's feet) */}
            <polygon
              points="105,548 295,538 375,555 355,575 135,570"
              fill="#4a2e1c"
              stroke="#120803"
              strokeWidth={2.4}
            />
            {/* Plateau front face crag */}
            <polygon
              points="135,570 355,575 375,620 145,610"
              fill="#2e1a0f"
              stroke="#0f0602"
              strokeWidth={2.0}
            />
            {/* Lower terrace step */}
            <polygon
              points="145,610 375,620 395,665 165,655"
              fill="#23130a"
              stroke="#0a0402"
              strokeWidth={2.0}
            />

            {/* Weathered Stone Cleaves & Fissures */}
            <path d="M 210 548 L 205 610 L 220 665 L 215 765" stroke="#080301" strokeWidth={2.4} fill="none" />
            <path d="M 290 542 L 305 615 L 295 685 L 310 785" stroke="#080301" strokeWidth={2.2} fill="none" />
            <path d="M 120 550 L 140 605 L 135 675" stroke="#080301" strokeWidth={2.0} fill="none" />

            {/* Warm rim highlight on the top rocky ledge */}
            <path
              d="M 108 548 C 158 534 230 532 292 538 C 330 542 372 555 372 555"
              fill="none"
              stroke={smokeOnset > 0.4 ? "#d97706" : "#fef08a"}
              strokeWidth={2.2}
              opacity={0.75}
              strokeLinecap="round"
            />
          </g>

          {/* =================================================================== */}
          {/* THE VALLEY PLAIN FLOOR (أرض الوادي حيث يقف الملأ والمكذبون)          */}
          {/* Spanning x: 380 to 1220 at y: 692-704 where the crowd stands        */}
          {/* =================================================================== */}
          <path
            d="M 380 695
               C 520 690 740 694 960 692
               C 1060 690 1140 696 1220 694
               L 1220 950 L 380 950 Z"
            fill={`url(#valley-ground-${uid})`}
            stroke="#0a0401"
            strokeWidth={3}
            strokeLinejoin="round"
          />

          {/* Cracked Earth Fissures running across the valley */}
          {[
            "M 450 715 L 520 710 L 560 725 L 610 718",
            "M 650 708 L 720 715 L 780 706 L 840 712",
            "M 870 705 L 940 712 L 990 705 L 1060 715",
            "M 510 745 L 590 740 L 670 750 L 750 742",
            "M 790 735 L 880 745 L 960 738 L 1040 748",
          ].map((dStr, idx) => (
            <path
              key={idx}
              d={dStr}
              fill="none"
              stroke="#060201"
              strokeWidth={2.2}
              opacity={0.75}
              strokeLinecap="round"
            />
          ))}

          {/* Scattered Basalt Boulders in the Valley */}
          {[
            { bx: 460, by: 720, rx: 16, ry: 10 },
            { bx: 640, by: 725, rx: 22, ry: 13 },
            { bx: 780, by: 715, rx: 18, ry: 11 },
            { bx: 910, by: 722, rx: 25, ry: 14 },
            { bx: 1030, by: 712, rx: 20, ry: 12 },
          ].map((b, idx) => (
            <ellipse
              key={idx}
              cx={b.bx}
              cy={b.by}
              rx={b.rx}
              ry={b.ry}
              fill="#180b05"
              stroke="#080301"
              strokeWidth={1.8}
            />
          ))}

          {/* Light Hellfire Torment on the Valley Floor (Active as torment strikes) */}
          {fireTorment > 0.05 && (
            <g opacity={fireTorment}>
              {/* Broad Radiant Magma Pool beneath the 4 Disbelievers */}
              <ellipse
                cx="750"
                cy="708"
                rx="270"
                ry="38"
                fill={`url(#magma-underglow-${uid})`}
                filter={`url(#soft-flame-glow-${uid})`}
                opacity={0.88 * (0.85 + Math.sin(now * 3.6) * 0.15)}
              />

              {/* Glowing Lava Fissures beneath the 4 actors */}
              <g strokeLinecap="round" strokeLinejoin="round" fill="none">
                {/* Under leader (x: 580) */}
                <path
                  d="M 540 706 Q 568 715 596 708 Q 618 718 635 711"
                  strokeWidth={2.4}
                  stroke="#facc15"
                  opacity={0.92}
                />
                {/* Under slanderer (x: 700) */}
                <path
                  d="M 660 710 Q 690 721 724 712 Q 746 722 765 715"
                  strokeWidth={2.6}
                  stroke="#fbbf24"
                  opacity={0.94}
                />
                {/* Under merchant (x: 810) */}
                <path
                  d="M 770 712 Q 802 723 834 715 Q 858 724 878 717"
                  strokeWidth={2.4}
                  stroke="#f59e0b"
                  opacity={0.9}
                />
                {/* Under follower (x: 930) */}
                <path
                  d="M 890 715 Q 922 725 954 717 Q 974 726 992 720"
                  strokeWidth={2.2}
                  stroke="#ea580c"
                  opacity={0.88}
                />
              </g>

              {/* Rolling Liquid Flame Swell Rising from Ground Behind the 4 */}
              <path
                d={`M 500 715
                    C ${565 + Math.sin(now * 3.2) * 12} ${662 + Math.cos(now * 2.8) * 8} ${625 + Math.cos(now * 3.5) * 10} ${652 + Math.sin(now * 2.5) * 8} 685 ${665 + Math.cos(now * 3.1) * 7}
                    C ${745 + Math.sin(now * 2.7) * 10} ${655 + Math.sin(now * 3.3) * 8} ${815 + Math.cos(now * 3.0) * 12} ${662 + Math.cos(now * 2.6) * 8} 865 ${668 + Math.sin(now * 3.4) * 6}
                    C ${925 + Math.sin(now * 3.1) * 10} ${658 + Math.cos(now * 2.9) * 7} 985 675 1025 715
                    L 1025 745 L 500 745 Z`}
                fill={`url(#light-flame-tongue-${uid})`}
                opacity={0.76 * fireTorment}
              />

              {/* Licking Flame Tongues Behind Each Character */}
              {[
                { cx: 580, cy: 700, w: 32, h: 72, phase: 0 },
                { cx: 700, cy: 704, w: 30, h: 78, phase: 1.4 },
                { cx: 810, cy: 708, w: 28, h: 70, phase: 2.8 },
                { cx: 930, cy: 712, w: 26, h: 66, phase: 4.2 },
              ].map((f, idx) => {
                const sway = Math.sin(now * 4.2 + f.phase) * 10;
                const height = f.h + Math.cos(now * 5.1 + f.phase) * 12;
                return (
                  <path
                    key={`flame-bg-${idx}`}
                    d={`M ${f.cx - f.w * 0.5} ${f.cy}
                        C ${f.cx - f.w * 0.4 + sway * 0.4} ${f.cy - height * 0.4}
                          ${f.cx - f.w * 0.2 + sway * 0.8} ${f.cy - height * 0.75}
                          ${f.cx + sway} ${f.cy - height}
                        C ${f.cx + f.w * 0.2 + sway * 0.7} ${f.cy - height * 0.65}
                          ${f.cx + f.w * 0.4 + sway * 0.3} ${f.cy - height * 0.3}
                          ${f.cx + f.w * 0.5} ${f.cy} Z`}
                    fill={`url(#light-flame-tongue-${uid})`}
                    opacity={0.82 * fireTorment}
                  />
                );
              })}
            </g>
          )}
        </g>
      </>
    );
  }

  // =========================================================================
  // FOREGROUND PASS: Rolling Choking Smoke & Drifting Embers (Active with smoke)
  // (Renders AFTER actors, enveloping the disbelievers' lower bodies in smoke!)
  // =========================================================================
  if (smokeOnset <= 0.05) return null;

  return (
    <>
      <defs>
        {/* Light Hellfire Gradients for the Foreground Pass */}
        <linearGradient id={`fg-flame-tongue-${uid}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#7f1d1d" stopOpacity={0.92} />
          <stop offset="30%" stopColor="#c2410c" stopOpacity={0.88} />
          <stop offset="65%" stopColor="#ea580c" stopOpacity={0.85} />
          <stop offset="90%" stopColor="#f59e0b" stopOpacity={0.8} />
          <stop offset="100%" stopColor="#fef08a" stopOpacity={0.35} />
        </linearGradient>

        <linearGradient id={`fg-flame-crest-${uid}`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#ea580c" stopOpacity={0.9} />
          <stop offset="45%" stopColor="#f97316" stopOpacity={0.85} />
          <stop offset="80%" stopColor="#facc15" stopOpacity={0.8} />
          <stop offset="100%" stopColor="#ffffff" stopOpacity={0.55} />
        </linearGradient>
      </defs>

      {/* ===================================================================== */}
      {/* Layer 1.06: VOLUMETRIC SMOKE & LIGHT HELLFIRE FLAMES (يَغْشَى النَّاسَ) */}
      {/* Licking flames & rolling smoke enveloping the 4 in valley torment      */}
      {/* ===================================================================== */}
      <g transform={layer(1.06)}>
        {/* 1. Low Ground Smoke Layer (Covering feet & shins, not obscuring bodies) */}
        <g opacity={Math.min(1, smokeOnset * 1.1)}>
          <path
            d={`M 380 725
                C ${520 + smokeSway1} ${698 + smokeSway3} ${680 + smokeSway2} ${685 - smokeSway1} 840 ${698 + smokeSway3}
                C ${960 + smokeSway1} ${708 + smokeSway2} 1080 ${692 + smokeSway3} 1220 715
                L 1220 860 L 380 860 Z`}
            fill="#1e0c04"
            opacity={0.82 * smokeOnset}
          />
          <path
            d={`M 420 716
                C ${580 - smokeSway2} ${682 + smokeSway1} ${740 + smokeSway3} ${696 + smokeSway2} 920 ${688 - smokeSway3}
                C ${1020 - smokeSway1} ${678 + smokeSway2} 1120 ${694 + smokeSway1} 1220 700
                L 1220 810 L 420 810 Z`}
            fill="#451c07"
            opacity={0.58 * smokeOnset}
          />
        </g>

        {/* 2. Light Hellfire Tongues In Front of the 4 Disbelievers */}
        {fireTorment > 0.05 && (
          <g opacity={fireTorment}>
            {/* Soft Ambient Fiery Haze bathing the 4 in the valley */}
            <ellipse
              cx="750"
              cy="680"
              rx="260"
              ry="75"
              fill="#ea580c"
              opacity={0.16 * fireTorment}
              filter="blur(14px)"
            />

            {/* Individual Stylized Licking Flames rising over their lower bodies & waists */}
            {[
              // Leader (x: 580, y: 692, scale: 0.56)
              { cx: 566, cy: 708, w: 22, h: 56, phase: 0.2, col: "main" },
              { cx: 586, cy: 705, w: 20, h: 64, phase: 1.8, col: "crest" },
              { cx: 602, cy: 710, w: 18, h: 48, phase: 3.1, col: "main" },

              // Slanderer (x: 700, y: 696, scale: 0.53)
              { cx: 686, cy: 710, w: 20, h: 54, phase: 0.9, col: "crest" },
              { cx: 704, cy: 708, w: 24, h: 68, phase: 2.3, col: "main" },
              { cx: 722, cy: 712, w: 18, h: 50, phase: 4.1, col: "crest" },

              // Merchant (x: 810, y: 700, scale: 0.51)
              { cx: 796, cy: 712, w: 19, h: 52, phase: 1.2, col: "main" },
              { cx: 814, cy: 710, w: 22, h: 65, phase: 2.7, col: "crest" },
              { cx: 832, cy: 714, w: 17, h: 46, phase: 3.9, col: "main" },

              // Follower (x: 930, y: 704, scale: 0.48)
              { cx: 916, cy: 716, w: 18, h: 50, phase: 0.7, col: "crest" },
              { cx: 932, cy: 714, w: 20, h: 60, phase: 2.1, col: "main" },
              { cx: 948, cy: 718, w: 16, h: 44, phase: 3.5, col: "crest" },
            ].map((flame, idx) => {
              const sway = Math.sin(now * 5.4 + flame.phase) * 8;
              const hPulse = flame.h + Math.cos(now * 6.2 + flame.phase) * 10;
              return (
                <g key={`flame-fg-${idx}`}>
                  <path
                    d={`M ${flame.cx - flame.w * 0.5} ${flame.cy}
                        C ${flame.cx - flame.w * 0.4 + sway * 0.4} ${flame.cy - hPulse * 0.4}
                          ${flame.cx - flame.w * 0.2 + sway * 0.8} ${flame.cy - hPulse * 0.75}
                          ${flame.cx + sway} ${flame.cy - hPulse}
                        C ${flame.cx + flame.w * 0.2 + sway * 0.7} ${flame.cy - hPulse * 0.65}
                          ${flame.cx + flame.w * 0.4 + sway * 0.3} ${flame.cy - hPulse * 0.3}
                          ${flame.cx + flame.w * 0.5} ${flame.cy} Z`}
                    fill={flame.col === "crest" ? `url(#fg-flame-crest-${uid})` : `url(#fg-flame-tongue-${uid})`}
                    opacity={0.84}
                  />
                  {/* Golden crest highlight */}
                  <path
                    d={`M ${flame.cx - flame.w * 0.2 + sway * 0.5} ${flame.cy - hPulse * 0.4}
                        C ${flame.cx + sway * 0.8} ${flame.cy - hPulse * 0.8}
                          ${flame.cx + sway} ${flame.cy - hPulse}`}
                    fill="none"
                    stroke="#fef08a"
                    strokeWidth={1.4}
                    strokeLinecap="round"
                    opacity={0.75}
                  />
                </g>
              );
            })}

            {/* Localized Floating Hot Embers directly from the 4 in torment */}
            {Array.from({ length: 20 }, (_, idx) => {
              const charBaseX = [580, 700, 810, 930][idx % 4];
              const seed = idx * 19;
              const drift = Math.sin(now * 3.8 + idx) * 16;
              const riseCycle = (now * 70 + seed) % 190;
              const px = charBaseX + ((idx % 5) - 2) * 12 + drift;
              const py = 705 - riseCycle;
              const pSize = 1.3 + (idx % 3) * 0.7;
              const pAlpha = (1 - riseCycle / 190) * 0.95;
              return (
                <circle
                  key={`torment-spark-${idx}`}
                  cx={px}
                  cy={py}
                  r={pSize}
                  fill={idx % 2 === 0 ? "#fef08a" : "#f97316"}
                  opacity={pAlpha}
                  filter="drop-shadow(0 0 4px #f59e0b)"
                />
              );
            })}
          </g>
        )}
      </g>

      {/* ===================================================================== */}
      {/* Layer 1.18: DRIFTING GLOWING EMBERS & ASH PARTICLES                   */}
      {/* Fierce wind whipping glowing sparks and dark ash across the screen     */}
      {/* ===================================================================== */}
      <g transform={layer(1.12)} opacity={smokeOnset}>
        {/* Glowing Fire Embers */}
        {Array.from({ length: 32 }, (_, i) => {
          const ex = ((i * 38 + now * 180 * windFactor) % 1200) - 50;
          const ey = ((i * 26 + Math.sin(now * 2 + i) * 60 + 380) % 520) + 380;
          const er = (i % 3) * 1.2 + 1.4;
          return (
            <circle
              key={`emb-${i}`}
              cx={ex}
              cy={ey}
              r={er}
              fill={i % 2 === 0 ? "#f59e0b" : "#ef4444"}
              opacity={0.85 * fireGlow}
              filter="drop-shadow(0 0 6px #f59e0b)"
            />
          );
        })}

        {/* Choking Ash Soot Flakes */}
        {Array.from({ length: 28 }, (_, i) => {
          const ax = ((i * 44 + now * 120 * windFactor + 100) % 1200) - 50;
          const ay = ((i * 31 + Math.cos(now * 1.6 + i) * 50 + 320) % 540) + 320;
          return (
            <rect
              key={`ash-${i}`}
              x={ax}
              y={ay}
              width={3.5 + (i % 3)}
              height={2.5 + (i % 2)}
              fill="#080301"
              opacity={0.65}
              transform={`rotate(${now * 40 + i * 15} ${ax} ${ay})`}
            />
          );
        })}
      </g>
    </>
  );
};

// Declare foreground pass for Stage.tsx
(DukhanSet as unknown as { hasForeground: boolean }).hasForeground = true;
