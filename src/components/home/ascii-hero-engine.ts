export type SpeciesKey =
  | "dragons"
  | "moths"
  | "rabbits"
  | "turtles"
  | "squid"
  | "owls"
  | "eagles";

export interface SpeciesMeta {
  key: SpeciesKey;
  label: string;
  dotRgb: string;
  trailRgb: [number, number, number];
}

export const SPECIES_LIST: SpeciesMeta[] = [
  {
    key: "dragons",
    label: "Dragon",
    dotRgb: "rgb(238,18,22)",
    trailRgb: [238, 18, 22],
  },
  {
    key: "moths",
    label: "Moth",
    dotRgb: "rgb(225,24,20)",
    trailRgb: [225, 24, 20],
  },
  {
    key: "rabbits",
    label: "Rabbit",
    dotRgb: "rgb(222,226,236)",
    trailRgb: [225, 28, 24],
  },
  {
    key: "turtles",
    label: "Sea turtle",
    dotRgb: "rgb(174,180,192)",
    trailRgb: [218, 24, 22],
  },
  {
    key: "squid",
    label: "Squid",
    dotRgb: "rgb(235,16,20)",
    trailRgb: [235, 20, 22],
  },
  {
    key: "owls",
    label: "Owl",
    dotRgb: "rgb(198,202,214)",
    trailRgb: [225, 24, 20],
  },
  {
    key: "eagles",
    label: "Eagle",
    dotRgb: "rgb(242,244,250)",
    trailRgb: [225, 20, 18],
  },
];

type CellKind =
  | "plain"
  | "shine"
  | "dark"
  | "light"
  | "fur"
  | "soft"
  | "bright"
  | "line";

interface ShapeSample {
  r: number;
  g: number;
  b: number;
  kind: CellKind;
  glyphs?: string;
}

interface Spot {
  u: number;
  v: number;
  fill: [number, number, number];
  glyphColor: [number, number, number];
  glyph: string;
}

interface LineSeg {
  u0: number;
  v0: number;
  u1: number;
  v1: number;
  r: number;
  g: number;
  b: number;
  endGlyph?: string;
}

interface Animal {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  heading: number;
  roll: number;
  depth: number;
  span: number;
  bias: number;
  phase: number;
  pace: number;
  glide: number;
  glideTimer: number;
  startleTimer: number;
  // Owl 3-state machine
  state: "hover" | "swoop" | "cruise";
  stateTimer: number;
  tuck: number;
  turnRate: number;
  // Rabbit state
  isRunning: boolean;
  runRestTimer: number;
  hopAmount: number;
  hopPhase: number;
  alarm: number;
  fleeTimer: number;
  fleeMaxTimer: number;
  fleeSpeed: number;
  fleeAngle: number;
  facingRight: boolean;
  // Squid state
  squeeze: number;
  pulseGlow: number;
}

interface Pellet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  maxAge: number;
}

interface SnowParticle {
  x: number;
  y: number;
  vy: number;
  phase: number;
  depth: number;
  star: boolean;
}

interface SpeciesConfig {
  scale: number;
  area: number;
  speed: number;
  detail: number;
  density: number;
  courseDeg: number;
  sway: number;
  spread: number;
  farthest: number;
  farBias: number;
  grip: number;
  separation: number;
  fog: number;
  shimmer: number;
  sparkle: number;
  trail: number;
  trailFade: number;
  extent: number;
  trailColor: [number, number, number];
}

const CONFIGS: Record<SpeciesKey, SpeciesConfig> = {
  dragons: {
    scale: 1.75,
    area: 92000,
    speed: 78,
    detail: 1.45,
    density: 1.15,
    courseDeg: 38,
    sway: 0.06,
    spread: 0.08,
    farthest: 0.3,
    farBias: 1.35,
    grip: 3.2,
    separation: 540,
    fog: 0.52,
    shimmer: 0.45,
    sparkle: 0.18,
    trail: 2.1,
    trailFade: 0.38,
    extent: 0.72,
    trailColor: [238, 18, 22],
  },
  moths: {
    scale: 1.0,
    area: 48000,
    speed: 90,
    detail: 1.3,
    density: 1.05,
    courseDeg: 49,
    sway: 0,
    spread: 0,
    farthest: 0.18,
    farBias: 1.7,
    grip: 5,
    separation: 700,
    fog: 0.75,
    shimmer: 0.3,
    sparkle: 0.12,
    trail: 1.55,
    trailFade: 0.15,
    extent: 0.78,
    trailColor: [225, 24, 20],
  },
  rabbits: {
    scale: 1.15,
    area: 80000,
    speed: 95,
    detail: 1.65,
    density: 1.5,
    courseDeg: 0,
    sway: 0,
    spread: 0,
    farthest: 0.3,
    farBias: 0.8,
    grip: 3,
    separation: 420,
    fog: 0.12,
    shimmer: 0.1,
    sparkle: 0.03,
    trail: 1.2,
    trailFade: 0.35,
    extent: 0.56,
    trailColor: [225, 28, 24],
  },
  turtles: {
    scale: 1.6,
    area: 110000,
    speed: 64,
    detail: 1.3,
    density: 1.4,
    courseDeg: 49,
    sway: 0,
    spread: 0,
    farthest: 0.33,
    farBias: 1.3,
    grip: 2.65,
    separation: 780,
    fog: 0.64,
    shimmer: 0.35,
    sparkle: 0.08,
    trail: 2.8,
    trailFade: 0.4,
    extent: 0.58,
    trailColor: [218, 24, 22],
  },
  squid: {
    scale: 1.55,
    area: 95000,
    speed: 58,
    detail: 1.3,
    density: 1.0,
    courseDeg: 131,
    sway: 0.04,
    spread: 0.08,
    farthest: 0.3,
    farBias: 1.4,
    grip: 1.4,
    separation: 300,
    fog: 0.72,
    shimmer: 0,
    sparkle: 0.1,
    trail: 0.8,
    trailFade: 0.6,
    extent: 0.62,
    trailColor: [235, 20, 22],
  },
  eagles: {
    scale: 1.5,
    area: 60000,
    speed: 82,
    detail: 1.6,
    density: 0.75,
    courseDeg: 49,
    sway: 0,
    spread: 0,
    farthest: 0.35,
    farBias: 1.3,
    grip: 3,
    separation: 150,
    fog: 0.75,
    shimmer: 0.1,
    sparkle: 0.04,
    trail: 0.65,
    trailFade: 1.1,
    extent: 0.68,
    trailColor: [225, 20, 18],
  },
  owls: {
    scale: 2.0,
    area: 120000,
    speed: 70,
    detail: 1.3,
    density: 1.35,
    courseDeg: 49,
    sway: 0,
    spread: 0,
    farthest: 0.32,
    farBias: 2.2,
    grip: 5,
    separation: 720,
    fog: 0.26,
    shimmer: 0,
    sparkle: 0.08,
    trail: 0.6,
    trailFade: 1.2,
    extent: 0.66,
    trailColor: [225, 24, 20],
  },
};

const BG_R = 5;
const BG_G = 5;
const BG_B = 7;
const RAMP = ".:;+=*%#";
const SUB_OFFSETS: [number, number][] = [
  [0.5, 0.5],
  [0.25, 0.3],
  [0.75, 0.3],
  [0.25, 0.72],
  [0.75, 0.72],
];

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function mix(a: number, b: number, t: number): number {
  return a + (b - a) * clamp(t, 0, 1);
}

function hash32(a: number, b: number, c: number): number {
  let h = (a * 374761393 + b * 668265263 + c * 2147483647) | 0;
  h = ((h ^ (h >> 13)) * 1274126177) | 0;
  return ((h ^ (h >> 16)) >>> 0) / 4294967296;
}

function rgbStr(r: number, g: number, b: number, a = 1): string {
  const rr = clamp(Math.round(r), 0, 255);
  const gg = clamp(Math.round(g), 0, 255);
  const bb = clamp(Math.round(b), 0, 255);
  return a >= 0.999 ? `rgb(${rr},${gg},${bb})` : `rgba(${rr},${gg},${bb},${a.toFixed(2)})`;
}

function chromeBandSample(
  nx: number,
  ny: number,
  simTime: number,
  light = 1,
): ShapeSample {
  const env = Math.sin(ny * 6.2 + nx * 3.4 - simTime * 1.8);
  if (env > 0.56) {
    return {
      r: 248 * light,
      g: 250 * light,
      b: 255 * light,
      kind: "light",
      glyphs: "*+#",
    };
  }
  if (env < -0.48) {
    return {
      r: 38 * light,
      g: 42 * light,
      b: 54 * light,
      kind: "dark",
      glyphs: "=#%",
    };
  }
  return {
    r: (196 + 38 * env) * light,
    g: (202 + 38 * env) * light,
    b: (218 + 34 * env) * light,
    kind: "shine",
  };
}

function dragonWave(u: number, phase: number): number {
  return (
    0.072 *
    Math.sin(u * 8.5 - phase) *
    (1 - 0.35 * clamp((u + 0.1) / 0.48, 0, 1))
  );
}

function sampleDragon(
  u: number,
  v: number,
  animal: Animal,
  simTime: number,
): ShapeSample | false {
  const w = dragonWave(u, animal.phase);
  const dv = v - w;
  const absDv = Math.abs(dv);

  // Angular Y2K dragon head (u in [0.20, 0.38])
  if (u >= 0.2 && u <= 0.38) {
    const hs = (u - 0.2) / 0.18;
    const hwHead = 0.074 * (1 - 0.64 * hs);
    if (absDv <= hwHead) {
      if (absDv > hwHead * 0.76 || hs > 0.82) {
        return { r: 235, g: 18, b: 20, kind: "bright", glyphs: "*#+" };
      }
      return chromeBandSample(hs * 2 - 1, dv / Math.max(0.01, hwHead), simTime);
    }
  }

  // Tribal spear / spade tail-blade (u in [-0.58, -0.45])
  if (u >= -0.58 && u <= -0.45) {
    const ts = (u + 0.58) / 0.13;
    const flareHw = 0.072 * Math.sin(ts * Math.PI);
    if (absDv <= flareHw) {
      if (absDv < flareHw * 0.52) {
        return { r: 238, g: 18, b: 20, kind: "bright", glyphs: "*#@" };
      }
      return { r: 246, g: 248, b: 255, kind: "light", glyphs: "<>*" };
    }
  }

  // Serpentine armored body (u in [-0.50, 0.22])
  if (u >= -0.5 && u <= 0.22) {
    const taper = clamp((-0.04 - u) / 0.46, 0, 1);
    const hwBody = 0.065 * (1 - 0.68 * taper);
    if (absDv <= hwBody) {
      if (absDv <= 0.019) {
        return { r: 238, g: 18, b: 20, kind: "bright", glyphs: "+*#" };
      }
      return chromeBandSample(u * 4.5, dv / Math.max(0.01, hwBody), simTime);
    }
  }

  // Swept Y2K tribal chrome wing-blades (absDv > 0.055)
  const flap = 0.56 + 0.44 * (0.5 + 0.5 * Math.cos(animal.phase * 0.85));
  const light = 0.78 + 0.22 * flap;
  const maxSpan = 0.055 + 0.48 * flap;
  if (absDv >= 0.055 && absDv <= maxSpan) {
    const s = (absDv - 0.055) / (0.48 * flap);
    const lead = 0.17 - 0.13 * s - 0.17 * s * s;
    const arch = Math.abs(Math.sin(s * Math.PI * 3));
    const trail = -0.11 - 0.15 * s + 0.085 * (1 - arch);

    // Negative-space Y2K tribal slash cutout
    if (s > 0.22 && s < 0.64 && Math.abs(u - (lead - 0.088)) < 0.017) {
      return false;
    }

    if (u <= lead && u >= trail) {
      if (u > lead - 0.032) {
        return {
          r: 248 * light,
          g: 250 * light,
          b: 255 * light,
          kind: "light",
          glyphs: "*+/",
        };
      }
      if (Math.abs(u - (lead - 0.056)) < 0.024 || s > 0.84) {
        return {
          r: 236 * light,
          g: 16 * light,
          b: 18 * light,
          kind: "bright",
          glyphs: "*#+",
        };
      }
      const chordPos = (u - trail) / Math.max(0.02, lead - trail);
      return chromeBandSample(s * 2 - 1, chordPos * 2 - 1, simTime, light);
    }
  }

  return false;
}

