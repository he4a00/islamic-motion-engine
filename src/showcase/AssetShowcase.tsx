import React from "react";
import { useCurrentFrame } from "remotion";
import { paletteFor } from "../scenes/palette";
import { Puppet } from "../scenes/puppet";
import { Sandstorm } from "../scenes/effects";
import { BedouinTent } from "../scenes/props/bedouinTent";
import { Camel } from "../scenes/props/camel";
import { Sheep } from "../scenes/props/sheep";
import { WaterWell } from "../scenes/props/waterWell";
import { ClayJars } from "../scenes/props/clayJars";
import { PalmTree } from "../scenes/props/palmTree";
import { CoolFire } from "../scenes/props/coolFire";
import { TempleRuins } from "../scenes/props/templeRuins";
import { StoneAltar } from "../scenes/props/stoneAltar";
import { KaabaFoundation } from "../scenes/props/kaabaFoundation";
import { SacrificialRam } from "../scenes/props/sacrificialRam";
import { FourBirds } from "../scenes/props/fourBirds";
import { ShipVessel } from "../scenes/props/shipVessel";
import { Whale } from "../scenes/props/whale";
import { Horse } from "../scenes/props/horse";
import { PalacePillars } from "../scenes/props/palacePillars";
import { Throne } from "../scenes/props/throne";
import { TreasureChest } from "../scenes/props/treasureChest";
import { Hoopoe } from "../scenes/props/hoopoe";
import { PrayerRug } from "../scenes/props/prayerRug";
import { QuranStand } from "../scenes/props/quranStand";
import { FlameBrazier } from "../scenes/props/flameBrazier";

