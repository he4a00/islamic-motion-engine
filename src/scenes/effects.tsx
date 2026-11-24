import React, { useMemo } from "react";
import { clamp01 } from "../engine/theme";
import type { Palette } from "./palette";
import { Puppet } from "./puppet";
import { mulberry32 } from "./random";

export const Pollen: React.FC<{
  t: number;
  intensity: number;
  color: string;
}> = ({ t, intensity, color }) => {
  const motes = useMemo(() => {
    const rand = mulberry32(301);
    return Array.from({ length: 54 }, () => ({
      x: rand() * 1080,
      y: rand() * 900,
      r: 1 + rand() * 2.6,
      speed: 8 + rand() * 20,
      drift: 10 + rand() * 26,
      phase: rand() * Math.PI * 2,
      o: 0.25 + rand() * 0.5,
    }));
  }, []);

  if (intensity <= 0.01) return null;

  return (
    <g opacity={clamp01(intensity)}>
      {motes.map((mote, index) => {
        const y = ((mote.y - t * mote.speed) % 1000 + 1000) % 1000;
        const x = mote.x + Math.sin(t * 0.6 + mote.phase) * mote.drift;
        return (
          <circle
            key={index}
            cx={x}
            cy={y}
            r={mote.r}
            fill={color}
            opacity={mote.o * 0.7}
          />
        );
      })}
    </g>
  );
};

export const WindStreaks: React.FC<{
  t: number;
  intensity: number;
  color: string;
}> = ({ t, intensity, color }) => {
  const streaks = useMemo(() => {
    const rand = mulberry32(307);
    return Array.from({ length: 10 }, () => ({
      x: rand() * 1200,
      y: 350 + rand() * 650,
      len: 60 + rand() * 110,
      speed: 130 + rand() * 190,
      o: 0.1 + rand() * 0.18,
    }));
  }, []);

  if (intensity <= 0.01) return null;

  return (
    <g opacity={clamp01(intensity)}>
      {streaks.map((streak, index) => {
        const x = ((streak.x + t * streak.speed) % 1400) - 160;
        return (
          <path
            key={index}
            d={`M ${x} ${streak.y} C ${x + streak.len * 0.4} ${streak.y - 10}, ${x + streak.len * 0.7} ${streak.y + 8}, ${x + streak.len} ${streak.y - 2}`}
            fill="none"
            stroke={color}
            strokeWidth={2.2}
            strokeLinecap="round"
            opacity={streak.o}
          />
        );
      })}
    </g>
  );
};

export const Birds: React.FC<{
  t: number;
  intensity: number;
  color: string;
}> = ({ t, intensity, color }) => {
  const birds = useMemo(() => {
    const rand = mulberry32(311);
    return Array.from({ length: 5 }, () => ({
      x: rand() * 1080,
      y: 180 + rand() * 260,
      speed: 26 + rand() * 30,
      flap: 6 + rand() * 4,
      phase: rand() * Math.PI * 2,
      s: 0.7 + rand() * 0.6,
    }));
  }, []);

  if (intensity <= 0.01) return null;

  return (
    <g opacity={clamp01(intensity)}>
      {birds.map((bird, index) => {
        const x = ((bird.x + t * bird.speed) % 1320) - 120;
        const wing = Math.sin(t * bird.flap + bird.phase) * 5;
        return (
          <path
            key={index}
            d={`M -13 0 Q -6 ${-8 - wing} 0 0 Q 6 ${-8 - wing} 13 0`}
            fill="none"
            stroke={color}
            strokeWidth={2.6}
            strokeLinecap="round"
            opacity={0.55}
            transform={`translate(${x} ${bird.y + Math.sin(t * 0.8 + bird.phase) * 8}) scale(${bird.s})`}
          />
        );
      })}
    </g>
  );
};