// Polar wing helper for Moth
function polarWing(
  u: number,
  absV: number,
  opening: number,
  pivotU: number,
  angMin: number,
  angMax: number,
  reach: number,
  peakPos: number,
  roundness: number,
  scallop: number,
): number | null {
  const du = u - pivotU;
  const dv = absV / Math.max(0.08, opening);
  const dist = Math.hypot(du, dv);
  if (dist > reach * 1.08) return null;
  const ang = Math.atan2(du, dv);
  if (ang < angMin || ang > angMax) return null;
  const s = (ang - angMin) / (angMax - angMin);
  // smooth triangular envelope peaking at peakPos
  const env =
    s < peakPos
      ? Math.pow(s / Math.max(0.01, peakPos), roundness)
      : Math.pow((1 - s) / Math.max(0.01, 1 - peakPos), roundness);
  let maxR = reach * (0.28 + 0.72 * env);
  if (scallop > 0) {
    maxR *= 1 - scallop * Math.abs(Math.sin(s * Math.PI * 5));
  }
  if (dist > maxR) return null;
  return dist / maxR;
}

function sampleMoth(
  u: number,
  v: number,
  animal: Animal,
): ShapeSample | false {
  const absV = Math.abs(v);
  // Head disc
  if (Math.hypot(u - 0.15, v) <= 0.04) {
    return { r: 74, g: 78, b: 88, kind: "fur", glyphs: "%#8" };
  }
  // Thorax
  if (u >= -0.04 && u <= 0.11 && absV <= 0.05 * (1 - 0.15 * Math.abs(u - 0.03))) {
    return { r: 74, g: 78, b: 88, kind: "fur", glyphs: "%#8" };
  }
  // Tapered banded abdomen
  if (u >= -0.34 && u < -0.04) {
    const t = (-0.04 - u) / 0.3;
    const hw = 0.046 * (1 - 0.65 * t);
    if (absV <= hw) {
      const band = Math.floor(u * 22) % 2 === 0;
      return band
        ? { r: 44, g: 46, b: 54, kind: "fur", glyphs: "%#8" }
        : { r: 198, g: 18, b: 18, kind: "fur", glyphs: "%#8" };
    }
  }

  const opening =
    0.1 +
    0.9 *
      (Math.pow(0.5 + 0.5 * Math.cos(animal.phase), 0.8) * (1 - animal.glide) +
        0.96 * animal.glide);
  const light = 0.6 + 0.4 * opening;

  // Forewing
  const fw = polarWing(u, absV, opening, 0.05, -0.78, 0.46, 0.64, 0.7, 0.3, 0);
  if (fw !== null) {
    if (fw > 0.86) {
      const dot = Math.sin(u * 44) > 0.65;
      return dot
        ? { r: 246 * light, g: 248 * light, b: 254 * light, kind: "light" }
        : { r: 78 * light, g: 14 * light, b: 18 * light, kind: "dark" };
    }
    if (fw < 0.1) {
      return { r: 68 * light, g: 72 * light, b: 82 * light, kind: "dark" };
    }
    if (Math.abs(fw - 0.5 + 0.04 * Math.sin(u * 18)) < 0.06) {
      return { r: 220 * light, g: 18 * light, b: 18 * light, kind: "bright" };
    }
    return {
      r: (184 + 56 * fw) * light,
      g: (188 + 56 * fw) * light,
      b: (200 + 52 * fw) * light,
      kind: "shine",
    };
  }

  // Hindwing
  const hw = polarWing(u, absV, opening, -0.05, -1.55, -0.3, 0.38, 0.5, 0.55, 0.06);
  if (hw !== null) {
    // Hindwing crimson eyespot with dark ring
    const eyeDist = Math.hypot(u + 0.19, absV / Math.max(0.12, opening) - 0.17);
    if (eyeDist < 0.048) {
      return { r: 225, g: 16, b: 16, kind: "bright", glyphs: "@" };
    }
    if (eyeDist < 0.064) {
      return { r: 44, g: 12, b: 14, kind: "dark" };
    }
    if (hw > 0.86) {
      return { r: 84 * light, g: 14 * light, b: 16 * light, kind: "dark" };
    }
    if (hw < 0.12) {
      return { r: 68 * light, g: 72 * light, b: 82 * light, kind: "dark" };
    }
    return {
      r: (168 + 52 * hw) * light,
      g: (172 + 52 * hw) * light,
      b: (184 + 48 * hw) * light,
      kind: "shine",
    };
  }

  return false;
}

function distToSegment(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number,
): { dist: number; s: number; signedPerp: number } {
  const dx = bx - ax;
  const dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  if (lenSq <= 1e-8) {
    return { dist: Math.hypot(px - ax, py - ay), s: 0, signedPerp: 0 };
  }
  const len = Math.sqrt(lenSq);
  const s = clamp(((px - ax) * dx + (py - ay) * dy) / lenSq, 0, 1);
  const projX = ax + dx * s;
  const projY = ay + dy * s;
  const rx = px - projX;
  const ry = py - projY;
  const signedPerp = (rx * -dy + ry * dx) / len;
  return { dist: Math.hypot(rx, ry), s, signedPerp };
}

function sampleRabbit(
  u: number,
  v: number,
  animal: Animal,
  air: number,
  stretch: number,
): ShapeSample | false {
  // Long ears angled backward-upward (-v is up)
  const earAng = 0.35 + 0.35 * air + 0.25 * animal.alarm;
  const ex = -Math.sin(earAng);
  const ey = -Math.cos(earAng);
  const earLen = 0.24;

  // Near ear (u 0.13, v -0.12)
  const nearEar = distToSegment(
    u,
    v,
    0.13,
    -0.12,
    0.13 + ex * earLen,
    -0.12 + ey * earLen,
  );
  if (nearEar.dist <= 0.034 * (1 - 0.55 * nearEar.s)) {
    if (
      Math.abs(nearEar.signedPerp) < 0.014 &&
      nearEar.s > 0.15 &&
      nearEar.s < 0.85
    ) {
      return { r: 225, g: 20, b: 20, kind: "bright" };
    }
    return { r: 214, g: 218, b: 228, kind: "fur", glyphs: "%8" };
  }

  // Far ear (u 0.105, v -0.11), darker steel-silver
  const farEar = distToSegment(
    u,
    v,
    0.105,
    -0.11,
    0.105 + ex * earLen * 0.96,
    -0.11 + ey * earLen * 0.96,
  );
  if (farEar.dist <= 0.032 * (1 - 0.55 * farEar.s)) {
    return { r: 144, g: 148, b: 160, kind: "fur", glyphs: "%8" };
  }

  // Head ellipse at (0.17, -0.07)
  if (((u - 0.17) / 0.09) ** 2 + ((v + 0.07) / 0.072) ** 2 <= 1) {
    if (u > 0.235 && Math.abs(v + 0.06) < 0.025) {
      return { r: 232, g: 24, b: 22, kind: "bright" };
    }
    return { r: 214, g: 218, b: 228, kind: "fur", glyphs: "%8" };
  }

  // Chrome-white cotton tail
  if (Math.hypot(u + 0.28 + 0.03 * stretch, v + 0.01) <= 0.048) {
    return { r: 248, g: 250, b: 255, kind: "light", glyphs: "*@" };
  }

  // Body ellipse + haunch circle
  const bodyRx = 0.2 + 0.035 * stretch;
  const bodyRy = 0.125 - 0.015 * stretch;
  const inBody = ((u + 0.05) / bodyRx) ** 2 + ((v - 0.02) / bodyRy) ** 2 <= 1;
  const inHaunch = Math.hypot(u + 0.15 + 0.02 * stretch, v - 0.05) <= 0.12;
  if (inBody || inHaunch) {
    if (v > 0.08) {
      return { r: 132, g: 136, b: 148, kind: "fur", glyphs: "%8" };
    }
    return { r: 214, g: 218, b: 228, kind: "fur", glyphs: "%8" };
  }

  // Hind foot ellipse
  if (
    ((u + 0.16 + 0.06 * stretch) / 0.085) ** 2 +
      ((v - (0.145 - 0.02 * air)) / 0.032) ** 2 <=
    1
  ) {
    return { r: 172, g: 176, b: 188, kind: "fur", glyphs: "%8" };
  }

  return false;
}

