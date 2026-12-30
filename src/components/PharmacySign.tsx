import { useEffect, useRef, useState, type FormEvent } from 'react';
import { LEDS, PROGRAMS, PROGRAM_NAMES, SIZE, message, type Program, type ProgramName } from '../signPrograms';

const LEVELS = 14;
const FRAME_MS = 1000 / 30;
const CYCLE_MS = 7000;

/** One small picture per brightness step, so each frame only copies pixels. */
function makeSprites(cell: number): HTMLCanvasElement[] {
  return Array.from({ length: LEVELS + 1 }, (_, level) => {
    const v = level / LEVELS;
    const size = Math.ceil(cell * 2);
    const sprite = document.createElement('canvas');
    sprite.width = sprite.height = size;
    const ctx = sprite.getContext('2d')!;
    const c = size / 2;
    if (v > 0.25) {
      const glow = ctx.createRadialGradient(c, c, 0, c, c, c);
      glow.addColorStop(0, `rgba(40, 255, 140, ${0.5 * v})`);
      glow.addColorStop(1, 'rgba(40, 255, 140, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, size, size);
    }
    const mix = (off: number, on: number) => Math.round(off + (on - off) * v);
    ctx.fillStyle = `rgb(${mix(18, 90)}, ${mix(48, 255)}, ${mix(34, 165)})`;
    ctx.beginPath();
    ctx.arc(c, c, cell * (0.36 + 0.08 * v), 0, Math.PI * 2);
    ctx.fill();
    return sprite;
  });
}

export function PharmacySign() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const programRef = useRef<Program>(PROGRAMS.care.make());
  const redrawRef = useRef<() => void>(() => {});
  const [active, setActive] = useState<ProgramName | 'message'>('care');
  const [pinned, setPinned] = useState(false);
  const [draft, setDraft] = useState('');
  const [written, setWritten] = useState('');

  // Until someone picks a program the sign cycles on its own, as real ones do.
  useEffect(() => {
    if (pinned || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => {
      setActive(current => PROGRAM_NAMES[(PROGRAM_NAMES.indexOf(current as ProgramName) + 1) % PROGRAM_NAMES.length]);
    }, CYCLE_MS);
    return () => clearInterval(timer);
  }, [pinned]);

  useEffect(() => {
    let current = true;
    const start = () => {
      if (!current) return;
      programRef.current = active === 'message' ? message(written) : PROGRAMS[active].make();
      redrawRef.current();
    };
    start();
    // Text is drawn with the web font, so build it again once that has arrived.
    document.fonts?.load('800 16px "Albert Sans"').then(start, () => {});
    return () => { current = false; };
  }, [active, written]);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const heat = new Float32Array(SIZE * SIZE);
    let cell = 0;
    let sprites: HTMLCanvasElement[] = [];
    let frame = 0;
    let last = 0;
    let visible = true;

    const draw = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const led of LEDS) {
        const i = led.y * SIZE + led.x;
        const value = Math.max(programRef.current(led, time), heat[i]);
        heat[i] = heat[i] > 0.02 ? heat[i] * 0.93 : 0;
        const sprite = sprites[Math.round(Math.min(1, Math.max(0, value)) * LEVELS)];
        ctx.drawImage(sprite, (led.x + 0.5) * cell - sprite.width / 2, (led.y + 0.5) * cell - sprite.height / 2);
      }
    };
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < FRAME_MS - 2) return;
      last = now;
      draw(now / 1000);
    };
    const run = () => {
      cancelAnimationFrame(frame);
      if (visible && !still) frame = requestAnimationFrame(tick);
    };

    const resize = new ResizeObserver(() => {
      const width = Math.round(canvas.clientWidth * Math.min(devicePixelRatio || 1, 2));
      if (!width) return;
      canvas.width = canvas.height = width;
      cell = width / SIZE;
      sprites = makeSprites(cell);
      draw(1.6);
    });
    resize.observe(canvas);
    const onScreen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });
    onScreen.observe(canvas);
    redrawRef.current = () => { if (still && sprites.length) draw(1.6); };

    // LEDs light up under the pointer and fade out behind it.
    const onMove = (event: PointerEvent) => {
      if (still) return;
      const box = canvas.getBoundingClientRect();
      const px = ((event.clientX - box.left) / box.width) * SIZE;
      const py = ((event.clientY - box.top) / box.height) * SIZE;
      for (const { x, y } of LEDS) {
        const near = 1 - Math.hypot(x + 0.5 - px, y + 0.5 - py) / 3.4;
        const i = y * SIZE + x;
        if (near > heat[i]) heat[i] = near;
      }
    };
    canvas.addEventListener('pointermove', onMove);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      onScreen.disconnect();
      canvas.removeEventListener('pointermove', onMove);
    };
  }, []);

  const pick = (name: ProgramName) => {
    setPinned(true);
    setActive(name);
  };
  const write = (event: FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setPinned(true);
    setWritten(text);
    setActive('message');
  };

  const showing = active === 'message' ? `the words ${written}` : PROGRAMS[active].describe;
  return (
    <div className="sign">
      <div className="sign-body">
        <svg className="sign-case" viewBox="-3 -3 51 51" aria-hidden="true">
          <path className="sign-edge" d="M13 -1.4H32V13H46.4V32H32V46.4H13V32H-1.4V13H13Z" />
          <path className="sign-face" d="M13.4 -.6H31.6V13.4H45.6V31.6H31.6V45.6H13.4V31.6H-.6V13.4H13.4Z" />
        </svg>
        <canvas ref={canvasRef} role="img" aria-label={`LED pharmacy cross showing ${showing}`} />
      </div>
      <div className="sign-controls">
        <div className="sign-programs" role="group" aria-label="Choose what the sign shows">
          {PROGRAM_NAMES.map(name => (
            <button key={name} type="button" aria-pressed={active === name} onClick={() => pick(name)}>
              {PROGRAMS[name].label}
            </button>
          ))}
        </div>
        <form onSubmit={write}>
          <input id="sign-text" value={draft} onChange={e => setDraft(e.target.value)} maxLength={40} placeholder="Write on the sign" aria-label="Write on the sign" autoComplete="off" />
          <button type="submit">Light it up</button>
        </form>
      </div>
    </div>
  );
}