export const SunRays: React.FC<{
  uid: string;
  t: number;
  intensity: number;
  x: number;
  y: number;
}> = ({ uid, t, intensity, x, y }) => {
  if (intensity <= 0.01) return null;

  return (
    <g opacity={clamp01(intensity)}>
      <defs>
        <radialGradient id={`beam-${uid}`}>
          <stop offset="0%" stopColor="#ffe9b0" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#ffe9b0" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#ffe9b0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r="320" fill={`url(#beam-${uid})`} />
      {Array.from({ length: 9 }, (_, index) => {
        const angle = (index / 9) * Math.PI * 2 + t * 0.08;
        const pulse = 0.5 + 0.5 * Math.sin(t * 0.9 + index);
        return (
          <polygon
            key={index}
            points={`${x},${y} ${x + Math.cos(angle - 0.04) * 420},${y + Math.sin(angle - 0.04) * 420} ${x + Math.cos(angle + 0.04) * 420},${y + Math.sin(angle + 0.04) * 420}`}
            fill="#ffe9b0"
            opacity={0.02 + pulse * 0.035}
          />
        );
      })}
    </g>
  );
};

export const DustSwirl: React.FC<{
  t: number;
  intensity: number;
  x: number;
  y: number;
  color: string;
}> = ({ t, intensity, x, y, color }) => {
  const motes = useMemo(() => {
    const rand = mulberry32(317);
    return Array.from({ length: 34 }, () => ({
      angle: rand() * Math.PI * 2,
      radius: 20 + rand() * 90,
      speed: 0.6 + rand() * 1.2,
      rise: 20 + rand() * 80,
      size: 1.6 + rand() * 3.2,
      phase: rand() * Math.PI * 2,
    }));
  }, []);

  if (intensity <= 0.01) return null;

  return (
    <g transform={`translate(${x} ${y})`} opacity={clamp01(intensity)}>
      {motes.map((mote, index) => {
        const angle = mote.angle + t * mote.speed;
        const lift = (mote.rise + t * 12) % 120;
        return (
          <circle
            key={index}
            cx={Math.cos(angle) * (mote.radius + Math.sin(t + mote.phase) * 8)}
            cy={-lift + Math.sin(angle) * 8}
            r={mote.size}
            fill={color}
            opacity={0.45}
          />
        );
      })}
    </g>
  );
};

export const DustFigure: React.FC<{
  t: number;
  progress: number;
  x: number;
  y: number;
  pal: Palette;
}> = ({ t, progress, x, y, pal }) => {
  const particles = useMemo(() => {
    const rand = mulberry32(331);
    return Array.from({ length: 74 }, () => {
      const angle = rand() * Math.PI * 2;
      const radius = 150 + rand() * 170;
      const ty = -8 - rand() * 240;
      const width = 26 + (1 - Math.abs(ty) / 260) * 44;
      return {
        sx: Math.cos(angle) * radius,
        sy: Math.sin(angle) * radius * 0.7,
        tx: (rand() - 0.5) * width * 2,
        ty,
        r: 2 + rand() * 4,
        delay: rand() * 0.35,
      };
    });
  }, []);

  return (
    <g transform={`translate(${x} ${y})`}>
      <g opacity={Math.max(0, (progress - 0.45) / 0.55)}>
        <path
          d="M-26 -150 C-36 -120 -44 -62 -50 8 Q-24 18 0 18 Q24 18 50 8 C44 -62 36 -120 26 -150 Z"
          fill="none"
          stroke={pal.ink}
          strokeWidth={3}
        />
        <circle cx="0" cy="-176" r="21" fill="none" stroke={pal.ink} strokeWidth={3} />
      </g>
      {particles.map((particle, index) => {
        const local = clamp01((progress - particle.delay) / 0.7);
        const eased = 1 - Math.pow(1 - local, 3);
        const px = particle.sx + (particle.tx - particle.sx) * eased;
        const py =
          particle.sy +
          (particle.ty - particle.sy) * eased +
          Math.sin(t * 1.4 + index) * 4 * (1 - eased);
        return (
          <circle
            key={index}
            cx={px}
            cy={py}
            r={particle.r * (1 - eased * 0.28)}
            fill={index % 4 === 0 ? pal.saffron : pal.inkSoft}
            opacity={(0.75 - eased * 0.2) * local}
          />
        );
      })}
    </g>
  );
};