function sampleTurtle(u: number, v: number, animal: Animal): ShapeSample | false {
  const absV = Math.abs(v);

  // Shell ellipse centered at u = -0.02, semi-axes 0.28 x 0.22
  const shellU = (u + 0.02) / 0.28;
  const shellV = v / 0.22;
  const shellR2 = shellU * shellU + shellV * shellV;
  if (shellR2 <= 1) {
    const rn = Math.sqrt(shellR2);
    if (rn > 0.83) {
      return { r: 88, g: 16, b: 18, kind: "dark", glyphs: "=" };
    }
    const vertSeam = Math.abs(Math.abs(shellV) - 0.34) < 0.048;
    const crossSeam =
      Math.abs(shellV) < 0.34
        ? Math.abs(((shellU + 1) * 1.7) % 1 - 0.5) < 0.065
        : Math.abs(((shellU + 1) * 1.4) % 1 - 0.5) < 0.065;
    if (vertSeam || crossSeam) {
      return { r: 198, g: 18, b: 18, kind: "bright", glyphs: "=#" };
    }
    const mult = 0.86 + 0.32 * (1 - rn);
    return {
      r: 178 * mult,
      g: 182 * mult,
      b: 194 * mult,
      kind: "shine",
    };
  }

  // Head ellipse at u = 0.33 & neck
  if (((u - 0.33) / 0.085) ** 2 + (v / 0.07) ** 2 <= 1) {
    return { r: 160, g: 164, b: 176, kind: "plain" };
  }
  if (u >= 0.22 && u <= 0.3 && absV <= 0.046) {
    return { r: 146, g: 150, b: 162, kind: "plain" };
  }

  // Front flippers from (0.12, +/-0.17), length 0.24
  const frontAng = 1.25 - 0.6 * Math.sin(animal.phase);
  const fdx = Math.cos(frontAng);
  const fdy = Math.sin(frontAng);
  const frontSeg = distToSegment(
    u,
    absV,
    0.12,
    0.17,
    0.12 + fdx * 0.24,
    0.17 + fdy * 0.24,
  );
  if (frontSeg.dist <= 0.046 * (1 - 0.65 * frontSeg.s)) {
    const leading = frontSeg.signedPerp < -0.008;
    return leading
      ? { r: 228, g: 232, b: 242, kind: "light" }
      : { r: 164, g: 168, b: 180, kind: "plain" };
  }

  // Rear flippers from (-0.20, +/-0.13), length 0.11
  const rearAng = 2.5 + 0.28 * Math.sin(animal.phase + 1.4);
  const rdx = Math.cos(rearAng);
  const rdy = Math.sin(rearAng);
  const rearSeg = distToSegment(
    u,
    absV,
    -0.2,
    0.13,
    -0.2 + rdx * 0.11,
    0.13 + rdy * 0.11,
  );
  if (rearSeg.dist <= 0.032 * (1 - 0.5 * rearSeg.s)) {
    return { r: 144, g: 148, b: 160, kind: "plain" };
  }

  // Small tail
  if (u >= -0.35 && u <= -0.28) {
    const t = (-0.28 - u) / 0.07;
    if (absV <= 0.024 * (1 - t)) {
      return { r: 84, g: 88, b: 98, kind: "dark" };
    }
  }

  return false;
}

function sampleSquid(
  u: number,
  v: number,
  animal: Animal,
  simTime: number,
): ShapeSample | false {
  const absV = Math.abs(v);

  // Mantle from u = -0.02 to u = 0.52
  if (u >= -0.02 && u <= 0.52) {
    const s = (u + 0.02) / 0.54;
    const hw =
      0.1 *
      (1 - 0.16 * animal.squeeze) *
      Math.sqrt(Math.max(0, 1 - Math.pow(s, 2.4)));

    // Two translucent crimson fins over last 38% of mantle
    if (s >= 0.62) {
      const fs = (s - 0.62) / 0.38;
      const finReach = hw + 0.11 * Math.sin(fs * Math.PI);
      if (absV > hw && absV <= finReach) {
        return { r: 198, g: 22, b: 24, kind: "soft" };
      }
    }

    if (absV <= hw) {
      if (absV > hw * 0.82) {
        return { r: 240, g: 244, b: 252, kind: "bright", glyphs: ":;" };
      }
      if (absV < 0.014 && s < 0.88) {
        return { r: 238, g: 26, b: 24, kind: "bright", glyphs: "|" };
      }
      const chromStep = Math.floor(simTime * 2);
      if (
        hash32(
          animal.id,
          Math.round(u * 30),
          Math.round(v * 30) + chromStep * 97,
        ) < 0.18
      ) {
        return { r: 206, g: 16, b: 18, kind: "bright", glyphs: "%#" };
      }
      const shade = 1.08 - 0.2 * (absV / Math.max(0.01, hw));
      return {
        r: 202 * shade,
        g: 206 * shade,
        b: 218 * shade,
        kind: "shine",
      };
    }
  }

  // Head ellipse at u = -0.06
  if (((u + 0.06) / 0.065) ** 2 + (v / 0.072) ** 2 <= 1) {
    return { r: 188, g: 192, b: 204, kind: "plain" };
  }

  return false;
}

function sampleOwl(u: number, v: number, animal: Animal): ShapeSample | false {
  const absV = Math.abs(v);
  // Face disc
  const faceDist = Math.hypot(u - 0.13, v);
  if (faceDist <= 0.1) {
    if (faceDist > 0.082) {
      return { r: 104, g: 18, b: 20, kind: "dark" };
    }
    if (Math.hypot(u - 0.18, v) < 0.022) {
      return { r: 64, g: 68, b: 78, kind: "dark", glyphs: "v" };
    }
    return { r: 228, g: 232, b: 240, kind: "plain" };
  }
  // Body ellipse
  const bodyR = (u + 0.06) ** 2 / 0.16 ** 2 + (v / 0.085) ** 2;
  if (bodyR <= 1) {
    const bar = Math.floor((u + 0.25) * 26) % 2 === 0;
    return bar
      ? { r: 176, g: 18, b: 20, kind: "dark", glyphs: "v" }
      : { r: 198, g: 202, b: 214, kind: "fur", glyphs: "%8" };
  }
  // Barred tail
  if (u >= -0.34 && u <= -0.18 && absV <= 0.065 + (-0.18 - u) * 0.28) {
    const bar = Math.floor(u * 28) % 2 === 0;
    return bar
      ? { r: 164, g: 18, b: 20, kind: "dark" }
      : { r: 196, g: 200, b: 212, kind: "plain" };
  }
  // Wings
  const opening = Math.max(
    0.3,
    (0.55 + 0.45 * Math.pow(0.5 + 0.5 * Math.cos(animal.phase), 0.8)) *
      (1 - 0.5 * animal.tuck),
  );
  const maxV = 0.06 + 0.5 * opening;
  if (absV >= 0.06 && absV <= maxV) {
    const s = (absV - 0.06) / (0.5 * opening);
    const lead = 0.12 - 0.04 * s - 0.06 * s * s;
    let trail = -0.18 + 0.08 * s + 0.015 * Math.sin(s * Math.PI * 7);
    if (s > 0.8) {
      // 5 slotted primary feathers
      const slot = Math.sin((s - 0.8) * Math.PI * 25);
      if (slot < -0.25) return false;
      trail += 0.04 * (s - 0.8) * 5;
    }
    if (u <= lead && u >= trail) {
      const chordPos = (u - trail) / Math.max(0.01, lead - trail);
      if (s < 0.45 && chordPos > 0.65) {
        return { r: 238, g: 242, b: 250, kind: "light" };
      }
      if (Math.floor(s * 10) % 2 === 0 && chordPos < 0.55) {
        return { r: 172, g: 18, b: 20, kind: "dark" };
      }
      const shade = 0.85 + 0.15 * chordPos;
      return { r: 198 * shade, g: 202 * shade, b: 214 * shade, kind: "plain" };
    }
  }
  return false;
}

function sampleEagle(u: number, v: number, animal: Animal): ShapeSample | false {
  const absV = Math.abs(v);
  const flap = Math.pow(0.5 + 0.5 * Math.cos(animal.phase), 0.8);
  const arm = Math.max(0.12, 0.25 + 0.75 * (flap * (1 - animal.glide) + animal.glide));
  const light = 0.82 + 0.18 * arm;

  // Bright chrome head
  if (((u - 0.215) / 0.075) ** 2 + (v / 0.048) ** 2 <= 1) {
    return { r: 246 * light, g: 248 * light, b: 254 * light, kind: "light" };
  }
  // Hooked crimson beak
  if (u > 0.27 && u < 0.34 && absV < 0.025 * (1 - (u - 0.27) / 0.08)) {
    return { r: 232, g: 22, b: 20, kind: "bright", glyphs: "@v" };
  }
  // Body ellipse
  if ((u / 0.17) ** 2 + (v / 0.062) ** 2 <= 1) {
    const chest = u > 0.02 && Math.floor(u * 26) % 2 === 0;
    return chest
      ? { r: 184 * light, g: 20 * light, b: 22 * light, kind: "dark", glyphs: "v" }
      : { r: 224 * light, g: 228 * light, b: 238 * light, kind: "plain" };
  }
  // Chrome-silver fan tail
  if (u <= -0.14 && u >= -0.38) {
    const t = (-0.14 - u) / 0.24;
    const hw = 0.045 + 0.075 * t;
    if (absV <= hw) {
      if (t > 0.88 && Math.sin(v * 60) < -0.3) return false;
      return { r: 242 * light, g: 244 * light, b: 250 * light, kind: "light" };
    }
  }
  // Wings from body edge 0.05 to 0.54
  const maxV = 0.05 + 0.49 * arm;
  if (absV >= 0.05 && absV <= maxV) {
    const s = (absV - 0.05) / (0.49 * arm);
    const sweepOffset = s > 0.4 ? (s - 0.4) * 0.09 * (1 - animal.glide) : 0;
    const uAdj = u + sweepOffset;
    const lead = 0.13 + 0.02 * s - 0.07 * s * s;
    let trail = -0.115 + 0.025 * s;
    if (s < 0.74) {
      trail += 0.012 * Math.cos(s * Math.PI * 8);
    } else {
      // 6 spread primary fingers
      const slot = Math.sin((s - 0.74) * Math.PI * 24);
      if (slot < -0.22) return false;
      trail += 0.03 * (s - 0.74) * 3.8;
    }
    if (uAdj <= lead && uAdj >= trail) {
      const chord = (uAdj - trail) / Math.max(0.01, lead - trail);
      if (s > 0.7) {
        return { r: 68 * light, g: 72 * light, b: 84 * light, kind: "dark" };
      }
      if (chord < 0.35) {
        return { r: 176 * light, g: 20 * light, b: 22 * light, kind: "dark", glyphs: "=#" };
      }
      return { r: 224 * light, g: 228 * light, b: 238 * light, kind: "plain" };
    }
  }
  return false;
}

export class AsciiHeroController {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private bgCanvas: HTMLCanvasElement;
  private bgCtx: CanvasRenderingContext2D;

  private species: SpeciesKey = "dragons";
  private animals: Animal[] = [];
  private pellets: Pellet[] = [];
  private snow: SnowParticle[] = [];
  private nextId = 1;
  private simTime = 0;
  private lastTs = 0;
  private acc = 0;
  private rafId: number | null = null;
  private isVisible = true;
  private reducedMotion = false;
  private fontsReady = false;

  private cssW = 0;
  private cssH = 0;
  private dpr = 1;
  private cw = 9;
  private ch = 13;
  private cols = 0;
  private rows = 0;
  private trailField = new Float32Array(0);
  private cellHashes = new Float32Array(0);
  private canvasFont = '"Geist Mono", ui-monospace, Menlo, monospace';

  private resizeObs: ResizeObserver | null = null;
  private intersectObs: IntersectionObserver | null = null;
  private motionMq: MediaQueryList | null = null;

  constructor(canvas: HTMLCanvasElement, initialSpecies: SpeciesKey = "dragons") {
    this.canvas = canvas;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) throw new Error("2D canvas context unavailable");
    this.ctx = ctx;

    this.bgCanvas = document.createElement("canvas");
    const bgCtx = this.bgCanvas.getContext("2d", { alpha: false });
    if (!bgCtx) throw new Error("Offscreen 2D context unavailable");
    this.bgCtx = bgCtx;