export const AssetShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const t = (frame % 30) / 30; // 0..1s cycle for animations

  // Select scene based on frame index (0..5)
  const sceneIdx = frame % 6;

  // Banner component for clear educational context
  const renderBanner = (titleAr: string, titleEn: string, assetList: string) => (
    <g transform="translate(540, 1680)">
      {/* Background Plaque */}
      <rect
        x="-480"
        y="-70"
        width="960"
        height="140"
        rx="24"
        fill="#1c1917"
        fillOpacity={0.88}
        stroke="#d97706"
        strokeWidth={2.4}
      />
      {/* Decorative Golden Corner Accents */}
      <polygon points="-470,-60 -450,-60 -470,-40" fill="#fbbf24" />
      <polygon points="470,-60 450,-60 470,-40" fill="#fbbf24" />
      <polygon points="-470,60 -450,60 -470,40" fill="#fbbf24" />
      <polygon points="470,60 450,60 470,40" fill="#fbbf24" />

      {/* Arabic Title */}
      <text
        x="0"
        y="-22"
        textAnchor="middle"
        fontFamily="Amiri, serif"
        fontSize="34"
        fontWeight="bold"
        fill="#fef08a"
      >
        {titleAr}
      </text>

      {/* English Title */}
      <text
        x="0"
        y="14"
        textAnchor="middle"
        fontFamily="sans-serif"
        fontSize="22"
        fontWeight="bold"
        fill="#ffffff"
        letterSpacing="1"
      >
        {titleEn}
      </text>

      {/* Assets Breakdown */}
      <text
        x="0"
        y="45"
        textAnchor="middle"
        fontFamily="sans-serif"
        fontSize="17"
        fill="#cbd5e1"
      >
        {assetList}
      </text>
    </g>
  );

  // ==========================================
  // SCENE 0: DESERT CARAVAN & NOMADIC OASIS
  // ==========================================
  if (sceneIdx === 0) {
    const pal = paletteFor("gold");
    return (
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        {/* Sky Gradient */}
        <defs>
          <linearGradient id="sc0-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d97706" />
            <stop offset="45%" stopColor="#f59e0b" />
            <stop offset="75%" stopColor="#fef08a" />
            <stop offset="100%" stopColor="#ffedd5" />
          </linearGradient>
          <linearGradient id="sc0-ground" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b45309" />
            <stop offset="35%" stopColor="#92400e" />
            <stop offset="100%" stopColor="#451a03" />
          </linearGradient>
        </defs>

        {/* Sky Background */}
        <rect x="0" y="0" width="1080" height="1920" fill="url(#sc0-sky)" />

        {/* Distant Golden Desert Dunes */}
        <path d="M 0 950 Q 320 860 640 920 T 1080 890 L 1080 1920 L 0 1920 Z" fill="#d97706" opacity={0.6} />
        <path d="M 0 1040 Q 420 960 780 1020 T 1080 990 L 1080 1920 L 0 1920 Z" fill="url(#sc0-ground)" />

        {/* Oasis Water Stream */}
        <path
          d="M 180 1310 Q 420 1260 680 1280 T 1080 1260 L 1080 1370 Q 720 1380 320 1350 Z"
          fill="#0284c7"
          opacity={0.85}
        />

        {/* Props & Assets */}
        <PalmTree pal={pal} x={980} y={1050} scale={1.35} t={t} />
        <PalmTree pal={pal} x={880} y={1090} scale={1.1} t={t} />

        {/* Bedouin Black Goat-Hair Tent */}
        <BedouinTent pal={pal} x={240} y={1180} scale={1.45} t={t} />

        {/* Stone Water Well & Clay Jars */}
        <WaterWell pal={pal} x={600} y={1220} scale={1.15} t={t} />
        <ClayJars pal={pal} x={490} y={1240} scale={1.1} t={t} />

        {/* Desert Camel (Dignified Profile Facing Oasis) */}
        <Camel pal={pal} x={910} y={1240} scale={1.15} flip={false} t={t} />

        {/* Grazing Sheep */}
        <Sheep pal={pal} x={420} y={1260} scale={0.9} t={t} />

        {/* Characters: Desert Shepherd & Youth Child */}
        <Puppet
          pal={pal}
          x={730}
          y={1260}
          scale={0.96}
          robe="#78350f"
          sash="#d97706"
          wrap="#fef08a"
          pose="pointingEarth"
          prevPose="stand"
          blend={1}
          flip={true}
          t={t}
          archetype="shepherd"
        />

        <Puppet
          pal={pal}
          x={340}
          y={1275}
          scale={0.92}
          robe="#ffffff"
          sash="#059669"
          wrap="#e2e8f0"
          pose="comforting"
          prevPose="stand"
          blend={1}
          flip={false}
          t={t}
          archetype="child"
        />

        {renderBanner(
          "قافلة الصحراء وواحة البادية",
          "Scene 1: The Desert Caravan & Nomadic Oasis",
          "Assets: Bedouin Tent • Desert Camel • Grazing Sheep • Water Well • Clay Jars • Shepherd & Child Archetypes"
        )}
      </svg>
    );
  }

  // ==========================================
  // SCENE 1: PROPHET IBRAHIM - COOL & PEACEFUL FIRE
  // ==========================================
  if (sceneIdx === 1) {
    const pal = paletteFor("night");
    return (
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sc1-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#09090b" />
            <stop offset="45%" stopColor="#18181b" />
            <stop offset="75%" stopColor="#1e1b4b" />
            <stop offset="100%" stopColor="#2e1065" />
          </linearGradient>
          <linearGradient id="sc1-ground" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1c1917" />
            <stop offset="50%" stopColor="#0c0a09" />
            <stop offset="100%" stopColor="#000000" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width={1080} height={1920} fill="url(#sc1-sky)" />

        {/* Night Stars */}
        {Array.from({ length: 45 }).map((_, sIdx) => (
          <circle
            key={`sc1-star-${sIdx}`}
            cx={(sIdx * 67.3) % 1080}
            cy={(sIdx * 37.1) % 950}
            r={1.2 + (sIdx % 3) * 0.8}
            fill="#ffffff"
            opacity={0.4 + (sIdx % 4) * 0.15}
          />
        ))}

        {/* Temple Ground Plinth Platform */}
        <polygon points="0,1180 1080,1180 1080,1920 0,1920" fill="url(#sc1-ground)" />
        <line x1="0" y1="1180" x2="1080" y2="1180" stroke="#78716c" strokeWidth={3} />

        {/* Divine Noor Shaft descending onto the Cool Fire */}
        <polygon
          points="460,0 620,0 720,1210 360,1210"
          fill="#67e8f9"
          opacity={0.14}
        />
        <polygon
          points="500,0 580,0 640,1210 440,1210"
          fill="#ffffff"
          opacity={0.18}
        />

        {/* Assets: Shattered Babylonian Temple Ruins */}
        <TempleRuins pal={pal} x={240} y={1220} scale={1.25} t={t} />

        {/* Stone Altar with ancient sacrificial base */}
        <StoneAltar pal={pal} x={880} y={1220} scale={1.1} t={t} />

        {/* Miraculous Cool & Peaceful Fire (برداً وسلاماً) */}
        <CoolFire pal={pal} x={540} y={1210} scale={1.5} t={t} />

        {/* Character: Seated Praying Figure (Prophet Ibrahim inside the peaceful fire) */}
        <Puppet
          pal={pal}
          x={680}
          y={1225}
          scale={0.98}
          robe="#f8fafc"
          sash="#10b981"
          wrap="#ffffff"
          pose="seatedPray"
          prevPose="pray"
          blend={1}
          flip={true}
          t={t}
          faceLight={true}
          archetype="elder"
        />

        {/* Character: Monarch in shock & remorse witnessing the miracle */}
        <Puppet
          pal={pal}
          x={360}
          y={1220}
          scale={0.96}
          robe="#701a75"
          sash="#fbbf24"
          wrap="#f59e0b"
          pose="remorse"
          prevPose="stand"
          blend={1}
          flip={false}
          t={t}
          archetype="monarch"
        />

        {renderBanner(
          "نار إبراهيم برداً وسلاماً وأطلال الأصنام",
          "Scene 2: Prophet Ibrahim: The Cool Fire & Temple Ruins",
          "Assets: Cool & Peaceful Fire (Emerald & Petals) • Shattered Idol Temple Ruins • Stone Altar • Seated Prayer & Monarch"
        )}
      </svg>
    );
  }

  // ==========================================
  // SCENE 2: SACRED COVENANT & MOUNTAIN BIRDS
  // ==========================================
  if (sceneIdx === 2) {
    const pal = paletteFor("dawn");
    return (
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sc2-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1e3a8a" />
            <stop offset="40%" stopColor="#0284c7" />
            <stop offset="70%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>
          <linearGradient id="sc2-ground" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#78350f" />
            <stop offset="40%" stopColor="#451a03" />
            <stop offset="100%" stopColor="#1c1917" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width={1080} height={1920} fill="url(#sc2-sky)" />

        {/* Mountain Crags in Background */}
        <polygon points="-80,1190 220,720 520,1190" fill="#44403c" opacity={0.65} />
        <polygon points="460,1190 820,680 1180,1190" fill="#57534e" opacity={0.65} />
        <polygon points="120,1190 540,780 920,1190" fill="#292524" opacity={0.5} />

        {/* Four Mountain Birds Perched on Mountain Pinnacles */}
        <FourBirds pal={pal} x={540} y={880} scale={1.5} t={t} />

        {/* Mountain Ridge Foreground */}
        <polygon points="0,1190 1080,1190 1080,1920 0,1920" fill="url(#sc2-ground)" />

        {/* Holy Kaaba Foundation Stones */}
        <KaabaFoundation pal={pal} x={300} y={1220} scale={1.35} t={t} />

        {/* Sacrificial Horned Ram from Paradise */}
        <SacrificialRam pal={pal} x={780} y={1235} scale={1.3} flip={true} t={t} />

        {/* Elder Patriarch Prophet figure */}
        <Puppet
          pal={pal}
          x={160}
          y={1235}
          scale={0.98}
          robe="#f8fafc"
          sash="#d97706"
          wrap="#fef08a"
          pose="pointingSky"
          prevPose="stand"
          blend={1}
          flip={false}
          t={t}
          archetype="elder"
        />

        {/* Youthful Child Devotee */}
        <Puppet
          pal={pal}
          x={460}
          y={1235}
          scale={0.92}
          robe="#ffffff"
          sash="#0284c7"
          wrap="#cbd5e1"
          pose="bow"
          prevPose="stand"
          blend={1}
          flip={false}
          t={t}
          archetype="child"
        />

        {renderBanner(
          "كبش الفداء وطيور الجبال الأربعة وقواعد البيت",
          "Scene 3: The Sacred Covenant & Four Mountain Birds",
          "Assets: Sacrificial Horned Ram • Four Mountain Birds (Eagle, Dove, Peacock, Raven) • Kaaba Foundation • Elder & Child"
        )}
      </svg>
    );
  }

  // ==========================================
  // SCENE 3: OCEAN VOYAGE, SHIP & COLOSSAL WHALE
  // ==========================================
  if (sceneIdx === 3) {
    const pal = paletteFor("storm");
    return (
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sc3-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f172a" />
            <stop offset="50%" stopColor="#1e293b" />
            <stop offset="85%" stopColor="#0284c7" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
          <linearGradient id="sc3-sea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0369a1" />
            <stop offset="35%" stopColor="#0c4a6e" />
            <stop offset="70%" stopColor="#082f49" />
            <stop offset="100%" stopColor="#020617" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width={1080} height={1920} fill="url(#sc3-sky)" />

        {/* Ocean Surface & Rolling Billows */}
        <polygon points="0,1120 1080,1120 1080,1920 0,1920" fill="url(#sc3-sea)" />

        {/* Cresting Ocean Foam Waves */}
        <path
          d="M 0 1140 Q 270 1080 540 1140 T 1080 1140 L 1080 1200 Q 810 1150 540 1200 T 0 1200 Z"
          fill="#38bdf8"
          opacity={0.45}
        />

        {/* Seafaring Wooden Dhow Ship on Ocean */}
        <ShipVessel pal={pal} x={460} y={1140} scale={1.5} t={t} />

        {/* Colossal Ocean Whale Emerging from the Depths */}
        <Whale pal={pal} x={840} y={1180} scale={1.3} flip={true} t={t} />

        {/* Harbor Stone & Timber Pier */}
        <polygon points="0,1160 260,1160 230,1400 0,1400" fill="#451a03" stroke="#1c1917" strokeWidth={3} />
        <line x1="0" y1="1160" x2="260" y2="1160" stroke="#78350f" strokeWidth={5} />
        {/* Pier support pilings */}
        <line x1="70" y1="1160" x2="70" y2="1380" stroke="#271105" strokeWidth={6} />
        <line x1="170" y1="1160" x2="170" y2="1380" stroke="#271105" strokeWidth={6} />

        {/* Noble Arabian Steed on Harbor Pier */}
        <Horse pal={pal} x={150} y={1200} scale={1.05} t={t} />
        <ClayJars pal={pal} x={225} y={1220} scale={0.9} t={t} />

        {/* Merchant on Deck of Ship Holding Scroll */}
        <Puppet
          pal={pal}
          x={420}
          y={1075}
          scale={0.88}
          robe="#b45309"
          sash="#fbbf24"
          wrap="#78350f"
          pose="holdScroll"
          prevPose="stand"
          blend={1}
          flip={true}
          t={t}
          archetype="merchant"
        />

        {/* Seafarer Calling Out */}
        <Puppet
          pal={pal}
          x={510}
          y={1075}
          scale={0.88}
          robe="#0284c7"
          sash="#f8fafc"
          wrap="#0369a1"
          pose="calling"
          prevPose="stand"
          blend={1}
          flip={false}
          t={t}
          archetype="default"
        />

        {renderBanner(
          "سفينة البحر والحوت العظيم وجواد الشاطئ",
          "Scene 4: The Ocean Voyage & The Colossal Whale",
          "Assets: Seafaring Wooden Vessel • Colossal Ocean Whale • Arabian Horse • Clay Jars • Merchant Archetype"
        )}
      </svg>
    );
  }

  // ==========================================
  // SCENE 4: ROYAL PALACE, THRONE & HOOPOE
  // ==========================================
  if (sceneIdx === 4) {
    const pal = paletteFor("gold");
    return (
      <svg width={1080} height={1920} viewBox="0 0 1080 1920">
        <defs>
          <linearGradient id="sc4-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#78350f" />
            <stop offset="50%" stopColor="#451a03" />
            <stop offset="100%" stopColor="#1c1917" />
          </linearGradient>
          <linearGradient id="sc4-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#b45309" />
            <stop offset="30%" stopColor="#92400e" />
            <stop offset="100%" stopColor="#292524" />
          </linearGradient>
        </defs>

        <rect x="0" y="0" width={1080} height={1920} fill="url(#sc4-wall)" />

        {/* Marble Palace Floor with Inlaid Tile Perspective */}
        <polygon points="0,1140 1080,1140 1080,1920 0,1920" fill="url(#sc4-floor)" />
        <line x1="0" y1="1140" x2="1080" y2="1140" stroke="#fbbf24" strokeWidth={3} />

        {/* Grand Palace Colonnade Pillars Flanking Hall */}
        <PalacePillars pal={pal} x={220} y={980} scale={1.2} t={t} />
        <PalacePillars pal={pal} x={860} y={980} scale={1.2} flip={true} t={t} />

        {/* Golden Royal Throne & Velvet Prayer Rug */}
        <PrayerRug pal={pal} x={540} y={1250} scale={1.25} t={t} />
        <Throne pal={pal} x={540} y={1210} scale={1.3} t={t} />

        {/* Ornate Cedar Treasure Chest with Brass Bands */}
        <TreasureChest pal={pal} x={250} y={1250} scale={1.2} t={t} />

        {/* Hoopoe Bird (Hudhud) Perched with Feathered Crest */}
        <Hoopoe pal={pal} x={740} y={1120} scale={1.2} flip={true} t={t} />

        {/* Seated Monarch on Throne (Sulayman / Royal courtier) */}
        <Puppet
          pal={pal}
          x={540}
          y={1180}
          scale={0.96}
          robe="#701a75"
          sash="#fbbf24"
          wrap="#d97706"
          pose="sitCrossLegged"
          prevPose="stand"
          blend={1}
          flip={false}
          t={t}
          archetype="monarch"
        />

        {/* Elder Court Advisor with Cane and Ledger */}
        <Puppet
          pal={pal}
          x={360}
          y={1240}
          scale={0.95}
          robe="#1e3a8a"
          sash="#fbbf24"
          wrap="#f8fafc"
          pose="holdScroll"
          prevPose="stand"
          blend={1}
          flip={false}
          t={t}
          archetype="elder"
        />

        {/* Courtier / Shepherd Envoy in Reverent Bow */}
        <Puppet
          pal={pal}
          x={820}
          y={1245}
          scale={0.95}
          robe="#78350f"
          sash="#d97706"
          wrap="#fef08a"
          pose="bow"
          prevPose="stand"
          blend={1}
          flip={true}
          t={t}
          archetype="shepherd"
        />

        {renderBanner(
          "أعمدة القصر الملكي والعرش والهدهد وصندوق الذخائر",
          "Scene 5: The Royal Palace & Wisdom Assembly",
          "Assets: Palace Pillars • Royal Throne • Treasure Chest • Noble Hoopoe • Monarch & Elder Archetypes"
        )}
      </svg>
    );
  }

  // ==========================================
  // SCENE 5: SEATED DEVOTION & DESERT SANDSTORM
  // ==========================================
  const pal = paletteFor("gold");
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920">
      <defs>
        <linearGradient id="sc5-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="40%" stopColor="#b45309" />
          <stop offset="80%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <linearGradient id="sc5-sand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b45309" />
          <stop offset="45%" stopColor="#92400e" />
          <stop offset="100%" stopColor="#451a03" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width={1080} height={1920} fill="url(#sc5-sky)" />

      {/* Desert Dunes */}
      <path d="M 0 1020 Q 380 940 760 1000 T 1080 980 L 1080 1920 L 0 1920 Z" fill="#92400e" opacity={0.7} />
      <path d="M 0 1140 Q 450 1080 820 1130 T 1080 1110 L 1080 1920 L 0 1920 Z" fill="url(#sc5-sand)" />

      {/* Active Desert Sandstorm Atmospheric Layer */}
      <Sandstorm t={t * 2 + 1.5} intensity={0.88} pal={pal} />

      {/* Resting Camel in the Sandstorm Background */}
      <Camel pal={pal} x={960} y={1170} scale={0.9} flip={true} t={t} />

      {/* Bronze Flame Brazier with Flickering Flame */}
      <FlameBrazier pal={pal} x={380} y={1250} scale={1.05} t={t} />

      {/* Wooden Rehal Quran Stand */}
      <QuranStand pal={pal} x={690} y={1250} scale={1.05} t={t} />

      {/* 1. LEFT: Three-Quarter Direction Seated Prayer (facing="threeQuarter") */}
      <Puppet
        pal={pal}
        x={220}
        y={1240}
        scale={0.92}
        robe="#f8fafc"
        sash="#059669"
        wrap="#d97706"
        pose="sitPray"
        facing="threeQuarter"
        prevPose="stand"
        blend={1}
        flip={false}
        t={t}
        faceLight={false}
        archetype="default"
      />

      {/* 2. CENTER: Camera-Facing Seated Prayer (facing="camera" - Main Default Direction) */}
      <Puppet
        pal={pal}
        x={540}
        y={1235}
        scale={1.08}
        robe="#f8fafc"
        sash="#059669"
        wrap="#d97706"
        pose="sitPray"
        facing="camera"
        prevPose="stand"
        blend={1}
        flip={false}
        t={t}
        faceLight={false}
        archetype="default"
      />

      {/* 3. RIGHT: Side-Profile Direction Seated Prayer (facing="side" - Reference Posture) */}
      <Puppet
        pal={pal}
        x={850}
        y={1240}
        scale={0.92}
        robe="#f8fafc"
        sash="#059669"
        wrap="#d97706"
        pose="sitPray"
        facing="side"
        prevPose="stand"
        blend={1}
        flip={false}
        t={t}
        faceLight={false}
        archetype="default"
      />

      {renderBanner(
        "جلسة الصلاة باتجاه الكاميرا والاتجاهات المتعددة",
        "Scene 6: Seated Prayer Devotion (Camera-Facing & Multi-Directional)",
        "sitPray: Camera (Front), 3/4 & Side Directions • Kufi Cap & Ochre Vest • Quran Stand • Brazier"
      )}
    </svg>
  );
};
