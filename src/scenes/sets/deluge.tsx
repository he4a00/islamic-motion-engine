import React from "react";
import type { SceneSetProps } from "./types";

export const DelugeSet: React.FC<SceneSetProps> = ({
  pal: _pal,
  world,
  now,
  uid,
  layer,
  pass = "bg",
}) => {
  // Wave & Ocean Dynamics
  const waveSpeed = now * 2.2;
  const shipPitch = Math.sin(now * 1.5) * 1.8;
  const shipHeave = Math.cos(now * 1.5) * 6;
  const shipSway = Math.sin(now * 1.5) * 4;
  const lanternSway = Math.sin(now * 2.8) * 12;

  // Climax Wave Surge for Beat 5 (وَحَالَ بَيْنَهُمَا الْمَوْجُ)
  const wavePower = world.waves ?? 1.0;
  const isSurge = wavePower > 1.4;
  const surgeProgress = Math.min(1, Math.max(0, (wavePower - 1.2) / 0.8));

  // Breaker crest height
  const breakerY = 660 - surgeProgress * 290 + Math.sin(waveSpeed * 1.2) * 14;

  // Lightning periodic flash
  const lightningCycle = (now * 0.72) % 8;
  const isLightning = lightningCycle > 7.74 && lightningCycle < 7.88;
  const skyFlashOpacity = isLightning ? 0.38 : 0;

  // =========================================================================
  // BACKGROUND PASS: Sky, Distant Mountain, Distant Ocean, Ark Rear & Interior
  // =========================================================================
  if (pass === "bg") {
    return (
      <>
        <defs>
          {/* Tempestuous Storm Sky */}
          <linearGradient id={`sky-deluge-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#02050b" />
            <stop offset="30%" stopColor="#060f1b" />
            <stop offset="65%" stopColor="#0c1a2c" />
            <stop offset="100%" stopColor="#14263a" />
          </linearGradient>

          {/* Deep Ocean Water Gradient */}
          <linearGradient id={`ocean-deep-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#183852" />
            <stop offset="25%" stopColor="#0d2437" />
            <stop offset="65%" stopColor="#06131f" />
            <stop offset="100%" stopColor="#01050a" />
          </linearGradient>

          {/* Ark Teak Wood Gradient */}
          <linearGradient id={`ark-teak-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#482b15" />
            <stop offset="45%" stopColor="#331c0c" />
            <stop offset="85%" stopColor="#201006" />
            <stop offset="100%" stopColor="#120803" />
          </linearGradient>

          {/* Distant Mountain Basalt with Atmospheric Depth */}
          <linearGradient id={`distant-mountain-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2a394a" />
            <stop offset="35%" stopColor="#1c2734" />
            <stop offset="75%" stopColor="#101822" />
            <stop offset="100%" stopColor="#080e14" />
          </linearGradient>

          {/* Lit Rock Facet Gradient (Wet Storm Sheen) */}
          <linearGradient id={`rock-facet-lit-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3d5168" />
            <stop offset="50%" stopColor="#2b3b4d" />
            <stop offset="100%" stopColor="#1b2633" />
          </linearGradient>

          {/* Shadow Rock Facet Gradient */}
          <linearGradient id={`rock-facet-shadow-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#121a24" />
            <stop offset="60%" stopColor="#0a0f16" />
            <stop offset="100%" stopColor="#05080c" />
          </linearGradient>

          {/* Atmospheric Mountain Mist */}
          <linearGradient id={`mountain-mist-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#14263a" stopOpacity={0} />
            <stop offset="40%" stopColor="#14263a" stopOpacity={0.45} />
            <stop offset="100%" stopColor="#0c1a2c" stopOpacity={0.85} />
          </linearGradient>

          {/* Sea Foam Gradient */}
          <linearGradient id={`foam-grad-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8cb3d2" stopOpacity={0.6} />
            <stop offset="25%" stopColor="#ffffff" stopOpacity={0.95} />
            <stop offset="60%" stopColor="#f1f5f9" stopOpacity={0.98} />
            <stop offset="85%" stopColor="#ffffff" stopOpacity={0.95} />
            <stop offset="100%" stopColor="#7ba3c4" stopOpacity={0.6} />
          </linearGradient>
        </defs>

        {/* ===================================================================== */}
        {/* Layer 0.10: Tempestuous Sky & Distant Thunderclouds                   */}
        {/* ===================================================================== */}
        <g transform={layer(0.10)}>
          <rect x={-80} y={-40} width={1240} height={1060} fill={`url(#sky-deluge-${uid})`} />

          {/* Lightning flash across sky */}
          <rect
            x={-80}
            y={-40}
            width={1240}
            height={1060}
            fill="#c7d2fe"
            opacity={skyFlashOpacity}
            pointerEvents="none"
          />

          {/* Heavy scudding storm clouds */}
          <path
            d="M -60 160
               C 120 100 320 120 460 170
               C 620 90 840 110 980 180
               C 1080 110 1180 130 1240 190
               L 1240 380 L -60 380 Z"
            fill="#050a12"
            opacity={0.92}
          />
          <path
            d="M 20 220
               C 180 150 380 170 520 230
               C 700 150 900 160 1040 230
               C 1140 170 1200 180 1260 240
               L 1260 440 L 20 440 Z"
            fill="#091320"
            opacity={0.82}
          />

          {/* Distant lightning bolt */}
          {isLightning && (
            <path
              d="M 880 80 L 865 170 L 890 180 L 845 280 L 865 290 L 815 400"
              fill="none"
              stroke="#ffffff"
              strokeWidth={3.2}
              strokeLinecap="round"
              filter="drop-shadow(0 0 14px #60a5fa)"
            />
          )}
        </g>

        {/* ===================================================================== */}
        {/* Layer 0.16: THE TOWERING CRAGGY MOUNTAIN (جبل سحيق - عمق وتفاصيل صخرية) */}
        {/* ﴿ وَكَانَ فِي مَعْزِلٍ ﴾ ﴿ سَآوِي إِلَىٰ جَبَلٍ يَعْصِمُنِي مِنَ الْمَاءِ ﴾ */}
        {/* ===================================================================== */}
        <g transform={layer(0.16)}>
          {/* 1. Background Secondary Ridge (Deep atmospheric distance) */}
          <path
            d="M 800 850
               L 830 520
               L 860 350
               L 895 210
               L 925 105
               L 950 170
               L 990 320
               L 1040 500
               L 1090 700
               L 1120 850 Z"
            fill="#121b26"
            opacity={0.7}
          />

          {/* 2. Main Massive Basalt Crag Silhouette */}
          <path
            d="M 735 860
               L 755 760
               L 780 680
               L 805 590
               L 835 480
               L 865 375
               L 895 260
               L 925 125
               L 945 165
               L 970 245
               L 1000 340
               L 1035 450
               L 1075 580
               L 1120 720
               L 1165 860 Z"
            fill={`url(#distant-mountain-${uid})`}
            stroke="#070c12"
            strokeWidth={3.5}
            strokeLinejoin="round"
          />

          {/* 3. Wet Stone Lit Facets (Western storm-facing rock plates) */}
          {/* Upper Peak Facets */}
          <polygon
            points="925,125 895,260 920,245"
            fill={`url(#rock-facet-lit-${uid})`}
            opacity={0.85}
          />
          <polygon
            points="895,260 865,375 890,360 920,245"
            fill={`url(#rock-facet-lit-${uid})`}
            opacity={0.78}
          />
          {/* Mid Ridge Facets */}
          <polygon
            points="865,375 835,480 865,470 890,360"
            fill={`url(#rock-facet-lit-${uid})`}
            opacity={0.82}
          />
          {/* Lower Crag Facets */}
          <polygon
            points="835,480 805,590 840,580 865,470"
            fill={`url(#rock-facet-lit-${uid})`}
            opacity={0.75}
          />
          <polygon
            points="805,590 780,680 815,670 840,580"
            fill={`url(#rock-facet-lit-${uid})`}
            opacity={0.70}
          />
          <polygon
            points="780,680 755,760 790,750 815,670"
            fill={`url(#rock-facet-lit-${uid})`}
            opacity={0.65}
          />

          {/* 4. Deep Eastern Shadow Gorges & Fissures */}
          <polygon
            points="925,125 945,165 935,250 920,245"
            fill={`url(#rock-facet-shadow-${uid})`}
          />
          <polygon
            points="935,250 970,245 1000,340 965,355 890,360"
            fill={`url(#rock-facet-shadow-${uid})`}
          />
          <polygon
            points="965,355 1000,340 1035,450 990,465 865,470"
            fill={`url(#rock-facet-shadow-${uid})`}
          />
          <polygon
            points="990,465 1035,450 1075,580 1025,595 840,580"
            fill={`url(#rock-facet-shadow-${uid})`}
          />
          <polygon
            points="1025,595 1075,580 1120,720 1060,735 815,670"
            fill={`url(#rock-facet-shadow-${uid})`}
          />

          {/* 5. Geological Stratified Rock Bands (Horizontal & Diagonal compressed strata) */}
          {[
            "M 885 290 Q 920 280 960 270",
            "M 860 340 Q 905 328 975 315",
            "M 845 410 Q 895 395 995 380",
            "M 825 530 Q 885 515 1030 495",
            "M 800 620 Q 870 605 1060 580",
            "M 775 710 Q 855 690 1090 665",
            "M 750 790 Q 840 770 1130 745",
          ].map((dStr, idx) => (
            <path
              key={idx}
              d={dStr}
              fill="none"
              stroke="#3c5067"
              strokeWidth={2.4}
              opacity={0.5}
              strokeLinecap="round"
            />
          ))}

          {/* Deep Vertical Erosion Fissures */}
          <path
            d="M 925 125 L 915 220 L 890 310 L 895 420 L 875 530 L 885 650 L 900 820"
            fill="none"
            stroke="#06090e"
            strokeWidth={3.8}
            strokeLinejoin="round"
          />
          <path
            d="M 945 165 L 965 270 L 950 370 L 970 480 L 945 610 L 960 740 L 980 840"
            fill="none"
            stroke="#080d14"
            strokeWidth={3.2}
            strokeLinejoin="round"
          />

          {/* Rainwater Cascade Runoff Streaks down rock gullies */}
          <path
            d="M 905 240 L 898 330 L 880 430 L 870 510 L 860 620"
            fill="none"
            stroke="#7dd3fc"
            strokeWidth={1.4}
            opacity={0.35}
            strokeDasharray="12 8"
          />

          {/* =================================================================== */}
          {/* THE SON'S ROCKY MOUNTAIN CRAG & SHELF (x: 830 to 1010, y: 470)      */}
          {/* Rugged, natural, organic multi-tiered rock plateau                  */}
          {/* =================================================================== */}
          <g>
            {/* Deep Cavernous Fissure Shadow behind the son */}
            <path
              d="M 850 470
                 C 885 452 945 452 985 468
                 C 960 482 915 480 870 488 Z"
              fill="#040609"
            />

            {/* Stratified Craggy Cliff Outcrop supporting the terrace */}
            <path
              d="M 825 474
                 C 860 467 910 470 950 467
                 C 980 469 1005 468 1020 476
                 C 1010 495 1018 525 1005 555
                 C 990 590 998 625 985 660
                 C 965 675 940 685 915 690
                 C 890 660 870 630 855 595
                 C 840 560 848 525 832 495 Z"
              fill="#1a2532"
              stroke="#06090e"
              strokeWidth={2.8}
              strokeLinejoin="round"
            />

            {/* Stepped weathered rock plates on the cliff face */}
            <path
              d="M 832 495 C 875 492 925 495 970 492 C 995 494 1010 495 1010 495
                 L 1005 522 C 970 520 920 524 875 520 C 850 522 838 520 838 520 Z"
              fill="#253444"
              stroke="#090f16"
              strokeWidth={1.8}
            />
            <path
              d="M 842 535 C 880 532 930 535 975 532 C 995 534 1005 536 1005 536
                 L 995 565 C 960 562 915 566 870 562 C 850 564 845 562 845 562 Z"
              fill="#1d2936"
              stroke="#070c12"
              strokeWidth={1.8}
            />
            <path
              d="M 855 580 C 890 578 935 580 970 578
                 L 965 615 C 930 612 895 616 865 612 Z"
              fill="#15202c"
              stroke="#060a0f"
              strokeWidth={1.8}
            />

            {/* Rugged Natural Plateau (Under the son's feet at x: 920, y: 470) */}
            {/* Left jagged boulder */}
            <path
              d="M 825 474 C 840 460 855 462 868 472 C 865 482 850 488 835 486 Z"
              fill="#37485c"
              stroke="#0c131c"
              strokeWidth={2.0}
            />
            {/* Main standing stone platform */}
            <path
              d="M 865 470
                 C 890 466 935 466 965 469
                 C 962 480 930 484 872 482 Z"
              fill="#42556a"
              stroke="#0e1722"
              strokeWidth={2.0}
            />
            {/* Right crag formation */}
            <path
              d="M 965 469 C 980 463 1005 465 1020 476 C 1012 486 995 488 970 484 Z"
              fill="#304154"
              stroke="#0b1118"
              strokeWidth={2.0}
            />

            {/* Wet rock highlights along the plateau edge */}
            <path
              d="M 828 474 C 865 468 920 469 965 468 C 990 469 1016 475 1016 475"
              fill="none"
              stroke="#8cb3d2"
              strokeWidth={1.8}
              opacity={0.65}
              strokeLinecap="round"
            />
            <path
              d="M 835 496 C 880 493 940 494 998 493"
              fill="none"
              stroke="#607d9b"
              strokeWidth={1.2}
              opacity={0.45}
            />

            {/* Vertical water seepage & fissure clefts down the cliff */}
            <path
              d="M 915 484 L 910 540 L 925 590 L 918 670"
              fill="none"
              stroke="#05070a"
              strokeWidth={2.6}
            />
            <path
              d="M 872 482 L 865 530 L 875 580 L 868 640"
              fill="none"
              stroke="#070a0e"
              strokeWidth={2.2}
            />
            <path
              d="M 962 484 L 970 535 L 958 600 L 965 660"
              fill="none"
              stroke="#06090c"
              strokeWidth={2.2}
            />
          </g>

          {/* 6. Atmospheric Storm Mist wrapping the mountain base */}
          <rect x="710" y="520" width="500" height="340" fill={`url(#mountain-mist-${uid})`} />
        </g>

        {/* ===================================================================== */}
        {/* Layer 0.30: Vast Deep Ocean Horizons & Rolling Swells                  */}
        {/* ===================================================================== */}
        <g transform={layer(0.30)}>
          {/* Broad ocean horizon swell */}
          <path
            d={`M -60 690
                Q ${320 + Math.sin(waveSpeed) * 35} ${590 + Math.cos(waveSpeed) * 28} 620 660
                Q ${880 + Math.cos(waveSpeed) * 35} ${570 + Math.sin(waveSpeed) * 28} 1180 680
                L 1180 920 L -60 920 Z`}
            fill={`url(#ocean-deep-${uid})`}
            opacity={0.82}
          />
          {/* Soft white foam line on distant ocean swell */}
          <path
            d={`M 260 ${605 + Math.cos(waveSpeed) * 24}
                C 360 ${585 + Math.sin(waveSpeed) * 22} 500 ${615 + Math.cos(waveSpeed) * 18} 600 ${660 + Math.sin(waveSpeed) * 14}
                C 490 ${635 + Math.cos(waveSpeed) * 18} 350 ${610 + Math.sin(waveSpeed) * 20} 260 ${605 + Math.cos(waveSpeed) * 24} Z`}
            fill={`url(#foam-grad-${uid})`}
            opacity={0.65}
          />
        </g>

        {/* ===================================================================== */}
        {/* Layer 0.48: THE GRAND ARK REAR HULL & MASTS (خلفية الفلك وصواريه)      */}
        {/* ===================================================================== */}
        <g transform={layer(0.48)}>
          <g
            transform={`translate(${16 + shipSway} ${shipHeave}) rotate(${shipPitch} 280 680)`}
          >
            {/* TALL CENTRAL TIMBER MAST & RIGGING */}
            <rect x="180" y="270" width="16" height="380" fill="#2a1508" stroke="#130803" strokeWidth={2.8} />
            {/* Rigging Crossbeams */}
            <line x1="50" y1="340" x2="310" y2="340" stroke="#381c0c" strokeWidth={8} strokeLinecap="round" />
            <line x1="90" y1="430" x2="270" y2="430" stroke="#381c0c" strokeWidth={6} strokeLinecap="round" />
            {/* Rigging Ropes */}
            <line x1="188" y1="275" x2="-75" y2="635" stroke="#78350f" strokeWidth={2.2} opacity={0.65} />
            <line x1="188" y1="275" x2="480" y2="605" stroke="#78350f" strokeWidth={2.2} opacity={0.65} />
            <line x1="188" y1="340" x2="20" y2="640" stroke="#78350f" strokeWidth={1.6} opacity={0.55} />
            <line x1="188" y1="340" x2="400" y2="628" stroke="#78350f" strokeWidth={1.6} opacity={0.55} />

            {/* PAIR OF CELESTIAL WHITE DOVES ON THE MAST (حمامتان على الصاري) */}
            <g transform="translate(130 325)">
              <path
                d="M 0 0 C 6 -8 18 -10 24 -4 C 20 2 14 6 8 6 C 2 6 -2 3 0 0 Z"
                fill="#f8fafc"
                stroke="#0f172a"
                strokeWidth={1.4}
              />
              <path
                d={`M 10 0 C 14 ${-14 + Math.sin(now * 4) * 4} 24 ${-12 + Math.sin(now * 4) * 4} 18 2 Z`}
                fill="#ffffff"
                stroke="#0f172a"
                strokeWidth={1.4}
              />
              <path
                d="M 28 2 C 34 -6 44 -8 50 -2 C 46 4 40 8 34 8 C 30 8 26 5 28 2 Z"
                fill="#f1f5f9"
                stroke="#0f172a"
                strokeWidth={1.4}
              />
              <path
                d={`M 38 2 C 42 ${-12 + Math.cos(now * 4) * 4} 50 ${-10 + Math.cos(now * 4) * 4} 46 4 Z`}
                fill="#ffffff"
                stroke="#0f172a"
                strokeWidth={1.4}
              />
            </g>

            {/* UPPER DECK TIMBER FLOORING (سطح السفينة الداخلي عند y = 650) */}
            <polygon
              points="-85,648 485,630 490,670 -90,670"
              fill="#221007"
              stroke="#0f0602"
              strokeWidth={3}
            />

            {/* REAR MAIN HULL PLANKS (خلف الشخصيات) */}
            <path
              d="M -85 648
                 C 20 658 170 662 350 652
                 C 435 645 495 625 525 580
                 C 545 625 525 710 480 780
                 C 420 855 280 895 150 895
                 C 30 895 -60 850 -95 785
                 C -115 735 -120 675 -85 648 Z"
              fill={`url(#ark-teak-${uid})`}
              stroke="#120803"
              strokeWidth={4.5}
              strokeLinejoin="round"
            />

            {/* ANIMAL PAIRS IN MID-DECK ILLUMINATED PORTALS */}
            {/* Portal 1: PAIR OF MAJESTIC LIONS (زوجان من الأسود) */}
            <g transform="translate(30 705)">
              <path d="M 0 0 C 0 -18 28 -18 28 0 L 28 26 L 0 26 Z" fill="#b45309" stroke="#160a04" strokeWidth={2.4} />
              <path d="M 3 0 C 3 -15 25 -15 25 0 L 25 23 L 3 23 Z" fill="#fef08a" opacity={0.5} />
              <path d="M 5 24 C 5 15 8 11 13 11 C 16 11 18 13 18 17 L 19 24 Z" fill="#1e1005" />
              <circle cx="12" cy="9" r="4.8" fill="#1e1005" />
              <path d="M 17 24 C 17 18 20 13 24 13 L 25 24 Z" fill="#1e1005" />
            </g>

            {/* Portal 2: PAIR OF RAMS / SHEEP (زوجان من الضأن) */}
            <g transform="translate(170 710)">
              <path d="M 0 0 C 0 -18 28 -18 28 0 L 28 26 L 0 26 Z" fill="#9a3412" stroke="#160a04" strokeWidth={2.4} />
              <path d="M 3 0 C 3 -15 25 -15 25 0 L 25 23 L 3 23 Z" fill="#fef08a" opacity={0.5} />
              <ellipse cx="11" cy="15" rx="6.5" ry="5.5" fill="#1e1005" />
              <circle cx="15" cy="10" r="3.5" fill="#1e1005" />
              <path d="M 14 8 C 12 4 8 5 9 9" fill="none" stroke="#d97706" strokeWidth={1.5} />
              <ellipse cx="21" cy="16" rx="5.5" ry="5" fill="#2d1708" />
              <circle cx="24" cy="12" r="3" fill="#2d1708" />
            </g>

            {/* Portal 3: PAIR OF HORSES / NOBLE BEASTS */}
            <g transform="translate(310 705)">
              <path d="M 0 0 C 0 -18 28 -18 28 0 L 28 26 L 0 26 Z" fill="#9a3412" stroke="#160a04" strokeWidth={2.4} />
              <path d="M 3 0 C 3 -15 25 -15 25 0 L 25 23 L 3 23 Z" fill="#fef08a" opacity={0.5} />
              <path d="M 6 24 L 8 14 C 9 10 14 8 18 12 L 19 24 Z" fill="#1e1005" />
              <path d="M 17 24 L 19 15 C 20 11 24 10 26 13 L 26 24 Z" fill="#291408" />
            </g>
          </g>
        </g>
      </>
    );
  }

  // =========================================================================
  // FOREGROUND PASS: Solid Ark Bulwark Masking, Climax Breaker Wave, Surging Sea
  // (Renders AFTER actors, hiding the characters' lower half inside the vessel!)
  // =========================================================================
  return (
    <>
      {/* ===================================================================== */}
      {/* Layer 1.02: THE SOLID TIMBER BULWARK OF THE ARK (جدار السفينة الأمامي)   */}
      {/* Perfectly conceals Noah & Believers from waist down so they are INSIDE! */}
      {/* ===================================================================== */}
      <g transform={layer(1.0)}>
        <g
          transform={`translate(${16 + shipSway} ${shipHeave}) rotate(${shipPitch} 280 680)`}
        >
          {/* SOLID TEAK BULWARK WALL (Covers from y: 585 down to y: 690) */}
          <path
            d="M -95 586
               C 30 598 180 602 360 594
               C 440 588 495 565 528 520
               L 522 710
               C 460 715 360 720 220 720
               C 80 720 -20 715 -100 705 Z"
            fill="#381d0c"
            stroke="#120803"
            strokeWidth={4.2}
            strokeLinejoin="round"
          />

          {/* SOLID HORIZONTAL BULWARK PLANKS WITH WOOD GRAIN & TEXTURE */}
          {[
            { yStart: 586, yEnd: 618, color: "#4f2b15" },
            { yStart: 618, yEnd: 652, color: "#3f200e" },
            { yStart: 652, yEnd: 692, color: "#4c2813" },
          ].map((plank, pIdx) => (
            <path
              key={pIdx}
              d={`M -95 ${plank.yStart + 2}
                 C 30 ${plank.yStart + 9} 180 ${plank.yStart + 11} 360 ${plank.yStart + 6}
                 C 440 ${plank.yStart} 490 ${plank.yStart - 18} 525 ${plank.yStart - 38}
                 L 522 ${plank.yEnd - 38}
                 C 490 ${plank.yEnd - 18} 440 ${plank.yEnd} 360 ${plank.yEnd + 6}
                 C 180 ${plank.yEnd + 11} 30 ${plank.yEnd + 9} -95 ${plank.yEnd + 2} Z`}
              fill={plank.color}
              stroke="#150802"
              strokeWidth={2.4}
              strokeLinejoin="round"
            />
          ))}

          {/* SOLID TOP GUNWALE RAIL CAPPING BAR (حافة السفينة العلوية المصقولة) */}
          <path
            d="M -98 586
               C 30 598 180 602 360 594
               C 440 588 495 564 528 518
               L 525 528
               C 492 572 438 596 358 602
               C 178 610 28 606 -98 594 Z"
            fill="#6d3e1c"
            stroke="#1a0902"
            strokeWidth={2.6}
            strokeLinejoin="round"
          />

          {/* REINFORCING HEAVY BRONZE & IRON RIBS & STUDS (وَدُسُرٍ) */}
          {[-70, -10, 50, 115, 180, 245, 310, 375, 440, 500].map((rx, idx) => (
            <g key={idx}>
              <line
                x1={rx}
                y1={590}
                x2={rx - 4}
                y2={695}
                stroke="#170c05"
                strokeWidth={5.2}
                opacity={0.75}
              />
              {[605, 634, 665].map((ry, sIdx) => (
                <circle
                  key={sIdx}
                  cx={rx - (ry - 590) * 0.04}
                  cy={ry}
                  r={3.2}
                  fill="#b45309"
                  stroke="#451a03"
                  strokeWidth={1.3}
                />
              ))}
            </g>
          ))}

          {/* HIGH CARVED PROW (مقدمة الفلك الشامخة) */}
          <path
            d="M 495 590
               C 528 545 548 480 540 430
               C 530 425 518 435 512 455
               C 508 490 490 545 465 585 Z"
            fill="#563318"
            stroke="#1a0c04"
            strokeWidth={3.5}
            strokeLinejoin="round"
          />

          {/* SWAYING BRASS STORM LANTERNS ALONG THE RAIL */}
          {[
            { lx: -15, ly: 596 },
            { lx: 360, ly: 594 },
            { lx: 505, ly: 535 },
          ].map((l, idx) => (
            <g key={idx} transform={`translate(${l.lx} ${l.ly})`}>
              <line x1="0" y1="0" x2={lanternSway * 0.4} y2="15" stroke="#1c0d05" strokeWidth={2.2} />
              <g transform={`translate(${lanternSway * 0.4} 15) rotate(${lanternSway * 0.8})`}>
                <circle cx="0" cy="8" r="30" fill={`url(#lantern-bloom-${uid})`} opacity={0.8} />
                <rect x="-4" y="1" width="8" height="12" rx="2" fill="#fef08a" stroke="#78350f" strokeWidth={1.4} />
                <polygon points="-4.5,1 4.5,1 0,-3" fill="#78350f" />
                <polygon points="-4,13 4,13 0,16" fill="#78350f" />
              </g>
            </g>
          ))}

          {/* CUTWATER FOAMING BOW WAVE */}
          <path
            d={`M 440 735
                C 475 ${705 + Math.sin(now * 3) * 8} 520 ${690 + Math.cos(now * 3) * 10} 565 715
                C 535 735 490 745 440 735 Z`}
            fill={`url(#foam-grad-${uid})`}
            opacity={0.85}
          />
        </g>
      </g>

      {/* ===================================================================== */}
      {/* Layer 1.06: THE MIDGROUND MOUNTAIN WAVES & CLIMAX BREAKER WAVE        */}
      {/* In Beat 5 (وَحَالَ بَيْنَهُمَا الْمَوْجُ): Colossal tidal curling wave!     */}
      {/* ===================================================================== */}
      {wavePower > 1.1 && (
        <g transform={layer(1.04)}>
          {/* Dynamic Asymmetric Wave Body curling towards the mountain */}
          <path
            d={`M 420 960
                C 490 850 540 ${breakerY + 60} 630 ${breakerY + 20}
                C 710 ${breakerY - 30} 780 ${breakerY - 50} 850 ${breakerY - 10}
                C 890 ${breakerY + 25} 910 ${breakerY + 90} 880 ${breakerY + 140}
                C 850 ${breakerY + 110} 820 ${breakerY + 80} 770 ${breakerY + 65}
                C 680 ${breakerY + 45} 570 ${breakerY + 100} 480 840
                L 420 960 Z`}
            fill="#122c42"
            stroke="#06121c"
            strokeWidth={3.5}
            strokeLinejoin="round"
          />

          {/* Curling White Foam Lip of the Breaker Wave */}
          <path
            d={`M 570 ${breakerY + 35}
                C 640 ${breakerY - 15} 730 ${breakerY - 45} 810 ${breakerY - 35}
                C 855 ${breakerY - 20} 885 ${breakerY + 10} 895 ${breakerY + 45}
                C 875 ${breakerY + 30} 845 ${breakerY + 10} 800 ${breakerY - 12}
                C 730 ${breakerY - 22} 650 ${breakerY} 570 ${breakerY + 35} Z`}
            fill={`url(#foam-grad-${uid})`}
            stroke="#ffffff"
            strokeWidth={2.4}
          />

          {/* Cascading foam contours */}
          {[620, 680, 740, 800].map((wx, idx) => (
            <path
              key={idx}
              d={`M ${wx} ${breakerY + 15}
                  C ${wx + 15} ${breakerY + 70} ${wx + 22} ${breakerY + 130} ${wx + 28} ${breakerY + 180}`}
              fill="none"
              stroke="#93c5fd"
              strokeWidth={2.2}
              opacity={0.5}
              strokeLinecap="round"
            />
          ))}

          {/* Climax Violent Sea Spray engulfing the mountain ledge in Beat 5 */}
          {isSurge && (
            <g opacity={surgeProgress}>
              {[
                { cx: 730, cy: breakerY - 45, r: 32 },
                { cx: 790, cy: breakerY - 60, r: 42 },
                { cx: 850, cy: breakerY - 30, r: 36 },
                { cx: 890, cy: breakerY + 20, r: 30 },
                { cx: 920, cy: 470, r: 54 }, // Engulfs the son's ledge!
              ].map((sp, idx) => (
                <circle
                  key={idx}
                  cx={sp.cx + Math.sin(now * 5 + idx) * 8}
                  cy={sp.cy + Math.cos(now * 5 + idx) * 6}
                  r={sp.r}
                  fill="#ffffff"
                  opacity={0.8}
                  filter="blur(4px)"
                />
              ))}
            </g>
          )}
        </g>
      )}

      {/* ===================================================================== */}
      {/* Layer 1.15: Wide Foreground Crashing Ocean Waves & Torrential Rain    */}
      {/* ===================================================================== */}
      <g transform={layer(1.10)}>
        {/* Massive sweeping foreground ocean swell */}
        <path
          d={`M -60 810
              Q ${240 + Math.sin(waveSpeed * 1.2) * 50} ${710 + Math.cos(waveSpeed * 1.2) * 35} 580 780
              Q ${880 + Math.cos(waveSpeed * 1.2) * 45} ${690 + Math.sin(waveSpeed * 1.2) * 40} 1160 800
              L 1160 1020 L -60 1020 Z`}
          fill={`url(#ocean-deep-${uid})`}
        />

        {/* Churning white foam across the bottom */}
        <path
          d={`M -40 825
              C 140 ${760 + Math.sin(waveSpeed) * 30} 360 ${740 + Math.cos(waveSpeed) * 35} 570 ${795 + Math.sin(waveSpeed) * 20}
              C 760 ${745 + Math.cos(waveSpeed) * 30} 980 ${760 + Math.sin(waveSpeed) * 25} 1140 820
              C 1000 ${790 + Math.sin(waveSpeed) * 25} 760 ${770 + Math.cos(waveSpeed) * 30} 570 ${815 + Math.sin(waveSpeed) * 20}
              C 360 ${760 + Math.cos(waveSpeed) * 35} 140 ${780 + Math.sin(waveSpeed) * 30} -40 825 Z`}
          fill={`url(#foam-grad-${uid})`}
          opacity={0.92}
        />

        {/* Torrential Driving Rain Streaks (Slashing from top-right to bottom-left) */}
        {Array.from({ length: 48 }, (_, i) => {
          const rx = (i * 26 + ((now * 450) % 1280)) % 1200 - 60;
          const ry = ((i * 32 + now * 720) % 850) + 120;
          return (
            <line
              key={i}
              x1={rx}
              y1={ry}
              x2={rx - 32}
              y2={ry + 74}
              stroke="#7dd3fc"
              opacity={0.5}
              strokeWidth={2.2}
              strokeLinecap="round"
            />
          );
        })}
      </g>
    </>
  );
};

// Flag to inform Stage.tsx that DelugeSet renders a foreground pass after actors!
(DelugeSet as unknown as { hasForeground: boolean }).hasForeground = true;