    this.species = initialSpecies;
  }

  public init() {
    const computedFont = getComputedStyle(this.canvas).fontFamily;
    if (computedFont) this.canvasFont = computedFont;

    this.motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    this.reducedMotion = this.motionMq.matches;
    this.motionMq.addEventListener("change", this.handleMotionChange);

    this.resize();
    this.seedInitialFlock();

    this.resizeObs = new ResizeObserver(() => {
      this.resize();
      if (this.reducedMotion) this.renderReducedStill();
    });
    this.resizeObs.observe(this.canvas);

    this.intersectObs = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        this.isVisible = entry ? entry.isIntersecting : true;
        if (this.isVisible && !this.reducedMotion && this.rafId === null) {
          this.lastTs = performance.now();
          this.rafId = requestAnimationFrame(this.loop);
        }
      },
      { threshold: 0.01 },
    );
    this.intersectObs.observe(this.canvas);

    if (document.fonts && document.fonts.load) {
      document.fonts
        .load('600 16px "Geist Mono"')
        .then(() => {
          this.fontsReady = true;
          if (this.reducedMotion) this.renderReducedStill();
        })
        .catch(() => {
          this.fontsReady = true;
        });
    } else {
      this.fontsReady = true;
    }

    if (this.reducedMotion) {
      this.renderReducedStill();
    } else {
      this.lastTs = performance.now();
      this.rafId = requestAnimationFrame(this.loop);
    }
  }

  public destroy() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.resizeObs?.disconnect();
    this.intersectObs?.disconnect();
    this.motionMq?.removeEventListener("change", this.handleMotionChange);
  }

  public setSpecies(next: SpeciesKey) {
    if (next === this.species) return;
    this.species = next;
    this.animals = [];
    this.pellets = [];
    this.snow = [];
    this.trailField.fill(0);
    this.resize();
    this.seedInitialFlock();
    if (this.reducedMotion) {
      this.renderReducedStill();
    }
  }

  public handleTap(clientX: number, clientY: number) {
    if (this.reducedMotion) return;
    const rect = this.canvas.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;

    // Sea turtle overrides tap to drop food pellets (no scatter)
    if (this.species === "turtles") {
      const count = 7 + Math.floor(Math.random() * 5);
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const dist = Math.random() * 70;
        const fx = clamp(px + Math.cos(ang) * dist, 8, this.cssW - 8);
        const fy = clamp(py + Math.sin(ang) * dist, 8, this.cssH - 8);
        const driftSpd = 4 + Math.random() * 10;
        this.pellets.push({
          x: fx,
          y: fy,
          vx: Math.cos(ang) * driftSpd,
          vy: Math.sin(ang) * driftSpd,
          age: 0,
          maxAge: 14,
        });
        this.stampTrail(Math.floor(fx / this.cw), Math.floor(fy / this.ch), 1, 0.65);
      }
      if (this.pellets.length > 60) {
        this.pellets.splice(0, this.pellets.length - 60);
      }
      return;
    }

    // Stamp radius-6 trail burst
    const cx = Math.floor(px / this.cw);
    const cy = Math.floor(py / this.ch);
    this.stampTrail(cx, cy, 6, 1.4);

    // Startle animals within 240px
    const cfg = CONFIGS[this.species];
    const radius = 240;
    for (const a of this.animals) {
      const dx = a.x - px;
      const dy = a.y - py;
      const dist = Math.hypot(dx, dy);
      if (dist >= radius) continue;
      const k = 1 - dist / radius;
      const angle = dist > 1 ? Math.atan2(dy, dx) : Math.random() * Math.PI * 2;

      if (this.species === "owls") {
        a.state = "swoop";
        a.stateTimer = 0.25 + 0.3 * k;
        const aim = this.getCourseRad();
        a.vx = Math.cos(aim) * 280;
        a.vy = Math.sin(aim) * 280;
      } else if (this.species === "rabbits") {
        const cruise = cfg.speed * (0.55 + 0.45 * a.depth);
        a.fleeAngle = angle + (Math.random() * 2 - 1) * 0.35;
        a.fleeSpeed = cruise * (2.5 + 3 * k) * 0.6;
        a.fleeMaxTimer = (1 + 1.5 * k) * Math.sqrt(0.6);
        a.fleeTimer = a.fleeMaxTimer;
        a.alarm = 1;
        a.isRunning = true;
      } else if (this.species === "squid") {
        a.phase = 0.005;
        const kick = 260 * k * a.depth;
        a.vx += Math.cos(a.heading) * kick;
        a.vy += Math.sin(a.heading) * kick;
        a.startleTimer = 0.8;
      } else if (this.species === "dragons") {
        const kick = 360 * k * a.depth;
        a.vx += Math.cos(angle) * kick;
        a.vy += Math.sin(angle) * kick;
        a.startleTimer = 0.85 + 0.5 * k;
      } else {
        const kick = (this.species === "moths" ? 420 : 320) * k * a.depth;
        a.vx += Math.cos(angle) * kick;
        a.vy += Math.sin(angle) * kick;
        a.startleTimer = 0.6 + 0.6 * Math.random();
        a.glide = 0;
        a.glideTimer = 0;
      }
    }
  }

  private handleMotionChange = (e: MediaQueryListEvent) => {
    this.reducedMotion = e.matches;
    if (this.reducedMotion) {
      if (this.rafId !== null) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      this.renderReducedStill();
    } else if (this.isVisible && this.rafId === null) {
      this.lastTs = performance.now();
      this.rafId = requestAnimationFrame(this.loop);
    }
  };

  private getCourseRad(): number {
    // Convert degree heading where 0=right, 90=up into canvas coordinates (+y down)
    const cfg = CONFIGS[this.species];
    return (-cfg.courseDeg * Math.PI) / 180;
  }

  private getBaseSize(): number {
    const cfg = CONFIGS[this.species];
    return clamp(Math.min(this.cssW, this.cssH) * 0.2, 80, 185) * cfg.scale;
  }

  private getTargetCount(): number {
    const cfg = CONFIGS[this.species];
    const base = this.getBaseSize();
    const norm = base / cfg.scale / 160;
    const areaFactor = cfg.area * norm * norm;
    return clamp(
      Math.round(((this.cssW * this.cssH) / Math.max(10000, areaFactor)) * cfg.density),
      2,
      64,
    );
  }

  private resize() {
    const rect = this.canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(rect.width));
    const h = Math.max(1, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cfg = CONFIGS[this.species];

    this.cssW = w;
    this.cssH = h;
    this.dpr = dpr;

    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.bgCanvas.width = this.canvas.width;
    this.bgCanvas.height = this.canvas.height;

    this.cw = clamp(Math.round(w / 124 / cfg.detail), 6, 22);
    this.ch = Math.round(this.cw * 1.45);
    this.cols = Math.ceil(w / this.cw) + 1;
    this.rows = Math.ceil(h / this.ch) + 1;

    const totalCells = this.cols * this.rows;
    if (this.trailField.length !== totalCells) {
      this.trailField = new Float32Array(totalCells);
      this.cellHashes = new Float32Array(totalCells);
      for (let i = 0; i < totalCells; i++) {
        this.cellHashes[i] = hash32(i % this.cols, (i / this.cols) | 0, 77);
      }
    }

    this.paintBackgroundCache();
    this.adjustPopulation();
    this.syncSnow();
  }

  private syncSnow() {
    if (this.species !== "squid" && this.species !== "dragons") {
      this.snow = [];
      return;
    }
    const target =
      this.species === "dragons"
        ? clamp(Math.round((this.cssW * this.cssH) / 14000), 12, 95)
        : clamp(Math.round((this.cssW * this.cssH) / 6000), 20, 220);
    while (this.snow.length < target) {
      this.snow.push({
        x: Math.random() * this.cssW,
        y: Math.random() * this.cssH,
        vy: 3 + Math.random() * 9,
        phase: Math.random() * Math.PI * 2,
        depth: 0.25 + Math.random() * 0.75,
        star: Math.random() < (this.species === "dragons" ? 0.38 : 0.08),
      });
    }
    if (this.snow.length > target) {
      this.snow.length = target;
    }
  }

  private paintBackgroundCache() {
    const bctx = this.bgCtx;
    bctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    bctx.fillStyle = `rgb(${BG_R},${BG_G},${BG_B})`;
    bctx.fillRect(0, 0, this.cssW, this.cssH);

    // 1px grid lines along cell boundaries
    bctx.strokeStyle = "rgba(255,255,255,0.058)";
    bctx.lineWidth = 1;
    bctx.beginPath();
    for (let x = 0; x <= this.cssW; x += this.cw) {
      const px = x + 0.5;
      bctx.moveTo(px, 0);
      bctx.lineTo(px, this.cssH);
    }
    for (let y = 0; y <= this.cssH; y += this.ch) {
      const py = y + 0.5;
      bctx.moveTo(0, py);
      bctx.lineTo(this.cssW, py);
    }
    bctx.stroke();
  }

  private spawnAnimal(anywhere: boolean): Animal {
    const cfg = CONFIGS[this.species];
    const roll = Math.random();
    const depth = cfg.farthest + (1 - cfg.farthest) * Math.pow(roll, cfg.farBias);
    const base = this.getBaseSize();
    const span = base * depth;
    const course = this.getCourseRad();
    const bias = Math.random() * 2 - 1;
    const aim = course + bias * cfg.spread;
    const speed = cfg.speed * (0.55 + 0.45 * depth);

    let x = Math.random() * this.cssW;
    let y = Math.random() * this.cssH;

    if (!anywhere) {
      const fromHorizontal = Math.random() < 0.5;
      if (Math.cos(course) >= 0) {
        x = fromHorizontal ? -span : Math.random() * this.cssW;
      } else {
        x = fromHorizontal ? this.cssW + span : Math.random() * this.cssW;
      }
      if (Math.sin(course) <= 0) {
        y = fromHorizontal ? Math.random() * this.cssH : this.cssH + span;
      } else {
        y = fromHorizontal ? Math.random() * this.cssH : -span;
      }
    }

    return {
      id: this.nextId++,
      x,
      y,
      vx: Math.cos(aim) * speed,
      vy: Math.sin(aim) * speed,
      heading: aim,
      roll,
      depth,
      span,
      bias,
      phase: this.species === "squid" ? Math.random() : Math.random() * Math.PI * 2,
      pace: 0.85 + Math.random() * 0.3,
      glide: 0,
      glideTimer: 0,
      startleTimer: 0,
      state: Math.random() < 0.5 ? "hover" : "cruise",
      stateTimer: 0.8 + Math.random() * 1.5,
      tuck: 0,
      turnRate: 0,
      isRunning: Math.random() < 0.65,
      runRestTimer: 0.4 + Math.random() * 1.1,
      hopAmount: 1,
      hopPhase: Math.random(),
      alarm: 0,
      fleeTimer: 0,
      fleeMaxTimer: 1,
      fleeSpeed: speed,
      fleeAngle: aim,
      facingRight: Math.cos(aim) >= 0,
      squeeze: 0,
      pulseGlow: 0,
    };
  }

  private seedInitialFlock() {
    const target = this.getTargetCount();
    this.animals = [];
    for (let i = 0; i < target; i++) {
      this.animals.push(this.spawnAnimal(true));
    }
    this.animals.sort((a, b) => a.roll - b.roll);
  }

  private adjustPopulation() {
    const target = this.getTargetCount();
    while (this.animals.length > target) {
      const idx = Math.floor(Math.random() * this.animals.length);
      this.animals.splice(idx, 1);
    }
    while (this.animals.length < target) {
      this.animals.push(this.spawnAnimal(Math.random() < 0.5));
    }
    this.animals.sort((a, b) => a.roll - b.roll);
  }

  private renderReducedStill() {
    if (!this.fontsReady) return;
    for (let i = 0; i < 240; i++) {
      this.stepSim(1 / 60);
    }
    this.drawFrame();
  }

  private loop = (ts: number) => {
    if (this.reducedMotion || !this.isVisible) {
      this.rafId = null;
      return;
    }
    const dt = Math.min(0.1, Math.max(0, (ts - this.lastTs) / 1000));
    this.lastTs = ts;
    this.acc += dt;

    const fixedDt = 1 / 60;
    let steps = 0;
    while (this.acc >= fixedDt && steps < 4) {
      this.stepSim(fixedDt);
      this.acc -= fixedDt;
      steps++;
    }

    this.drawFrame();
    this.rafId = requestAnimationFrame(this.loop);
  };

  private stampTrail(cx: number, cy: number, radius: number, amount: number) {
    for (let dy = -radius; dy <= radius; dy++) {
      const ry = cy + dy;
      if (ry < 0 || ry >= this.rows) continue;
      for (let dx = -radius; dx <= radius; dx++) {
        const rx = cx + dx;
        if (rx < 0 || rx >= this.cols) continue;
        const d = Math.hypot(dx, dy * 1.4);
        if (d <= radius + 0.25) {
          const idx = ry * this.cols + rx;
          const falloff = radius === 0 ? 1 : 1 - d / (radius + 0.5);
          this.trailField[idx] = Math.min(1.6, this.trailField[idx] + amount * falloff);
        }
      }
    }
  }

  private shedTrailAt(wx: number, wy: number, amount: number) {
    const cx = Math.floor(wx / this.cw);
    const cy = Math.floor(wy / this.ch);
    if (cx < 0 || cx >= this.cols || cy < 0 || cy >= this.rows) return;
    const idx = cy * this.cols + cx;
    this.trailField[idx] = Math.min(1.6, this.trailField[idx] + amount);
  }

  private stepSim(dt: number) {
    this.simTime += dt;
    const cfg = CONFIGS[this.species];
    const course = this.getCourseRad();
    const swayAngle =
      cfg.sway *
      (Math.sin(0.13 * this.simTime) + 0.5 * Math.sin(0.31 * this.simTime + 1.7));

    // Diffuse & decay trails
    const len = this.trailField.length;
    if (len > 0) {
      const next = new Float32Array(len);
      const decay = Math.exp(-dt * cfg.trailFade);
      const cols = this.cols;
      const rows = this.rows;
      for (let y = 0; y < rows; y++) {
        const rowOff = y * cols;
        for (let x = 0; x < cols; x++) {
          const i = rowOff + x;
          const self = this.trailField[i];
          if (self < 0.002 && x > 0 && x < cols - 1 && y > 0 && y < rows - 1) {
            const nSum =
              this.trailField[i - 1] +
              this.trailField[i + 1] +
              this.trailField[i - cols] +
              this.trailField[i + cols];
            if (nSum < 0.004) continue;
          }
          const l = x > 0 ? this.trailField[i - 1] : 0;
          const r = x < cols - 1 ? this.trailField[i + 1] : 0;
          const u = y > 0 ? this.trailField[i - cols] : 0;
          const d = y < rows - 1 ? this.trailField[i + cols] : 0;
          next[i] = ((4 * self + l + r + u + d) / 8) * decay;
        }
      }
      this.trailField = next;
    }

    const base = this.getBaseSize();

    // Update food pellets (Sea turtle)
    if (this.species === "turtles" && this.pellets.length > 0) {
      const pDrag = Math.exp(-0.8 * dt);
      const alive: Pellet[] = [];
      for (const p of this.pellets) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= pDrag;
        p.vy *= pDrag;
        p.age += dt;
        if (p.age < p.maxAge) alive.push(p);
      }
      this.pellets = alive;
    }

    // Update marine snow (Squid) & Y2K star glints (Dragon)
    if ((this.species === "squid" || this.species === "dragons") && this.snow.length > 0) {
      for (const p of this.snow) {
        p.y += p.vy * dt;
        p.x += Math.sin(this.simTime * 0.9 + p.phase) * 4 * dt;
        if (p.y > this.cssH + 4) {
          p.y = -4;
          p.x = Math.random() * this.cssW;
        }
        if (p.x < -4) p.x = this.cssW + 4;
        else if (p.x > this.cssW + 4) p.x = -4;
      }
    }

    for (let i = 0; i < this.animals.length; i++) {
      const a = this.animals[i];
      a.span = base * a.depth;
      const cruise = cfg.speed * (0.55 + 0.45 * a.depth);
      const aim = course + swayAngle + a.bias * cfg.spread;
      let turtleAim = aim;
      let turtleMaxTurn = 0.9 * cfg.grip;
      if (a.startleTimer > 0) a.startleTimer = Math.max(0, a.startleTimer - dt);

      // Species motion
      if (this.species === "dragons") {
        a.phase += dt * 3.6 * a.pace * (a.startleTimer > 0 ? 1.45 : 1);
        const dragonAim = aim + 0.16 * Math.sin(a.phase * 0.45 + a.id);
        const spdMult = a.startleTimer > 0 ? 1.75 : 1.0;
        const tvx = Math.cos(dragonAim) * cruise * spdMult;
        const tvy = Math.sin(dragonAim) * cruise * spdMult;
        a.vx += (tvx - a.vx) * cfg.grip * dt;
        a.vy += (tvy - a.vy) * cfg.grip * dt;

        // Crimson sparks shed from serpentine tail tip
        const twU = -0.55;
        const twV = dragonWave(twU, a.phase);
        const cosH = Math.cos(a.heading);
        const sinH = Math.sin(a.heading);
        if (Math.random() < 0.6) {
          this.shedTrailAt(
            a.x + (twU * cosH - twV * sinH) * a.span,
            a.y + (twU * sinH + twV * cosH) * a.span,
            0.22 * cfg.trail * a.depth,
          );
        }
        // Startled flame-spark bursts ahead of jaws
        if (a.startleTimer > 0 && Math.random() < 0.75) {
          const jv = dragonWave(0.38, a.phase);
          this.shedTrailAt(
            a.x + (0.44 * cosH - jv * sinH) * a.span,
            a.y + (0.44 * sinH + jv * cosH) * a.span,
            0.38 * cfg.trail * a.depth,
          );
        }
      } else if (this.species === "moths") {
        if (a.glideTimer > 0) {
          a.glideTimer -= dt;
          a.glide = Math.min(1, a.glide + dt * 6);
        } else {
          a.glide = Math.max(0, a.glide - dt * 5);
          if (Math.random() < dt * 0.35 * 2.75) {
            a.glideTimer = 0.5 + Math.random() * 0.9;
          }
        }
        const curSpeed = Math.hypot(a.vx, a.vy);
        const speedFrac = clamp(curSpeed / Math.max(1, cruise), 0, 1.5);
        a.phase +=
          dt * 2.6 * Math.PI * 2 * (0.8 + 0.6 * speedFrac) * (1 - 0.9 * a.glide);
        const downstroke = Math.max(0, -Math.sin(a.phase));
        const targetSpd = cruise * (1 + 0.4 * downstroke * (1 - a.glide));
        const tvx = Math.cos(aim) * targetSpd;
        const tvy = Math.sin(aim) * targetSpd;
        a.vx += (tvx - a.vx) * cfg.grip * dt;
        a.vy += (tvy - a.vy) * cfg.grip * dt;

        // Wingtips shed trail
        if (Math.random() < 0.45) {
          const perpX = -Math.sin(a.heading);
          const perpY = Math.cos(a.heading);
          const wingOff = a.span * 0.36;
          const shed = (0.14 + 0.16 * downstroke) * cfg.trail * a.depth;
          this.shedTrailAt(a.x + perpX * wingOff, a.y + perpY * wingOff, shed);
          this.shedTrailAt(a.x - perpX * wingOff, a.y - perpY * wingOff, shed);
        }
      } else if (this.species === "rabbits") {
        a.alarm = Math.max(0, a.alarm - 0.7 * dt);
        if (a.fleeTimer > 0) {
          a.fleeTimer = Math.max(0, a.fleeTimer - dt);
          const f = a.fleeTimer / Math.max(0.01, a.fleeMaxTimer);
          const spd = cruise + (a.fleeSpeed - cruise) * f * f;
          const tvx = Math.cos(a.fleeAngle) * spd;
          const tvy = Math.sin(a.fleeAngle) * spd;
          a.vx += (tvx - a.vx) * 10 * dt;
          a.vy += (tvy - a.vy) * 10 * dt;
        } else {
          a.runRestTimer -= dt;
          if (a.runRestTimer <= 0) {
            a.isRunning = !a.isRunning;
            a.runRestTimer = a.isRunning
              ? 0.5 + Math.random() * 1.1
              : 0.3 + Math.random() * 1.1;
          }
          if (a.isRunning) {
            const tvx = Math.cos(aim) * cruise;
            const tvy = Math.sin(aim) * cruise;
            a.vx += (tvx - a.vx) * cfg.grip * 2 * dt;
            a.vy += (tvy - a.vy) * cfg.grip * 2 * dt;
          } else {
            const brake = Math.exp(-6 * dt);
            a.vx *= brake;
            a.vy *= brake;
          }
        }
        const curSpd = Math.hypot(a.vx, a.vy);
        const hopTarget = curSpd > 12 ? 1 : 0;
        a.hopAmount += (hopTarget - a.hopAmount) * Math.min(1, dt * 8);
        const prevHop = a.hopPhase;
        a.hopPhase +=
          (dt * Math.max(curSpd, 30 * a.hopAmount)) / Math.max(4, 0.32 * a.span);
        if (Math.floor(a.hopPhase) > Math.floor(prevHop) && a.hopAmount > 0.25) {
          this.stampTrail(
            Math.floor(a.x / this.cw),
            Math.floor((a.y + a.span * 0.12) / this.ch),
            0,
            0.5 * a.depth * cfg.trail,
          );
        }
        if (Math.abs(a.vx) > 4) {
          a.facingRight = a.vx >= 0;
        }
      } else if (this.species === "turtles") {
        // Look for nearest food pellet within 200px
        let nearestIdx = -1;
        let nearestDist = 200;
        for (let p = 0; p < this.pellets.length; p++) {
          const pel = this.pellets[p];
          const d = Math.hypot(pel.x - a.x, pel.y - a.y);
          if (d < nearestDist) {
            nearestDist = d;
            nearestIdx = p;
          }
        }
        let targetSpd = cruise * (0.85 + 0.25 * Math.sin(0.5 * this.simTime + a.id));
        if (nearestIdx !== -1) {
          const pel = this.pellets[nearestIdx];
          if (nearestDist <= 0.32 * a.span + 6) {
            this.stampTrail(
              Math.floor(pel.x / this.cw),
              Math.floor(pel.y / this.ch),
              2,
              0.7,
            );
            this.pellets.splice(nearestIdx, 1);
          } else {
            const hunger = 1 - nearestDist / 200;
            turtleAim = Math.atan2(pel.y - a.y, pel.x - a.x);
            turtleMaxTurn = 0.9 * cfg.grip + 1.6 * hunger;
            targetSpd = cruise * (1 + 0.8 * hunger);
          }
        } else {
          turtleAim = aim + 0.24 * Math.sin(0.35 * this.simTime + 1.7 * a.id);
        }

        const tvx = Math.cos(a.heading) * targetSpd;
        const tvy = Math.sin(a.heading) * targetSpd;
        a.vx += (tvx - a.vx) * cfg.grip * dt;
        a.vy += (tvy - a.vy) * cfg.grip * dt;
        a.phase += dt * (1.4 + Math.hypot(a.vx, a.vy) / 40);
        if (Math.random() < 0.5) {
          this.shedTrailAt(
            a.x - Math.cos(a.heading) * a.span * 0.3,
            a.y - Math.sin(a.heading) * a.span * 0.3,
            0.15 * cfg.trail * a.depth,
          );
        }
      } else if (this.species === "squid") {
        a.phase = (a.phase + dt * 0.6 * (0.9 + 0.2 * a.roll)) % 1;
        if (a.phase < 0.22) {
          const t = a.phase / 0.22;
          a.squeeze = t * t * (3 - 2 * t);
          const accel = 6.2 * cruise;
          a.vx += Math.cos(a.heading) * accel * dt;
          a.vy += Math.sin(a.heading) * accel * dt;
        } else {
          const t = (a.phase - 0.22) / 0.78;
          a.squeeze = 1 - t * t * (3 - 2 * t);
        }
        a.vx -= 1.4 * a.vx * dt;
        a.vy -= 1.4 * a.vy * dt;
        if (a.phase < 0.16) {
          const gp = a.phase / 0.16;
          a.pulseGlow = gp * gp * (3 - 2 * gp);
        } else {
          a.pulseGlow = Math.exp(-4.5 * (a.phase - 0.16));
        }
      } else if (this.species === "owls") {
        a.stateTimer -= dt;
        if (a.stateTimer <= 0) {
          if (a.state === "hover") {
            a.state = "swoop";
            a.stateTimer = 0.18 + Math.random() * 0.25;
          } else if (a.state === "swoop") {
            if (Math.random() < 0.5) {
              a.state = "cruise";
              a.stateTimer = 1.2 + Math.random() * 2.8;
            } else {
              a.state = "hover";
              a.stateTimer = 0.5 + Math.random() * 1.4;
            }
          } else {
            a.state = Math.random() < 0.35 ? "swoop" : "hover";
            a.stateTimer =
              a.state === "swoop"
                ? 0.2 + Math.random() * 0.22
                : 0.5 + Math.random() * 1.4;
          }
        }
        const targetTuck = a.state === "swoop" ? 1 : 0;
        a.tuck += (targetTuck - a.tuck) * Math.min(1, dt * 6);
        const beatHz = a.state === "hover" ? 3.4 : 2.2;
        a.phase += dt * beatHz * Math.PI * 2 * (1 - 0.85 * a.tuck);
        const speedMult =
          a.state === "swoop" ? 3.4 : a.state === "hover" ? 0.35 : 1.1;
        const tvx = Math.cos(aim) * cruise * speedMult;
        const tvy = Math.sin(aim) * cruise * speedMult;
        a.vx += (tvx - a.vx) * cfg.grip * dt;
        a.vy += (tvy - a.vy) * cfg.grip * dt;
        if (a.state === "swoop") {
          this.shedTrailAt(a.x, a.y, 0.22 * cfg.trail * a.depth);
        }
      } else if (this.species === "eagles") {
        if (a.glideTimer > 0) {
          a.glideTimer -= dt;
          a.glide = Math.min(1, a.glide + dt * 3);
        } else {
          a.glide = Math.max(0, a.glide - dt * 2.5);
          if (Math.random() < dt * 0.4) {
            a.glideTimer = 1 + Math.random() * 1.5;
          }
        }
        a.phase += dt * 1.25 * Math.PI * 2 * 0.85 * a.pace * (1 - 0.92 * a.glide);
        const tvx = Math.cos(aim) * cruise;
        const tvy = Math.sin(aim) * cruise;
        a.vx += (tvx - a.vx) * cfg.grip * dt;
        a.vy += (tvy - a.vy) * cfg.grip * dt;
      }

      // Separation
      for (let j = 0; j < this.animals.length; j++) {
        if (i === j) continue;
        const b = this.animals[j];
        if (Math.abs(a.depth - b.depth) >= 0.18) continue;
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        const minDist = (a.span + b.span) * 0.45;
        if (dist > 0.5 && dist < minDist) {
          const push = ((1 - dist / minDist) * cfg.separation * dt) / minDist;
          a.vx += dx * push;
          a.vy += dy * push;
        }
      }

      // Cap velocity
      const baseMax = cruise * (this.species === "owls" ? 3.8 : 1.7) + (a.startleTimer > 0 ? 300 : 0);
      const maxSpd =
        this.species === "rabbits" && a.fleeTimer > 0
          ? Math.max(baseMax, a.fleeSpeed)
          : baseMax;
      const spd = Math.hypot(a.vx, a.vy);
      if (spd > maxSpd) {
        a.vx = (a.vx / spd) * maxSpd;
        a.vy = (a.vy / spd) * maxSpd;
      }

      a.x += a.vx * dt;
      a.y += a.vy * dt;

      // Turn heading smoothly toward target/velocity
      const targetHeading =
        this.species === "turtles"
          ? turtleAim
          : this.species === "squid"
            ? aim
            : Math.atan2(a.vy, a.vx);
      let diff = targetHeading - a.heading;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      const turnLimit =
        this.species === "owls" && a.state === "swoop"
          ? 14
          : this.species === "turtles"
            ? turtleMaxTurn
            : this.species === "squid"
              ? 0.6 * cfg.grip
              : this.species === "rabbits"
                ? a.fleeTimer > 0
                  ? 10
                  : 3
                : 5;
      const dHeading = clamp(diff, -turnLimit * dt, turnLimit * dt);
      a.heading += dHeading;
      if (this.species === "squid") {
        const instantRate = dHeading / Math.max(1e-4, dt);
        a.turnRate += (instantRate - a.turnRate) * Math.min(1, dt * 6);
      }

      // Wrap off-screen
      const margin = a.span * 1.15;
      const offRight = a.x > this.cssW + margin && (a.vx > 0 || (this.species === "rabbits" && a.facingRight));
      const offLeft = a.x < -margin && a.vx < 0;
      const offTop = a.y < -margin && a.vy < 0;
      const offBottom = a.y > this.cssH + margin && a.vy > 0;

      if (offRight || offLeft || offTop || offBottom) {
        const respawn = this.spawnAnimal(false);
        a.x = respawn.x;
        a.y = respawn.y;
      }
    }
  }

  private drawFrame() {
    const ctx = this.ctx;
    const cfg = CONFIGS[this.species];

    // Copy cached grid background
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.drawImage(this.bgCanvas, 0, 0);
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    const fontPx = Math.max(6, Math.round(this.ch * 0.74));
    ctx.font = `600 ${fontPx}px ${this.canvasFont}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // Track solid cells so trails & strokes never paint over solids
    const totalCells = this.cols * this.rows;
    const solidMask = new Uint8Array(totalCells);

    // Draw twinkling trail squares first
    const [tr, tg, tb] = cfg.trailColor;
    const baseSq = Math.max(2, Math.round(0.19 * this.cw));
    for (let cy = 0; cy < this.rows; cy++) {
      const rowOff = cy * this.cols;
      for (let cx = 0; cx < this.cols; cx++) {
        const e = this.trailField[rowOff + cx];
        if (e < 0.04) continue;
        const step = Math.min(6, Math.ceil((e / 1.4) * 6));
        const h = this.cellHashes[rowOff + cx];
        const twinkle = 0.75 + 0.25 * Math.sin(5 * this.simTime + h * 40);
        const alpha = 0.85 * (step / 6) * twinkle;
        const sz = e > 0.6 ? baseSq + 1 : baseSq;
        const sx = cx * this.cw + (this.cw * 0.5 - sz * 0.5);
        const sy = cy * this.ch + (this.ch * 0.6 - sz * 0.5);
        ctx.fillStyle = rgbStr(tr, tg, tb, alpha);
        ctx.fillRect(sx, sy, sz, sz);
      }
    }

    // Draw Squid marine snow & Y2K Dragon 4-point chrome/crimson star glints
    if (this.species === "dragons" && this.snow.length > 0) {
      for (const p of this.snow) {
        const cx = Math.floor(p.x / this.cw);
        const cy = Math.floor(p.y / this.ch);
        if (cx < 0 || cx >= this.cols || cy < 0 || cy >= this.rows) continue;
        const pulse = 0.5 + 0.5 * Math.sin(this.simTime * 3.1 + p.phase);
        const fogGlint = (1 - p.depth) * 0.55;
        const baseR = p.star ? 238 : 244;
        const baseG = p.star ? 26 : 248;
        const baseB = p.star ? 26 : 255;
        const sr = mix(baseR * (0.45 + 0.55 * pulse), BG_R, fogGlint);
        const sg = mix(baseG * (0.45 + 0.55 * pulse), BG_G, fogGlint);
        const sb = mix(baseB * (0.45 + 0.55 * pulse), BG_B, fogGlint);
        ctx.fillStyle = rgbStr(sr, sg, sb);
        const glintChar = pulse > 0.78 ? (p.star ? "+" : "*") : ".";
        ctx.fillText(
          glintChar,
          cx * this.cw + this.cw * 0.5,
          cy * this.ch + this.ch * 0.5 + 1,
        );
      }
    } else if (this.species === "squid" && this.snow.length > 0) {
      for (const p of this.snow) {
        const cx = Math.floor(p.x / this.cw);
        const cy = Math.floor(p.y / this.ch);
        if (cx < 0 || cx >= this.cols || cy < 0 || cy >= this.rows) continue;
        const tw = 0.65 + 0.35 * Math.sin(this.simTime * 1.6 + p.phase);
        const fogSnow = (1 - p.depth) * 0.68;
        const baseR = p.star ? 235 : 192;
        const baseG = p.star ? 36 : 196;
        const baseB = p.star ? 34 : 208;
        const sr = mix(baseR * tw, BG_R, fogSnow);
        const sg = mix(baseG * tw, BG_G, fogSnow);
        const sb = mix(baseB * tw, BG_B, fogSnow);
        ctx.fillStyle = rgbStr(sr, sg, sb);
        ctx.fillText(
          p.star ? "*" : ".",
          cx * this.cw + this.cw * 0.5,
          cy * this.ch + this.ch * 0.5 + 1,
        );
      }
    }

    // Draw Sea turtle crimson food pellets
    if (this.species === "turtles" && this.pellets.length > 0) {
      for (const pel of this.pellets) {
        const cx = Math.floor(pel.x / this.cw);
        const cy = Math.floor(pel.y / this.ch);
        if (cx < 0 || cx >= this.cols || cy < 0 || cy >= this.rows) continue;
        const lifeFrac = pel.age / pel.maxAge;
        const alpha = lifeFrac > 0.7 ? clamp((1 - lifeFrac) / 0.3, 0, 1) : 1;
        ctx.fillStyle = rgbStr(236, 32, 28, alpha);
        ctx.fillText(
          lifeFrac < 0.55 ? "o" : ".",
          cx * this.cw + this.cw * 0.5,
          cy * this.ch + this.ch * 0.5 + 1,
        );
      }
    }

    const flickerStep = Math.floor(this.simTime * 6);
    const sparkleStep = Math.floor(this.simTime * 2.4);

    // Rasterize each animal from back to front
    for (const a of this.animals) {
      const isRabbit = this.species === "rabbits";
      const hopFrac = isRabbit ? a.hopPhase % 1 : 0;
      const air = isRabbit ? Math.sin(Math.PI * hopFrac) * a.hopAmount : 0;
      const stretch = isRabbit
        ? Math.sin(2 * Math.PI * hopFrac - 0.4) * a.hopAmount
        : 0;
      const span = isRabbit ? a.span * (1 + 0.08 * air) : a.span;
      const drawX = a.x;
      const drawY = isRabbit ? a.y - 0.16 * a.span * air : a.y;

      const box = cfg.extent * span * (this.species === "squid" ? 1.25 : 1);
      const cMin = Math.max(0, Math.floor((drawX - box) / this.cw));
      const cMax = Math.min(this.cols - 1, Math.ceil((drawX + box) / this.cw));
      const rMin = Math.max(0, Math.floor((drawY - box) / this.ch));
      const rMax = Math.min(this.rows - 1, Math.ceil((drawY + box) / this.ch));

      let cosH = Math.cos(a.heading);
      let sinH = Math.sin(a.heading);
      let downX = -sinH;
      let downY = cosH;

      if (isRabbit) {
        const tilt = clamp(
          Math.atan2(a.vy, Math.max(8, Math.abs(a.vx))) * 0.35,
          -0.6,
          0.6,
        );
        const ct = Math.cos(tilt);
        const st = Math.sin(tilt);
        if (a.facingRight) {
          cosH = ct;
          sinH = st;
          downX = -st;
          downY = ct;
        } else {
          cosH = -ct;
          sinH = st;
          downX = st;
          downY = ct;
        }
      }

      const fog = (1 - a.depth) * cfg.fog;
      const wobble = this.species === "moths" ? 0.06 * Math.sin(a.phase) : 0;
      const cosW = isRabbit ? cosH : Math.cos(a.heading + wobble);
      const sinW = isRabbit ? sinH : Math.sin(a.heading + wobble);
      const downWX = isRabbit ? downX : -sinW;
      const downWY = isRabbit ? downY : cosW;

      const toLocal = (px: number, py: number): [number, number] => {
        const dx = (px - drawX) / span;
        const dy = (py - drawY) / span;
        return [dx * cosW + dy * sinW, dx * downWX + dy * downWY];
      };

      const sampleAt = (u: number, v: number): ShapeSample | false => {
        if (this.species === "dragons") return sampleDragon(u, v, a, this.simTime);
        if (this.species === "moths") return sampleMoth(u, v, a);
        if (this.species === "rabbits") return sampleRabbit(u, v, a, air, stretch);
        if (this.species === "turtles") return sampleTurtle(u, v, a);
        if (this.species === "squid") return sampleSquid(u, v, a, this.simTime);
        if (this.species === "owls") return sampleOwl(u, v, a);
        return sampleEagle(u, v, a);
      };

      for (let cy = rMin; cy <= rMax; cy++) {
        const pyTop = cy * this.ch;
        const rowOff = cy * this.cols;
        for (let cx = cMin; cx <= cMax; cx++) {
          const pxLeft = cx * this.cw;
          const idx = rowOff + cx;

          let centerSample: ShapeSample | false = false;
          let hits = 0;
          let firstSample: ShapeSample | false = false;

          for (let s = 0; s < 5; s++) {
            const [ox, oy] = SUB_OFFSETS[s];
            const [lu, lv] = toLocal(pxLeft + ox * this.cw, pyTop + oy * this.ch);
            const res = sampleAt(lu, lv);
            if (res) {
              hits++;
              if (!firstSample) firstSample = res;
              if (s === 0) centerSample = res;
            }
          }

          if (hits === 0 || !firstSample) {
            // Squid bioluminescent pulse halo around mantle
            if (this.species === "squid" && a.pulseGlow > 0.14 && !solidMask[idx]) {
              const [hu, hv] = toLocal(
                pxLeft + this.cw * 0.5,
                pyTop + this.ch * 0.5,
              );
              if (hu >= -0.05 && hu <= 0.58) {
                const hs = (hu + 0.02) / 0.54;
                const mantleHw =
                  0.1 *
                  (1 - 0.16 * a.squeeze) *
                  Math.sqrt(Math.max(0, 1 - Math.pow(clamp(hs, 0, 1), 2.4)));
                const dEdge = Math.abs(hv) - mantleHw;
                if (dEdge > 0 && dEdge < 0.085 && hash32(idx, a.id, 91) < a.pulseGlow * 0.65) {
                  const glowAlpha = clamp(
                    (1 - dEdge / 0.085) * a.pulseGlow * (1 - fog * 0.8),
                    0,
                    0.85,
                  );
                  ctx.fillStyle = rgbStr(238, 26, 24, glowAlpha);
                  ctx.fillText(".", pxLeft + this.cw * 0.5, pyTop + this.ch * 0.5 + 1);
                }
              }
            }
            continue;
          }
          const coverage = hits / 5;
          const [cu, cv] = toLocal(pxLeft + this.cw * 0.5, pyTop + this.ch * 0.5);
          const qu = Math.round(cu * 24);
          const qv = Math.round(cv * 24);
          const bodyHash = hash32(a.id, qu, qv);
          const flicker = 0.97 + 0.06 * hash32(idx, flickerStep, 19);

          if (!centerSample || coverage < 0.6) {
            // Edge stroke cell (never over solid)
            if (solidMask[idx]) continue;
            const fade = clamp(fog + 0.55 - 0.45 * coverage, 0, 1);
            const er = mix(firstSample.r * flicker, BG_R, fade);
            const eg = mix(firstSample.g * flicker, BG_G, fade);
            const eb = mix(firstSample.b * flicker, BG_B, fade);
            const edgeChars = coverage >= 0.5 ? ":;" : ".',`";
            const chIdx = Math.floor(bodyHash * edgeChars.length);
            ctx.fillStyle = rgbStr(er, eg, eb);
            ctx.fillText(
              edgeChars[chIdx],
              pxLeft + this.cw * 0.5,
              pyTop + this.ch * 0.5 + 1,
            );
          } else {
            // Solid cell
            solidMask[idx] = 1;
            let sr = centerSample.r;
            let sg = centerSample.g;
            let sb = centerSample.b;

            if (centerSample.kind === "shine" && cfg.shimmer > 0) {
              const wave = Math.sin(
                2.2 * this.simTime + 9 * cu + 6 * cv + 2 * a.heading,
              );
              const mult = 1 - 0.4 * cfg.shimmer + cfg.shimmer * wave;
              sr *= mult;
              sg *= mult;
              sb *= mult;
            }

            sr *= flicker;
            sg *= flicker;
            sb *= flicker;

            const fillFade =
              centerSample.kind === "soft"
                ? Math.min(1, 0.62 + 0.38 * fog)
                : fog;
            const fr = mix(sr, BG_R, fillFade);
            const fg = mix(sg, BG_G, fillFade);
            const fb = mix(sb, BG_B, fillFade);

            ctx.fillStyle = rgbStr(fr, fg, fb);
            ctx.fillRect(pxLeft + 1, pyTop + 1, this.cw - 1, this.ch - 1);

            // Glyph color & choice
            let gr = fr * 0.42;
            let gg = fg * 0.42;
            let gb = fb * 0.42;
            let glyphSet = centerSample.glyphs ?? RAMP;

            if (centerSample.kind === "dark") {
              gr = fr * 1.7 + 32;
              gg = fg * 1.7 + 32;
              gb = fb * 1.7 + 36;
              glyphSet = centerSample.glyphs ?? "#%@";
            } else if (centerSample.kind === "light") {
              glyphSet = centerSample.glyphs ?? "o*";
            } else if (centerSample.kind === "fur") {
              const furLum = 0.299 * fr + 0.587 * fg + 0.114 * fb;
              if (furLum >= 155) {
                gr = fr * 0.44;
                gg = fg * 0.44;
                gb = fb * 0.47;
              } else {
                gr = fr * 1.6 + 36;
                gg = fg * 1.6 + 36;
                gb = fb * 1.6 + 40;
              }
              glyphSet = centerSample.glyphs ?? "8#@";
            } else if (centerSample.kind === "bright") {
              gr = fr * 1.05 + 50;
              gg = fg * 1.05 + 50;
              gb = fb * 1.05 + 50;
              glyphSet = centerSample.glyphs ?? ".:*";
            }

            // Periodic chrome-white / crimson sparkle
            const sparkRate =
              centerSample.kind === "shine" ? cfg.sparkle : cfg.sparkle / 3;
            if (hash32(idx, sparkleStep, a.id) < sparkRate) {
              if (hash32(idx, a.id, sparkleStep + 17) < 0.32) {
                gr = 255;
                gg = 46;
                gb = 42;
              } else {
                gr = 248;
                gg = 250;
                gb = 255;
              }
            }

            let gChar: string;
            if (glyphSet === RAMP) {
              const lum = (0.299 * fr + 0.587 * fg + 0.114 * fb) / 255;
              const jitter = bodyHash < 0.33 ? -1 : bodyHash > 0.67 ? 1 : 0;
              const rIdx = clamp(
                Math.round((1 - lum) * (RAMP.length - 1)) + jitter,
                0,
                RAMP.length - 1,
              );
              gChar = RAMP[rIdx];
            } else {
              gChar = glyphSet[Math.floor(bodyHash * glyphSet.length)];
            }

            ctx.fillStyle = rgbStr(gr, gg, gb);
            ctx.fillText(gChar, pxLeft + this.cw * 0.5, pyTop + this.ch * 0.5 + 1);
          }
        }
      }

      // Additional lines & eye spots
      const lines: LineSeg[] = [];
      const spots: Spot[] = [];

      if (this.species === "dragons") {
        const wHornBase = dragonWave(0.23, a.phase);
        const wHornTip = dragonWave(0.08, a.phase);
        const wSnout = dragonWave(0.34, a.phase);
        const wEye = dragonWave(0.27, a.phase);
        const wSway = 0.022 * Math.sin(a.phase);
        lines.push(
          // Swept mirror-chrome horns
          { u0: 0.23, v0: wHornBase + 0.044, u1: 0.08, v1: wHornTip + 0.135, r: 244, g: 248, b: 255, endGlyph: "^" },
          { u0: 0.23, v0: wHornBase - 0.044, u1: 0.08, v1: wHornTip - 0.135, r: 244, g: 248, b: 255, endGlyph: "^" },
          // Flowing crimson whiskers
          { u0: 0.34, v0: wSnout + 0.028, u1: 0.46, v1: wSnout + 0.105 + wSway, r: 238, g: 22, b: 22, endGlyph: "~" },
          { u0: 0.34, v0: wSnout - 0.028, u1: 0.46, v1: wSnout - 0.105 - wSway, r: 238, g: 22, b: 22, endGlyph: "~" },
        );
        spots.push(
          { u: 0.27, v: wEye + 0.042, fill: [238, 18, 18], glyphColor: [255, 242, 242], glyph: "●" },
          { u: 0.27, v: wEye - 0.042, fill: [238, 18, 18], glyphColor: [255, 242, 242], glyph: "●" },
        );
      } else if (this.species === "moths" && span > 65) {
        lines.push(
          { u0: 0.17, v0: 0.014, u1: 0.36, v1: 0.13, r: 212, g: 216, b: 226 },
          { u0: 0.17, v0: -0.014, u1: 0.36, v1: -0.13, r: 212, g: 216, b: 226 },
        );
      } else if (this.species === "rabbits") {
        lines.push({
          u0: 0.09,
          v0: 0.1,
          u1: 0.16 + 0.05 * Math.max(0, stretch),
          v1: 0.155 - 0.02 * air,
          r: 204,
          g: 208,
          b: 218,
        });
        spots.push({
          u: 0.2,
          v: -0.09,
          fill: [225, 18, 18],
          glyphColor: [255, 238, 238],
          glyph: "●",
        });
      } else if (this.species === "turtles") {
        spots.push(
          { u: 0.37, v: 0.045, fill: [225, 22, 20], glyphColor: [18, 6, 6], glyph: "●" },
          { u: 0.37, v: -0.045, fill: [225, 22, 20], glyphColor: [18, 6, 6], glyph: "●" },
        );
      } else if (this.species === "squid") {
        spots.push(
          { u: -0.055, v: 0.06, fill: [232, 22, 20], glyphColor: [18, 6, 8], glyph: "●" },
          { u: -0.055, v: -0.06, fill: [232, 22, 20], glyphColor: [18, 6, 8], glyph: "●" },
        );
      } else if (this.species === "owls") {
        lines.push(
          { u0: 0.19, v0: 0.06, u1: 0.26, v1: 0.08, r: 212, g: 26, b: 24, endGlyph: "^" },
          { u0: 0.19, v0: -0.06, u1: 0.26, v1: -0.08, r: 212, g: 26, b: 24, endGlyph: "^" },
        );
        spots.push(
          { u: 0.135, v: 0.045, fill: [235, 20, 18], glyphColor: [16, 4, 4], glyph: "●" },
          { u: 0.135, v: -0.045, fill: [235, 20, 18], glyphColor: [16, 4, 4], glyph: "●" },
        );
      } else if (this.species === "eagles") {
        lines.push(
          { u0: -0.14, v0: 0.035, u1: -0.24, v1: 0.045, r: 225, g: 24, b: 22 },
          { u0: -0.14, v0: -0.035, u1: -0.24, v1: -0.045, r: 225, g: 24, b: 22 },
        );
        if (span > 90) {
          const ev = Math.max(0.026, this.cw / span);
          spots.push(
            { u: 0.225, v: ev, fill: [232, 22, 20], glyphColor: [14, 6, 8], glyph: "●" },
            { u: 0.225, v: -ev, fill: [232, 22, 20], glyphColor: [14, 6, 8], glyph: "●" },
          );
        }
      }

      const toWorld = (lu: number, lv: number): [number, number] => [
        drawX + (lu * cosH + lv * downX) * span,
        drawY + (lu * sinH + lv * downY) * span,
      ];

      // Squid 8 waving arms + 2 dotted club tentacles
      if (this.species === "squid") {
        const bunch = 1 - 0.55 * a.squeeze;
        const armPhaseRad = a.phase * Math.PI * 2;
        for (let arm = 0; arm < 8; arm++) {
          const tSide = (arm / 7) * 2 - 1;
          const armLen = 0.42 * (0.86 + 0.28 * hash32(a.id, arm, 3));
          for (let segIdx = 0; segIdx < 12; segIdx++) {
            const f0 = segIdx / 12;
            const f1 = (segIdx + 1) / 12;
            const v0 =
              tSide * (0.045 + 0.035 * f0) * bunch +
              0.035 * Math.sin(armPhaseRad - 3.5 * f0 + 1.3 * arm) +
              0.07 * a.turnRate * f0 * f0;
            const v1 =
              tSide * (0.045 + 0.035 * f1) * bunch +
              0.035 * Math.sin(armPhaseRad - 3.5 * f1 + 1.3 * arm) +
              0.07 * a.turnRate * f1 * f1;
            const u0 = -0.09 - f0 * armLen;
            const u1 = -0.09 - f1 * armLen;
            const fadeArm = clamp(fog + f0 * 0.42, 0, 1);
            const ar = mix(196, BG_R, fadeArm);
            const ag = mix(200, BG_G, fadeArm);
            const ab = mix(212, BG_B, fadeArm);
            const [wx, wy] = toWorld((u0 + u1) * 0.5, (v0 + v1) * 0.5);
            const cx = Math.floor(wx / this.cw);
            const cy = Math.floor(wy / this.ch);
            if (cx < 0 || cx >= this.cols || cy < 0 || cy >= this.rows) continue;
            const idx = cy * this.cols + cx;
            if (solidMask[idx]) continue;
            const wdx = (u1 - u0) * cosH + (v1 - v0) * downX;
            const wdy = (u1 - u0) * sinH + (v1 - v0) * downY;
            const wAng = (((Math.atan2(wdy, wdx) % Math.PI) + Math.PI) % Math.PI);
            const ch =
              wAng < Math.PI / 8 || wAng > (7 * Math.PI) / 8
                ? "-"
                : wAng < (3 * Math.PI) / 8
                  ? "\\"
                  : wAng < (5 * Math.PI) / 8
                    ? "|"
                    : "/";
            ctx.fillStyle = rgbStr(ar, ag, ab);
            ctx.fillText(ch, cx * this.cw + this.cw * 0.5, cy * this.ch + this.ch * 0.5 + 1);
          }
        }

        // 2 long tentacles ending in "o@o" clubs
        for (const side of [-1, 1]) {
          let tipX = drawX;
          let tipY = drawY;
          for (let stepIdx = 1; stepIdx <= 22; stepIdx++) {
            const f = stepIdx / 22;
            const lu = -0.09 - f * 0.78;
            const lv =
              side * (0.04 + 0.045 * f) * bunch +
              0.04 * Math.sin(armPhaseRad - 4.2 * f + side) +
              0.1 * a.turnRate * f * f;
            const [wx, wy] = toWorld(lu, lv);
            tipX = wx;
            tipY = wy;
            const cx = Math.floor(wx / this.cw);
            const cy = Math.floor(wy / this.ch);
            if (cx < 0 || cx >= this.cols || cy < 0 || cy >= this.rows) continue;
            const idx = cy * this.cols + cx;
            if (solidMask[idx]) continue;
            const isClub = stepIdx >= 20;
            const fadeT = clamp(fog + (isClub ? 0 : f * 0.35), 0, 1);
            ctx.fillStyle = rgbStr(
              mix(isClub ? 242 : 184, BG_R, fadeT),
              mix(isClub ? 26 : 188, BG_G, fadeT),
              mix(isClub ? 24 : 200, BG_B, fadeT),
            );
            const ch = isClub
              ? stepIdx === 21
                ? "@"
                : "o"
              : stepIdx % 2 === 0
                ? ":"
                : "|";
            ctx.fillText(ch, cx * this.cw + this.cw * 0.5, cy * this.ch + this.ch * 0.5 + 1);
          }
          if (Math.random() < 0.28) {
            this.shedTrailAt(tipX, tipY, 0.14 * cfg.trail * a.depth);
          }
        }
      }

      for (const seg of lines) {
        const [x0, y0] = toWorld(seg.u0, seg.v0);
        const [x1, y1] = toWorld(seg.u1, seg.v1);
        const dist = Math.hypot(x1 - x0, y1 - y0);
        const steps = Math.max(2, Math.ceil(dist / (this.cw * 0.5)));
        const ang = Math.atan2(y1 - y0, x1 - x0);
        const normAng = ((ang % Math.PI) + Math.PI) % Math.PI;
        const dirGlyph =
          normAng < Math.PI / 8 || normAng > (7 * Math.PI) / 8
            ? "-"
            : normAng < (3 * Math.PI) / 8
              ? "\\"
              : normAng < (5 * Math.PI) / 8
                ? "|"
                : "/";

        const lr = mix(seg.r, BG_R, fog);
        const lg = mix(seg.g, BG_G, fog);
        const lb = mix(seg.b, BG_B, fog);
        ctx.fillStyle = rgbStr(lr, lg, lb);

        for (let k = 0; k <= steps; k++) {
          const t = k / steps;
          const cx = Math.floor(mix(x0, x1, t) / this.cw);
          const cy = Math.floor(mix(y0, y1, t) / this.ch);
          if (cx < 0 || cx >= this.cols || cy < 0 || cy >= this.rows) continue;
          const idx = cy * this.cols + cx;
          if (solidMask[idx]) continue;
          const ch = k === steps && seg.endGlyph ? seg.endGlyph : dirGlyph;
          ctx.fillText(ch, cx * this.cw + this.cw * 0.5, cy * this.ch + this.ch * 0.5 + 1);
        }
      }

      for (const sp of spots) {
        const [wx, wy] = toWorld(sp.u, sp.v);
        const cx = Math.floor(wx / this.cw);
        const cy = Math.floor(wy / this.ch);
        if (cx < 0 || cx >= this.cols || cy < 0 || cy >= this.rows) continue;
        const pxLeft = cx * this.cw;
        const pyTop = cy * this.ch;
        ctx.fillStyle = rgbStr(
          mix(sp.fill[0], BG_R, fog),
          mix(sp.fill[1], BG_G, fog),
          mix(sp.fill[2], BG_B, fog),
        );
        ctx.fillRect(pxLeft + 1, pyTop + 1, this.cw - 1, this.ch - 1);
        ctx.fillStyle = rgbStr(sp.glyphColor[0], sp.glyphColor[1], sp.glyphColor[2]);
        ctx.fillText(sp.glyph, pxLeft + this.cw * 0.5, pyTop + this.ch * 0.5 + 1);
      }
    }
  }
}
