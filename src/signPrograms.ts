/**
 * Programs for the LED pharmacy cross in the hero.
 * The board is a 45 x 45 grid whose arms are 17 LEDs wide. A program returns the
 * brightness (0 to 1) of one LED at a time in seconds.
 */
export const SIZE = 45;
export const ARM_START = 14;
export const ARM_END = 31;
const ARM = ARM_END - ARM_START;
const MID = (SIZE - 1) / 2;

export interface Led {
  x: number;
  y: number;
  /** Steps from the edge of the cross, 0 at the rim. */
  depth: number;
}

export type Program = (led: Led, time: number) => number;

const inCross = (x: number, y: number): boolean =>
  x >= 0 && y >= 0 && x < SIZE && y < SIZE &&
  ((x >= ARM_START && x < ARM_END) || (y >= ARM_START && y < ARM_END));

export const LEDS: Led[] = (() => {
  const leds: Led[] = [];
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      if (!inCross(x, y)) continue;
      let depth = 0;
      const clear = (r: number) =>
        inCross(x - r, y) && inCross(x + r, y) && inCross(x, y - r) && inCross(x, y + r) &&
        inCross(x - r, y - r) && inCross(x + r, y + r) && inCross(x - r, y + r) && inCross(x + r, y - r);
      while (clear(depth + 1)) depth++;
      leds.push({ x, y, depth });
    }
  }
  return leds;
})();

const mod = (a: number, b: number): number => ((a % b) + b) % b;
const inBand = (y: number): boolean => y >= ARM_START && y < ARM_END;

interface TextStrip {
  width: number;
  at: (x: number, y: number) => number;
}

/** Draws text at LED resolution, so any language and accent works. */
function textStrip(text: string, size = 16): TextStrip {
  const canvas = document.createElement('canvas');
  const font = `800 ${size}px "Albert Sans", Arial, sans-serif`;
  let ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  ctx.font = font;
  const width = Math.max(1, Math.ceil(ctx.measureText(text).width));
  canvas.width = width;
  canvas.height = ARM;
  ctx = canvas.getContext('2d', { willReadFrequently: true })!;
  ctx.font = font;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(text, 0, Math.round(ARM / 2 + size * 0.34));
  const { data } = ctx.getImageData(0, 0, width, ARM);
  return {
    width,
    at: (x, y) => (x < 0 || y < 0 || x >= width || y >= ARM ? 0 : Math.min(1, (data[(y * width + x) * 4 + 3] / 255) * 1.35)),
  };
}

const HEARTBEAT: [number, number][] = [
  [0, 22], [8, 22], [10, 19], [12, 22], [16, 22], [18, 25], [22, 3], [26, 40], [28, 22], [33, 22], [36, 17], [39, 22], [45, 22],
];
function heartbeatY(x: number): number {
  for (let i = 1; i < HEARTBEAT.length; i++) {
    const [x1, y1] = HEARTBEAT[i];
    if (x <= x1) {
      const [x0, y0] = HEARTBEAT[i - 1];
      return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
    }
  }
  return MID;
}

/** A heartbeat trace. The spike uses the full height of the cross. */
const care: Program = ({ x, y, depth }, t) => {
  const head = (t * 26) % (SIZE + 14);
  const age = mod(head - x, SIZE + 14);
  const a = heartbeatY(x - 0.5);
  const b = heartbeatY(x + 0.5);
  const near = y >= Math.min(a, b) - 0.9 && y <= Math.max(a, b) + 0.9;
  const trace = near ? Math.max(0, 1 - age / (SIZE + 4)) : 0;
  return Math.max(trace, depth === 0 ? 0.3 : 0);
};

/** A closing tag in the arm, with falling bits above and below it. */
function code(): Program {
  const tag = textStrip('</>', 19);
  const left = Math.round((SIZE - tag.width) / 2);
  return ({ x, y }, t) => {
    if (inBand(y)) return tag.at(x - left, y - ARM_START);
    const speed = 7 + ((x * 7) % 6);
    const phase = mod(t * speed - y + x * 13, 23);
    return x % 2 === 0 && phase < 9 ? 1 - phase / 9 : 0;
  };
}

/** Formulas from the HI-MED subjects, with a wave in the upper and lower arms. */
function teach(): Program {
  const text = scroller('a² + b² = c²     F = ma     pH = −log[H⁺]     ');
  return (led, t) => {
    if (inBand(led.y)) return text(led, t);
    const wave = MID + 6 * Math.sin(led.y / 3.2 + t * 3);
    return Math.max(0, 1 - Math.abs(led.x - wave) / 1.6);
  };
}

const yaoundeTime = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Douala', hour: '2-digit', minute: '2-digit' });

/** The time in Yaoundé. The rim fills up once a minute. */
function clock(): Program {
  let shown = '';
  let strip = textStrip('00:00');
  let seconds = 0;
  let checked = -1;
  return ({ x, y, depth }, t) => {
    if (t !== checked) {
      checked = t;
      const now = new Date();
      seconds = now.getSeconds() + now.getMilliseconds() / 1000;
      const text = yaoundeTime.format(now);
      if (text !== shown) strip = textStrip((shown = text));
    }
    if (depth === 0) {
      const turn = mod(Math.atan2(x - MID, MID - y) / (2 * Math.PI), 1);
      return turn <= seconds / 60 ? 0.95 : 0.16;
    }
    return inBand(y) ? strip.at(x - Math.round((SIZE - strip.width) / 2), y - ARM_START) : 0;
  };
}

function scroller(text: string): Program {
  const strip = textStrip(text);
  const span = Math.max(strip.width, SIZE) + 8;
  return ({ x, y }, t) => strip.at(Math.floor(mod(x + t * 20 - 6, span)), y - ARM_START);
}

/** Whatever the visitor typed. Short words stand still, longer ones scroll. */
export function message(text: string): Program {
  const strip = textStrip(text);
  const still = strip.width <= SIZE;
  const left = Math.round((SIZE - strip.width) / 2);
  const moving = scroller(text);
  return (led, t) => {
    if (inBand(led.y)) return still ? strip.at(led.x - left, led.y - ARM_START) : moving(led, t);
    return mod(led.depth - t * 6, 9) < 2 ? 0.8 : 0;
  };
}

export const PROGRAMS = {
  care: { label: 'Care', describe: 'a heartbeat trace', make: (): Program => care },
  teach: { label: 'Teach', describe: 'formulas scrolling past', make: teach },
  code: { label: 'Code', describe: 'a closing tag with falling bits', make: code },
  time: { label: 'Yaoundé time', describe: 'the current time in Yaoundé', make: clock },
};
export type ProgramName = keyof typeof PROGRAMS;
export const PROGRAM_NAMES = Object.keys(PROGRAMS) as ProgramName[];