export const Drop: React.FC<{
  uid: string;
  t: number;
  progress: number;
  x: number;
  y: number;
  pal: Palette;
}> = ({ uid, t, progress, x, y, pal }) => {
  if (progress <= 0.01) return null;
  const bob = Math.sin(t * 1.2) * 7 * progress;

  return (
    <g transform={`translate(${x} ${y + bob}) scale(${0.6 + progress * 0.4})`} opacity={clamp01(progress)}>
      <defs>
        <radialGradient id={`dropp-${uid}`}>
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="55%" stopColor={pal.water} stopOpacity="0.5" />
          <stop offset="100%" stopColor={pal.water} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle r="140" fill={`url(#dropp-${uid})`} />
      <path
        d="M0 -92 C 38 -42 54 0 54 28 A 54 54 0 0 1 -54 28 C -54 0 -38 -42 0 -92 Z"
        fill={pal.water}
        stroke={pal.ink}
        strokeWidth={4}
        strokeLinejoin="round"
      />
      <path
        d="M-18 16 C -22 30 -16 44 -4 50"
        fill="none"
        stroke={pal.cream}
        strokeWidth={5}
        strokeLinecap="round"
        opacity="0.8"
      />
    </g>
  );
};

const smooth = (a: number, b: number, x: number): number => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export const Creation: React.FC<{
  uid: string;
  t: number;
  progress: number;
  x: number;
  y: number;
  pal: Palette;
}> = ({ uid, t, progress, x, y, pal }) => {
  const particles = useMemo(() => {
    const rand = mulberry32(401);
    return Array.from({ length: 96 }, () => {
      const startAngle = rand() * Math.PI * 2;
      const startRadius = 150 + rand() * 150;
      const midAngle = rand() * Math.PI * 2;
      const midRadius = 22 + rand() * 34;
      const ty = -8 - rand() * 248;
      const width = 22 + (1 - Math.abs(ty) / 262) * 46;
      const tx = (rand() - 0.5) * width * 2;
      return {
        sx: Math.cos(startAngle) * startRadius,
        sy: Math.sin(startAngle) * startRadius * 0.7 - 40,
        mx: Math.cos(midAngle) * midRadius,
        my: Math.sin(midAngle) * midRadius - 152,
        tx,
        ty,
        r: 2 + rand() * 4.4,
        spin: (rand() - 0.5) * 2.4,
        phase: rand() * Math.PI * 2,
      };
    });
  }, []);

  const p = clamp01(progress);
  if (p <= 0.001) return null;

  const toDrop = smooth(0.16, 0.44, p);
  const toBody = smooth(0.4, 0.72, p);
  const outline = smooth(0.5, 0.68, p);
  const fill = smooth(0.6, 0.9, p);
  const dropFade = smooth(0.18, 0.32, p) * (1 - smooth(0.5, 0.66, p));
  const particleFade = 1 - smooth(0.76, 0.96, p);

  const robePath =
    "M-28 -142 C-40 -108 -48 -48 -52 12 Q-26 22 0 22 Q26 22 52 12 C48 -48 40 -108 28 -142 Z";

  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <clipPath id={`rise-${uid}`}>
          <rect
            x="-70"
            y={24 - 250 * fill}
            width="140"
            height={250 * fill}
          />
        </clipPath>
        <radialGradient id={`born-${uid}`}>
          <stop offset="0%" stopColor="#fff6d8" stopOpacity="0.65" />
          <stop offset="55%" stopColor={pal.saffronLight} stopOpacity="0.22" />
          <stop offset="100%" stopColor={pal.saffronLight} stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cy="-140" r="230" fill={`url(#born-${uid})`} opacity={dropFade} />

      {/* designed halo: rings and rays around the forming man */}
      <g opacity={0.55}>
        <circle
          cy="-140"
          r={176 - 34 * toBody}
          fill="none"
          stroke={pal.ink}
          strokeWidth={2}
          strokeDasharray="2 12"
          opacity={0.4}
        />
        <circle
          cy="-140"
          r={224 - 24 * toBody}
          fill="none"
          stroke={pal.ink}
          strokeWidth={1.6}
          strokeDasharray="2 18"
          opacity={0.25}
        />
        {Array.from({ length: 14 }, (_, index) => {
          const angle = (index / 14) * Math.PI * 2 + t * 0.12;
          const inner = 196 - 20 * toBody;
          const outer = inner + 16 + (index % 2) * 8;
          return (
            <line
              key={index}
              x1={Math.cos(angle) * inner}
              y1={-140 + Math.sin(angle) * inner}
              x2={Math.cos(angle) * outer}
              y2={-140 + Math.sin(angle) * outer}
              stroke={index % 3 === 0 ? pal.saffron : pal.ink}
              strokeWidth={index % 3 === 0 ? 3 : 2}
              strokeLinecap="round"
              opacity={0.5}
            />
          );
        })}
      </g>

      {/* the drop */}
      <g
        transform={`translate(0 ${-152 + Math.sin(t * 1.4) * 5}) scale(${1 - 0.3 * toBody} ${1 + 1.5 * toBody})`}
        opacity={dropFade}
      >
        <path
          d="M0 -64 C 30 -24 44 2 44 22 A 44 44 0 0 1 -44 22 C -44 2 -30 -24 0 -64 Z"
          fill={pal.water}
          stroke={pal.ink}
          strokeWidth={3.6}
          strokeLinejoin="round"
        />
        <path
          d="M-14 10 C -17 22 -12 34 -2 38"
          fill="none"
          stroke={pal.cream}
          strokeWidth={4}
          strokeLinecap="round"
          opacity="0.8"
        />
      </g>

      {/* body outline */}
      <g opacity={outline}>
        <path
          d={robePath}
          fill="none"
          stroke={pal.ink}
          strokeWidth={3.6}
          strokeLinejoin="round"
        />
        <circle
          cx="0"
          cy="-176"
          r="22"
          fill="none"
          stroke={pal.ink}
          strokeWidth={3.4}
        />
        <path
          d="M-8 -160 L-8 -146 M8 -160 L8 -146"
          stroke={pal.ink}
          strokeWidth={2.6}
        />
      </g>

      {/* solidifying body, filling from the feet up */}
      <g clipPath={`url(#rise-${uid})`} opacity={fill}>
        <Puppet
          pal={pal}
          x={0}
          y={0}
          scale={1}
          robe={pal.olive}
          sash={pal.saffronLight}
          wrap={pal.olive}
          pose="stand"
          prevPose="stand"
          blend={1}
          t={t}
          visible={1}
          headwear="turban"
        />
      </g>

      {/* the dust that becomes him */}
      {particles.map((particle, index) => {
        const swirl = Math.sin(t * 2.2 + particle.phase) * (1 - toBody) * 16;
        const q1x = particle.sx + (particle.mx - particle.sx) * toDrop;
        const q1y = particle.sy + (particle.my - particle.sy) * toDrop;
        const spinX = Math.cos(t * particle.spin + particle.phase) * (1 - toBody) * 10;
        const spinY = Math.sin(t * particle.spin + particle.phase) * (1 - toBody) * 8;
        const px = q1x + (particle.tx - q1x) * toBody + swirl + spinX;
        const py = q1y + (particle.ty - q1y) * toBody + spinY;
        return (
          <circle
            key={index}
            cx={px}
            cy={py}
            r={particle.r * (1 - toBody * 0.4)}
            fill={index % 4 === 0 ? pal.saffronLight : pal.inkSoft}
            opacity={(0.75 - toBody * 0.15) * particleFade}
          />
        );
      })}
    </g>
  );
};

