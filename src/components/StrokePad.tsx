import { useEffect, useRef, useState } from 'react';
import { acceptPointer, checkStrokeOrder, hasStrokeOrder, STROKES, strokesDone, type Pt, type StrokeCheck } from '../lib/strokes';

const SIZE = 256;
const INK_WIDTH = 14;
const CHECK_WIDTH = 26;
const TO_UNITS = 100 / SIZE;
const PEN_GRACE_MS = 1500;

type Px = [number, number, number]; // x, y, pressure (0 to 1)
interface Result { traced: number; stray: number; pass: boolean }

function mask(draw: (ctx: CanvasRenderingContext2D) => void): Uint8ClampedArray {
  const c = document.createElement('canvas');
  c.width = SIZE;
  c.height = SIZE;
  const ctx = c.getContext('2d')!;
  draw(ctx);
  const data = ctx.getImageData(0, 0, SIZE, SIZE).data;
  const out = new Uint8ClampedArray(SIZE * SIZE);
  for (let i = 0; i < out.length; i++) out[i] = data[i * 4 + 3] > 40 ? 1 : 0;
  return out;
}

function glyphMask(char: string): Uint8ClampedArray {
  return mask((ctx) => {
    ctx.fillStyle = '#000';
    ctx.font = `900 ${Math.round(SIZE * 0.78)}px 'Noto Sans KR', system-ui, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(char, SIZE / 2, SIZE / 2 + SIZE * 0.02);
  });
}

function inkMask(strokes: Px[][]): Uint8ClampedArray {
  return mask((ctx) => {
    ctx.strokeStyle = '#000';
    ctx.fillStyle = '#000';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = CHECK_WIDTH;
    for (const s of strokes) {
      ctx.beginPath();
      if (s.length === 1) {
        ctx.arc(s[0][0], s[0][1], CHECK_WIDTH / 2, 0, Math.PI * 2);
        ctx.fill();
        continue;
      }
      s.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.stroke();
    }
  });
}

function dilate(m: Uint8ClampedArray, r: number): Uint8ClampedArray {
  const out = new Uint8ClampedArray(m.length);
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      if (!m[y * SIZE + x]) continue;
      for (let dy = -r; dy <= r; dy += 2) {
        for (let dx = -r; dx <= r; dx += 2) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx >= 0 && ny >= 0 && nx < SIZE && ny < SIZE) out[ny * SIZE + nx] = 1;
        }
      }
    }
  }
  return out;
}

function scoreTrace(char: string, strokes: Px[][]): Result {
  const guide = glyphMask(char);
  const ink = inkMask(strokes);
  const tol = dilate(guide, 9);
  let guideCount = 0;
  let covered = 0;
  let inkCount = 0;
  let stray = 0;
  for (let i = 0; i < guide.length; i++) {
    if (guide[i]) {
      guideCount++;
      if (ink[i]) covered++;
    }
    if (ink[i]) {
      inkCount++;
      if (!tol[i]) stray++;
    }
  }
  const traced = guideCount ? covered / guideCount : 0;
  const strayShare = inkCount ? stray / inkCount : 0;
  return { traced, stray: strayShare, pass: traced >= 0.6 && strayShare <= 0.35 };
}

function orderMessage(checks: StrokeCheck[], total: number): string {
  const last = checks[checks.length - 1];
  if (!last) return '';
  const n = (i?: number) => (i === undefined ? '' : String(i + 1));
  switch (last.status) {
    case 'ok':
      return strokesDone(checks) === total
        ? 'All strokes in the right order.'
        : `Stroke ${n(last.matched)} done. Next: stroke ${n(last.matched! + 1)}.`;
    case 'wrong-order':
      return `That was stroke ${n(last.matched)}. Start with stroke ${n(last.expected)}.`;
    case 'reversed':
      return `Right line, wrong direction. Start at the dot for stroke ${n(last.expected)}.`;
    case 'off-path':
      return last.expected === undefined
        ? 'Extra strokes. The letter is already complete.'
        : `Start at the dot for stroke ${n(last.expected)}.`;
    case 'too-short':
      return 'That was too short to count. Draw the full stroke.';
  }
}

/** Pen pressure makes the line thicker or thinner. A mouse reports 0.5, which gives the normal width. */
const widthFor = (p: number) => INK_WIDTH * (0.55 + 0.9 * p);

function paint(canvas: HTMLCanvasElement | null, strokes: Px[][]) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, SIZE, SIZE);
  ctx.strokeStyle = '#18181b';
  ctx.fillStyle = '#18181b';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const s of strokes) {
    if (s.length === 1) {
      ctx.beginPath();
      ctx.arc(s[0][0], s[0][1], widthFor(s[0][2]) / 2, 0, Math.PI * 2);
      ctx.fill();
      continue;
    }
    for (let i = 1; i < s.length; i++) {
      ctx.lineWidth = widthFor((s[i - 1][2] + s[i][2]) / 2);
      ctx.beginPath();
      ctx.moveTo(s[i - 1][0], s[i - 1][1]);
      ctx.lineTo(s[i][0], s[i][1]);
      ctx.stroke();
    }
  }
}

interface Props {
  char: string;
  onResult?: (r: Result) => void;
}

export function StrokePad({ char, onResult }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef<number | null>(null);
  const penAtRef = useRef(0);
  const [strokes, setStrokes] = useState<Px[][]>([]);
  const [showGuide, setShowGuide] = useState(true);
  const [showOrder, setShowOrder] = useState(true);
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    paint(canvasRef.current, strokes);
  }, [strokes]);

  const ref = STROKES[char];
  const hasOrder = hasStrokeOrder(char);
  const units = strokes.map((s) => s.map(([x, y]) => [x * TO_UNITS, y * TO_UNITS] as Pt));
  const checks = hasOrder ? checkStrokeOrder(ref, units) : [];
  const done = strokesDone(checks);
  const complete = hasOrder && done === ref.length;
  const doneIdx = new Set(checks.filter((c) => c.status === 'ok').map((c) => c.matched!));
  const nextIdx = hasOrder ? ref.findIndex((_, i) => !doneIdx.has(i)) : -1;

  const toPx = (e: React.PointerEvent<HTMLCanvasElement>): Px => {
    const r = e.currentTarget.getBoundingClientRect();
    const pressure = e.pointerType === 'pen' && e.pressure > 0 ? e.pressure : 0.5;
    return [((e.clientX - r.left) / r.width) * SIZE, ((e.clientY - r.top) / r.height) * SIZE, pressure];
  };

  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.pointerType === 'pen') penAtRef.current = Date.now();
    const sincePen = Date.now() - penAtRef.current;
    if (!acceptPointer(e.pointerType, sincePen, PEN_GRACE_MS)) return; // a palm resting on a stylus-tablet
    if (activeRef.current !== null) return; // a second finger does not start a new stroke
    activeRef.current = e.pointerId;
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = toPx(e);
    setStrokes((prev) => [...prev, [p]]);
    setResult(null);
  };

  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.pointerId !== activeRef.current) return;
    if (e.pointerType === 'pen') penAtRef.current = Date.now();
    const p = toPx(e);
    setStrokes((prev) => {
      const last = prev[prev.length - 1];
      if (!last) return prev;
      return [...prev.slice(0, -1), [...last, p]];
    });
  };

  const onUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.pointerId !== activeRef.current) return;
    activeRef.current = null;
  };

  const clear = () => {
    setStrokes([]);
    setResult(null);
  };

  const undo = () => {
    setStrokes((prev) => prev.slice(0, -1));
    setResult(null);
  };

  const check = async () => {
    if (!strokes.length) return;
    try {
      await document.fonts.load(`900 ${Math.round(SIZE * 0.78)}px 'Noto Sans KR'`);
    } catch {
      /* fall back to the system font */
    }
    const r = scoreTrace(char, strokes);
    setResult(r);
    onResult?.(r);
  };

  const message = hasOrder && checks.length ? orderMessage(checks, ref.length) : '';
  const lastOk = checks.at(-1)?.status === 'ok';

  return (
    <div className="trace">
      <div className="trace-board">
        {showGuide && <div className="trace-guide" aria-hidden="true">{char}</div>}
        {hasOrder && showOrder && (
          <svg className="trace-order" viewBox="0 0 100 100" aria-hidden="true">
            {ref.map((s, i) => {
              const cls = doneIdx.has(i) ? 'done' : i === nextIdx ? 'next' : 'todo';
              const [sx, sy] = s[0];
              return (
                <g key={i} className={cls}>
                  <polyline points={s.map(([x, y]) => `${x},${y}`).join(' ')} />
                  <circle cx={sx} cy={sy} r={4.5} />
                  <text x={sx} y={sy} dy="1.6" textAnchor="middle">{i + 1}</text>
                </g>
              );
            })}
          </svg>
        )}
        <canvas
          ref={canvasRef}
          width={SIZE}
          height={SIZE}
          className="trace-canvas"
          style={{ touchAction: 'none' }}
          aria-label={`Trace the letter ${char} with your finger, stylus or mouse`}
          role="img"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        />
      </div>

      <div className="trace-actions">
        <button type="button" className="btn ghost sm" onClick={() => setShowGuide((g) => !g)}>
          {showGuide ? 'Hide guide' : 'Show guide'}
        </button>
        {hasOrder && (
          <button type="button" className="btn ghost sm" onClick={() => setShowOrder((o) => !o)}>
            {showOrder ? 'Hide order' : 'Show order'}
          </button>
        )}
        <button type="button" className="btn ghost sm" onClick={undo}>Undo</button>
        <button type="button" className="btn ghost sm" onClick={clear}>Clear</button>
        <button type="button" className="btn ph sm" onClick={check}>Check my trace</button>
      </div>

      {hasOrder && (
        <p className="trace-order-count" aria-live="polite">
          {complete ? 'Letter complete in the right order.' : `${done} of ${ref.length} strokes in order`}
        </p>
      )}
      {message && <p className={`trace-result ${complete || lastOk ? 'good' : 'bad'}`} role="status">{message}</p>}

      {result && (
        <p className={`trace-result ${result.pass ? 'good' : 'bad'}`} role="status">
          {result.pass
            ? `Nice trace. You covered ${Math.round(result.traced * 100)}% of the letter.`
            : `Keep practising. You covered ${Math.round(result.traced * 100)}% of the letter and ${Math.round(result.stray * 100)}% of your strokes went outside it.`}
        </p>
      )}
    </div>
  );
}
