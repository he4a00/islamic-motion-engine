import React, { useId } from "react";
import type { SceneSetProps } from "./types";

export const MountainTajalliCrumbleSet: React.FC<SceneSetProps> = ({
  now,
}) => {
  const uid = useId().replace(/:/g, "");

  // Beat 3 starts at 34.76s and runs until 49.72s (~14.96s duration)
  const beat3Start = 34.76;
  const duration = 14.9;
  const elapsed = Math.max(0, now - beat3Start);
  const p = Math.min(1, Math.max(0, elapsed / duration));

  // Key animation phases with smooth easing curves
  // 1. Tajalli flash: peaks quickly around 1.2s - 4.2s (p ~ 0.08 to 0.30)
  const flashPeak = Math.sin(Math.min(1, p / 0.32) * Math.PI);
  const tajalliIntensity = Math.min(1, Math.max(0, (p - 0.04) / 0.14)) * (1 - Math.max(0, (p - 0.65) / 0.35));

  // 2. Mountain crumble progress: begins at p = 0.16, fully flattened by p = 0.85
  const crumbleProgress = p < 0.16 ? 0 : Math.min(1, Math.pow((p - 0.16) / 0.68, 1.5));

  // 3. Dust cloud expansion & billowing
  const dustIntensity = p < 0.20 ? 0 : Math.min(1, (p - 0.20) / 0.30) * (1 - Math.max(0, (p - 0.88) / 0.12) * 0.35);

  // 4. Ground shockwaves
  const shockwavePulse = Math.sin(now * 8) * (1 - crumbleProgress * 0.7) * (p > 0.15 && p < 0.65 ? 1 : 0);

  return (
    <g>
      <defs>
        {/* Sky during Tajalli: shifts from deep twilight to celestial divine gold-blue illumination */}
        <linearGradient id={`tajalli-sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={0.28 * flashPeak} />
          <stop offset="20%" stopColor="#1e1b4b" />
          <stop offset="55%" stopColor="#2e1065" />
          <stop offset="85%" stopColor="#451a03" />
          <stop offset="100%" stopColor="#1a0e05" />
        </linearGradient>

        {/* Supreme Celestial Tajalli Ray of Divine Light */}
        <linearGradient id={`tajalli-beam-${uid}`} x1="0.5" y1="0" x2="0.5" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={1} />
          <stop offset="25%" stopColor="#fef08a" stopOpacity={0.95} />
          <stop offset="60%" stopColor="#38bdf8" stopOpacity={0.7} />
          <stop offset="85%" stopColor="#fbbf24" stopOpacity={0.4} />
          <stop offset="100%" stopColor="#d97706" stopOpacity={0} />
        </linearGradient>

        {/* Glowing Fissure Plasma Core */}
        <radialGradient id={`fissure-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity={1} />
          <stop offset="30%" stopColor="#fde047" stopOpacity={0.85} />
          <stop offset="70%" stopColor="#f97316" stopOpacity={0.5} />
          <stop offset="100%" stopColor="#000000" stopOpacity={0} />
        </radialGradient>

        {/* Billowing Dust Cloud Texture */}
        <radialGradient id={`dust-puff-${uid}`} cx="45%" cy="45%" r="50%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity={0.75} />
          <stop offset="35%" stopColor="#d4af37" stopOpacity={0.55} />
          <stop offset="70%" stopColor="#854d0e" stopOpacity={0.35} />
          <stop offset="100%" stopColor="#451a03" stopOpacity={0} />
        </radialGradient>

        {/* Pulverized Mountain Ground Gradient */}
        <linearGradient id={`pulverized-earth-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#78533b" />
          <stop offset="35%" stopColor="#4a3120" />
          <stop offset="70%" stopColor="#26170d" />
          <stop offset="100%" stopColor="#0f0905" />
        </linearGradient>
      </defs>

      {/* 1. Backdrop Sky */}
      <rect x="0" y="0" width="1080" height="1080" fill="#090a18" />
      <rect x="0" y="0" width="1080" height="1080" fill={`url(#tajalli-sky-${uid})`} opacity={0.9} />

      {/* 2. Celestial Light Radiance Bloom across the Upper Heavens */}
      <circle
        cx="675"
        cy="180"
        r={380 + tajalliIntensity * 280}
        fill={`url(#fissure-glow-${uid})`}
        opacity={0.8 * tajalliIntensity}
      />

      {/* 3. Distant Background Ridges */}
      <path
        d="M -50 560 L 120 480 L 260 520 L 420 440 L 580 490 L 760 410 L 920 470 L 1120 420 L 1120 780 L -50 780 Z"
        fill="#120c1a"
        opacity={0.8}
      />

      {/* ============================================================== */}
      {/* 4. The Crumbling Mountain Blocks (فَلَمَّا تَجَلَّىٰ رَبُّهُ لِلْجَبَلِ جَعَلَهُ دَكًّا) */}
      {/* ============================================================== */}
      <g id="crumbling-mountain" opacity={1 - crumbleProgress * 0.92}>
        {/* Massive Base Bedrock sinking downward into pulverized earth */}
        <g transform={`translate(0 ${crumbleProgress * 420})`}>
          <path
            d="M 160 780 L 240 680 L 300 690 L 350 590 L 410 530 L 470 545 L 510 430 L 560 380 L 600 395 L 650 320 L 730 330 L 780 380 L 830 345 L 860 400 L 900 490 L 980 590 L 1070 680 L 1140 780 Z"
            fill="#2c1e36"
          />
          <path
            d="M 160 780 L 240 680 L 300 690 L 350 590 L 410 530 L 370 640 L 300 720 L 220 780 Z"
            fill="#554461"
          />
          <path
            d="M 350 590 L 410 530 L 470 545 L 510 430 L 560 380 L 500 480 L 440 590 L 370 640 Z"
            fill="#6b5575"
          />
        </g>

        {/* Detaching Sacred Summit Pinnacle Block (Sinking & Shifting) */}
        <g
          transform={`
            translate(${Math.sin(crumbleProgress * 3.5) * 45} ${crumbleProgress * 540})
            scale(${1 - crumbleProgress * 0.68})
          `}
          style={{ transformOrigin: "675px 180px" }}
        >
          <path
            d="M 600 395 L 650 220 L 675 165 L 705 170 L 730 230 L 780 280 L 730 350 L 630 350 Z"
            fill="#43324d"
            stroke="#fbbf24"
            strokeWidth={tajalliIntensity > 0 ? 3 : 0}
          />
          <path
            d="M 660 195 L 675 165 L 690 170 L 685 210 L 665 205 Z"
            fill="#ffffff"
            opacity={0.85}
          />
        </g>

        {/* Detaching Left Flank Crag Block (Slumping down-left) */}
        <g
          transform={`
            translate(${-crumbleProgress * 110} ${crumbleProgress * 390})
            rotate(${-crumbleProgress * 15} 410 530)
          `}
        >
          <path
            d="M 350 590 L 410 530 L 470 545 L 510 430 L 480 520 L 410 610 Z"
            fill="#5c4664"
            stroke="#fbbf24"
            strokeWidth={tajalliIntensity > 0 ? 2 : 0}
          />
        </g>

        {/* Detaching Right Tower Crag Block (Slumping down-right) */}
        <g
          transform={`
            translate(${crumbleProgress * 125} ${crumbleProgress * 410})
            rotate(${crumbleProgress * 18} 830 245)
          `}
        >
          <path
            d="M 780 280 L 830 245 L 860 300 L 890 390 L 810 390 Z"
            fill="#21152a"
            stroke="#f59e0b"
            strokeWidth={tajalliIntensity > 0 ? 2 : 0}
          />
        </g>

        {/* Luminous Glowing Fracture Crevices (Glowing veins during Tajalli) */}
        {tajalliIntensity > 0.05 && (
          <g opacity={tajalliIntensity}>
            {[
              "M 675 165 L 660 250 L 630 350 L 590 440 L 540 540 L 480 640 L 420 740",
              "M 685 240 L 710 320 L 740 420 L 780 520 L 820 630 L 860 740",
              "M 510 430 L 470 510 L 430 600 L 370 690",
              "M 780 280 L 810 360 L 850 460 L 900 570",
              "M 560 380 L 580 470 L 600 560 L 610 680",
            ].map((vein, vIdx) => (
              <path
                key={`fissure-vein-${vIdx}`}
                d={vein}
                stroke="#ffffff"
                strokeWidth={5 + Math.sin(now * 12 + vIdx) * 1.8}
                fill="none"
                filter="drop-shadow(0 0 10px #fbbf24)"
              />
            ))}
          </g>
        )}
      </g>

      {/* ============================================================== */}
      {/* 5. The Supreme Celestial Tajalli Beam Descending From Heaven */}
      {/* ============================================================== */}
      {tajalliIntensity > 0.02 && (
        <g opacity={tajalliIntensity}>
          {/* Main vertical divine beam descending directly onto the Sacred Summit */}
          <polygon
            points="655,0 695,0 790,780 560,780"
            fill={`url(#tajalli-beam-${uid})`}
            opacity={0.92}
          />
          <polygon
            points="670,0 680,0 710,780 640,780"
            fill="#ffffff"
            opacity={0.98}
          />

          {/* Radiating Divine Beams (Sacred Light Burst from Summit) */}
          {Array.from({ length: 28 }).map((_, rayIdx) => {
            const ang = ((rayIdx * (360 / 28) + now * 12) * Math.PI) / 180;
            const rLen = 420 + (rayIdx % 2 === 0 ? 190 : 70);
            return (
              <line
                key={`tajalli-ray-${rayIdx}`}
                x1={675}
                y1={170}
                x2={675 + Math.cos(ang) * rLen}
                y2={170 + Math.sin(ang) * rLen}
                stroke={rayIdx % 2 === 0 ? "#ffffff" : "#fef08a"}
                strokeWidth={rayIdx % 2 === 0 ? 3.8 : 1.8}
                opacity={0.75}
              />
            );
          })}
        </g>
      )}

      {/* ============================================================== */}
      {/* 6. Cascading Boulders & Pulverized Rock Debris */}
      {/* ============================================================== */}
      {crumbleProgress > 0.1 && (
        <g opacity={Math.min(1, crumbleProgress * 2)}>
          {[
            { x: 620, y: 380, r: 18, dx: -80, dy: 320 },
            { x: 690, y: 320, r: 24, dx: 60, dy: 380 },
            { x: 540, y: 440, r: 16, dx: -120, dy: 290 },
            { x: 760, y: 360, r: 22, dx: 110, dy: 340 },
            { x: 610, y: 520, r: 14, dx: -50, dy: 220 },
            { x: 820, y: 480, r: 20, dx: 130, dy: 260 },
            { x: 480, y: 560, r: 15, dx: -90, dy: 180 },
            { x: 710, y: 590, r: 19, dx: 40, dy: 170 },
          ].map((deb, dIdx) => {
            const rockFall = Math.min(1, Math.max(0, (crumbleProgress - 0.15) / 0.7));
            const currX = deb.x + deb.dx * rockFall;
            const currY = deb.y + deb.dy * Math.pow(rockFall, 1.8);
            return (
              <circle
                key={`rock-debris-${dIdx}`}
                cx={currX}
                cy={currY}
                r={deb.r * (1 - rockFall * 0.45)}
                fill="#2c1e36"
                stroke="#d4af37"
                strokeWidth={1.5}
                opacity={1 - rockFall * 0.3}
              />
            );
          })}
        </g>
      )}

      {/* ============================================================== */}
      {/* 7. Billowing Clouds of Pulverized Desert Dust (جَعَلَهُۥ دَكًّا) */}
      {/* ============================================================== */}
      {dustIntensity > 0.05 && (
        <g opacity={dustIntensity}>
          {[
            { cx: 660, cy: 620, r: 160, driftX: 30, driftY: -40 },
            { cx: 520, cy: 650, r: 190, driftX: -60, driftY: -30 },
            { cx: 800, cy: 640, r: 180, driftX: 70, driftY: -35 },
            { cx: 400, cy: 690, r: 170, driftX: -80, driftY: -20 },
            { cx: 920, cy: 680, r: 160, driftX: 85, driftY: -25 },
            { cx: 620, cy: 520, r: 220, driftX: 20, driftY: -70 },
            { cx: 740, cy: 480, r: 200, driftX: 50, driftY: -60 },
            { cx: 540, cy: 460, r: 180, driftX: -40, driftY: -55 },
            { cx: 670, cy: 380, r: 240, driftX: 10, driftY: -90 },
            { cx: 460, cy: 720, r: 150, driftX: -50, driftY: -15 },
            { cx: 860, cy: 720, r: 160, driftX: 60, driftY: -15 },
            { cx: 680, cy: 710, r: 210, driftX: 15, driftY: -20 },
          ].map((puff, pIdx) => {
            const expansion = 1 + (crumbleProgress * 0.85);
            const driftP = crumbleProgress * 0.9;
            return (
              <circle
                key={`dust-puff-${pIdx}`}
                cx={puff.cx + puff.driftX * driftP + Math.sin(now * 1.5 + pIdx) * 15}
                cy={puff.cy + puff.driftY * driftP}
                r={puff.r * expansion}
                fill={`url(#dust-puff-${uid})`}
                opacity={0.85}
              />
            );
          })}
        </g>
      )}

      {/* ============================================================== */}
      {/* 8. The Leveled Mound (دكاً مستوياً بالأرض) Rising As Mountain Collapses */}
      {/* ============================================================== */}
      {crumbleProgress > 0.4 && (
        <g opacity={Math.min(1, (crumbleProgress - 0.4) / 0.45)}>
          <path
            d="M 120 755 Q 380 730 670 725 Q 920 730 1140 755 L 1140 1080 L 120 1080 Z"
            fill={`url(#pulverized-earth-${uid})`}
          />
          <path
            d="M 120 755 Q 380 730 670 725 Q 920 730 1140 755"
            stroke="#fbbf24"
            strokeWidth={2.5}
            fill="none"
            opacity={0.7}
          />
        </g>
      )}

      {/* ============================================================== */}
      {/* 9. Sacred Valley Floor Bedrock & Ground Fissure Veins */}
      {/* ============================================================== */}
      <path
        d="M 0 755 Q 260 735 520 745 Q 800 730 1080 755 L 1080 1080 L 0 1080 Z"
        fill="#181120"
      />
      <path
        d="M 0 755 Q 260 735 520 745 Q 800 730 1080 755"
        stroke={shockwavePulse !== 0 ? "#f59e0b" : "#4a3b5c"}
        strokeWidth={shockwavePulse !== 0 ? 4 : 2.5}
        fill="none"
        opacity={0.8}
      />
    </g>
  );
};