export const SkyEvent: React.FC<{
  pal: Palette;
  t: number;
  intensity: number;
  uid: string;
}> = ({ pal, t, intensity, uid }) => {
  const stars = useMemo(() => {
    const rand = mulberry32(419);
    return Array.from({ length: 80 }, () => ({
      x: rand() * 1080,
      y: rand() * 640,
      r: 0.7 + rand() * 1.8,
      phase: rand() * Math.PI * 2,
    }));
  }, []);

  const meteors = useMemo(() => {
    const rand = mulberry32(421);
    return Array.from({ length: 5 }, () => ({
      x: rand() * 900,
      y: rand() * 300,
      speed: 0.25 + rand() * 0.35,
      offset: rand(),
      len: 70 + rand() * 90,
    }));
  }, []);

  if (intensity <= 0.01) return null;

  return (
    <g opacity={clamp01(intensity)}>
      <defs>
        <radialGradient id={`corona-${uid}`}>
          <stop offset="0%" stopColor="#ffeec2" stopOpacity="0.8" />
          <stop offset="38%" stopColor={pal.saffronLight} stopOpacity="0.32" />
          <stop offset="100%" stopColor={pal.saffronLight} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`meteor-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={pal.cream} stopOpacity="0.9" />
          <stop offset="100%" stopColor={pal.cream} stopOpacity="0" />
        </linearGradient>
      </defs>

      {stars.map((star, index) => (
        <circle
          key={index}
          cx={star.x}
          cy={star.y}
          r={star.r}
          fill={pal.cream}
          opacity={0.25 + 0.5 * Math.abs(Math.sin(t * 1.4 + star.phase))}
        />
      ))}

      {/* eclipsed sun */}
      <circle cx="790" cy="300" r="172" fill={`url(#corona-${uid})`} />
      <circle cx="790" cy="300" r="64" fill="#0e1622" opacity="0.96" />
      <circle
        cx="790"
        cy="300"
        r="70"
        fill="none"
        stroke={pal.saffronLight}
        strokeWidth="2.4"
        opacity="0.55"
      />
      <circle
        cx="790"
        cy="300"
        r="84"
        fill="none"
        stroke={pal.saffron}
        strokeWidth="1.2"
        opacity="0.3"
        strokeDasharray="2 10"
      />

      {/* falling stars */}
      {meteors.map((meteor, index) => {
        const progress = (t * meteor.speed + meteor.offset) % 1;
        const x = meteor.x + progress * 520;
        const y = meteor.y + progress * 360;
        const opacity =
          progress < 0.15 ? progress / 0.15 : progress > 0.8 ? (1 - progress) / 0.2 : 1;
        return (
          <line
            key={index}
            x1={x}
            y1={y}
            x2={x - meteor.len}
            y2={y - meteor.len * 0.68}
            stroke={`url(#meteor-${uid})`}
            strokeWidth={2.4}
            strokeLinecap="round"
            opacity={opacity * 0.75}
          />
        );
      })}
    </g>
  );
};

export const Stars: React.FC<{
  t: number;
  intensity: number;
  color: string;
}> = ({ t, intensity, color }) => {
  const stars = useMemo(() => {
    const rand = mulberry32(613);
    return Array.from({ length: 46 }, () => ({
      x: rand() * 1080,
      y: 36 + rand() * 320,
      r: 0.8 + rand() * 1.8,
      phase: rand() * Math.PI * 2,
      speed: 0.4 + rand() * 0.8,
    }));
  }, []);

  if (intensity <= 0.01) return null;

  return (
    <g opacity={clamp01(intensity)}>
      {stars.map((star, index) => (
        <circle
          key={index}
          cx={star.x}
          cy={star.y}
          r={star.r}
          fill={color}
          opacity={0.35 + 0.55 * Math.abs(Math.sin(t * star.speed + star.phase))}
        />
      ))}
    </g>
  );
};

export const Leaves: React.FC<{
  t: number;
  intensity: number;
  pal: Palette;
}> = ({ t, intensity, pal }) => {
  const leaves = useMemo(() => {
    const rand = mulberry32(409);
    return Array.from({ length: 28 }, () => ({
      x: rand() * 1200 - 60,
      y: rand() * 1000,
      speed: 34 + rand() * 54,
      drift: 18 + rand() * 46,
      rot: rand() * 360,
      spin: (rand() - 0.5) * 170,
      size: 7 + rand() * 9,
      phase: rand() * Math.PI * 2,
    }));
  }, []);

  if (intensity <= 0.01) return null;

  return (
    <g opacity={clamp01(intensity)}>
      {leaves.map((leaf, index) => {
        const y = ((leaf.y + t * leaf.speed) % 1120) - 70;
        const x = leaf.x + Math.sin(t * 0.65 + leaf.phase) * leaf.drift;
        return (
          <path
            key={index}
            d="M0 -10 C 8 -5 8 5 0 10 C -8 5 -8 -5 0 -10 Z"
            fill={index % 3 === 0 ? pal.olive : pal.saffronLight}
            stroke={pal.ink}
            strokeWidth={1.6}
            transform={`translate(${x} ${y}) rotate(${leaf.rot + t * leaf.spin}) scale(${leaf.size / 10})`}
            opacity={0.7}
          />
        );
      })}
    </g>
  );
};

export const Rain: React.FC<{
  t: number;
  intensity: number;
  color: string;
}> = ({ t, intensity, color }) => {
  const drops = useMemo(() => {
    const rand = mulberry32(337);
    return Array.from({ length: 80 }, () => ({
      x: rand() * 1200 - 60,
      y: rand() * 1000,
      len: 24 + rand() * 34,
      speed: 600 + rand() * 500,
      o: 0.18 + rand() * 0.32,
    }));
  }, []);

  if (intensity <= 0.01) return null;

  return (
    <g opacity={clamp01(intensity)}>
      {drops.map((drop, index) => {
        const y = ((drop.y + t * drop.speed) % 1120) - 80;
        const x = drop.x + y * 0.1;
        return (
          <line
            key={index}
            x1={x}
            y1={y}
            x2={x - 5}
            y2={y + drop.len}
            stroke={color}
            strokeWidth={2.2}
            strokeLinecap="round"
            opacity={drop.o}
          />
        );
      })}
    </g>
  );
};

export const Lightning: React.FC<{
  t: number;
  intensity: number;
  color: string;
}> = ({ t, intensity, color }) => {
  const flash = Math.max(0, Math.sin(t * 3.1) + Math.sin(t * 7.3) - 1.7);
  if (flash <= 0 || intensity <= 0.01) return null;

  return (
    <g opacity={Math.min(0.9, flash * 0.7) * clamp01(intensity)}>
      <path
        d="M 700 120 L 660 320 L 706 314 L 646 500"
        fill="none"
        stroke={color}
        strokeWidth={6}
        strokeLinejoin="round"
      />
      <path
        d="M 700 120 L 660 320 L 706 314 L 646 500"
        fill="none"
        stroke="#fff8e2"
        strokeWidth={2}
        strokeLinejoin="round"
      />
    </g>
  );
};

export const Fire: React.FC<{
  t: number;
  intensity: number;
  x: number;
  y: number;
  pal: Palette;
}> = ({ t, intensity, x, y, pal }) => {
  const embers = useMemo(() => {
    const rand = mulberry32(347);
    return Array.from({ length: 18 }, () => ({
      x: (rand() - 0.5) * 120,
      speed: 40 + rand() * 80,
      size: 1.5 + rand() * 3,
      phase: rand() * Math.PI * 2,
      drift: (rand() - 0.5) * 30,
    }));
  }, []);

  if (intensity <= 0.01) return null;

  return (
    <g transform={`translate(${x} ${y})`} opacity={clamp01(intensity)}>
      <ellipse cy="20" rx="140" ry="34" fill={pal.terracotta} opacity="0.18" />
      {Array.from({ length: 6 }, (_, index) => {
        const sway = Math.sin(t * 5 + index) * 10;
        const height = 90 + index * 22 + Math.sin(t * 6 + index * 1.7) * 14;
        return (
          <path
            key={index}
            d={`M ${(index - 2.5) * 22} 16 C ${(index - 2.5) * 26 + sway} ${-height * 0.4}, ${(index - 2.5) * 10 + sway} ${-height * 0.75}, ${(index - 2.5) * 16} ${-height} C ${(index - 2.5) * 30} ${-height * 0.6}, ${(index - 2.5) * 34} ${-height * 0.2}, ${(index - 2.5) * 22} 16 Z`}
            fill={index % 2 === 0 ? pal.terracotta : pal.saffron}
            opacity={0.75}
          />
        );
      })}
      {embers.map((ember, index) => {
        const y2 = -((t * ember.speed + index * 20) % 220);
        return (
          <circle
            key={index}
            cx={ember.x + Math.sin(t * 1.4 + ember.phase) * ember.drift}
            cy={y2}
            r={ember.size}
            fill={pal.saffronLight}
            opacity={0.8}
          />
        );
      })}
    </g>
  );
};

export const Sandstorm: React.FC<{
  t: number;
  intensity: number;
  pal: Palette;
}> = ({ t, intensity, pal }) => {
  const particles = useMemo(() => {
    const rand = mulberry32(421);
    return Array.from({ length: 72 }, () => ({
      x: rand() * 1280,
      y: 120 + rand() * 850,
      r: 1 + rand() * 2.8,
      speed: 380 + rand() * 520,
      waveFreq: 2 + rand() * 3,
      waveAmp: 8 + rand() * 16,
      opacity: 0.25 + rand() * 0.55,
      colorVariant: rand() > 0.4 ? "ochre" : "sand",
    }));
  }, []);

  const gusts = useMemo(() => {
    const rand = mulberry32(849);
    return Array.from({ length: 9 }, () => ({
      y: 200 + rand() * 680,
      len: 180 + rand() * 260,
      speed: 420 + rand() * 380,
      width: 2 + rand() * 4,
      offset: rand() * 1200,
      opacity: 0.12 + rand() * 0.22,
    }));
  }, []);

  if (intensity <= 0.01) return null;

  const sandColor = pal.ground ?? "#d97706";
  const ochreColor = pal.terracotta ?? "#b45309";
  const hazeOpacity = Math.min(0.42, intensity * 0.38);

  return (
    <g opacity={clamp01(intensity)}>
      {/* Drifting warm atmospheric dust veil */}
      <rect
        x="0"
        y="0"
        width="1080"
        height="1080"
        fill={sandColor}
        opacity={hazeOpacity}
      />

      {/* Swirling Wind Gust Bands */}
      {gusts.map((gust, gIdx) => {
        const gx = ((t * gust.speed + gust.offset) % 1500) - 300;
        const gy = gust.y + Math.sin(t * 3.5 + gIdx * 1.3) * 18;
        return (
          <path
            key={`sand-gust-${gIdx}`}
            d={`M ${gx} ${gy} Q ${gx + gust.len * 0.5} ${gy - 12} ${gx + gust.len} ${gy + 6}`}
            fill="none"
            stroke={gIdx % 2 === 0 ? sandColor : ochreColor}
            strokeWidth={gust.width}
            strokeLinecap="round"
            opacity={gust.opacity * intensity}
          />
        );
      })}

      {/* Dynamic Flying Sand Grains */}
      {particles.map((p, pIdx) => {
        const px = ((p.x + t * p.speed) % 1280) - 100;
        const py = p.y + Math.sin(t * p.waveFreq + pIdx) * p.waveAmp;
        const pFill = p.colorVariant === "ochre" ? ochreColor : sandColor;
        return (
          <ellipse
            key={`sand-particle-${pIdx}`}
            cx={px}
            cy={py}
            rx={p.r * 1.8}
            ry={p.r * 0.8}
            transform={`rotate(-8 ${px} ${py})`}
            fill={pFill}
            opacity={p.opacity * intensity}
          />
        );
      })}

      {/* Low Ground Dune Sand Skimmers */}
      {Array.from({ length: 6 }).map((_, dIdx) => {
        const dx = ((t * (550 + dIdx * 90) + dIdx * 240) % 1400) - 200;
        const dy = 780 + dIdx * 35 + Math.sin(t * 4 + dIdx) * 8;
        return (
          <path
            key={`dune-skimmer-${dIdx}`}
            d={`M ${dx} ${dy} Q ${dx + 80} ${dy - 8} ${dx + 160} ${dy}`}
            fill="none"
            stroke={ochreColor}
            strokeWidth={1.8}
            strokeLinecap="round"
            opacity={0.3 * intensity}
          />
        );
      })}
    </g>
  );
};
