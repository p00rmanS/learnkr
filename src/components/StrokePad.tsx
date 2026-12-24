import { useRef, useState } from 'react';

const SIZE = 256;
const INK_WIDTH = 14;
const CHECK_WIDTH = 26;

type Pt = [number, number];
interface Result { traced: number; stray: number; pass: boolean }

function glyphMask(char: string): Uint8ClampedArray {
  const c = document.createElement('canvas');
  c.width = SIZE;
  c.height = SIZE;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#000';
  ctx.font = `900 ${Math.round(SIZE * 0.78)}px 'Noto Sans KR', system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(char, SIZE / 2, SIZE / 2 + SIZE * 0.02);
  const data = ctx.getImageData(0, 0, SIZE, SIZE).data;
  const mask = new Uint8ClampedArray(SIZE * SIZE);
  for (let i = 0; i < mask.length; i++) mask[i] = data[i * 4 + 3] > 40 ? 1 : 0;
  return mask;
}

function inkMask(strokes: Pt[][]): Uint8ClampedArray {
  const c = document.createElement('canvas');
  c.width = SIZE;
  c.height = SIZE;
  const ctx = c.getContext('2d')!;
  ctx.strokeStyle = '#000';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = CHECK_WIDTH;
  for (const s of strokes) {
    if (s.length === 1) {
      ctx.beginPath();
      ctx.arc(s[0][0], s[0][1], CHECK_WIDTH / 2, 0, Math.PI * 2);
      ctx.fill();
      continue;
    }
    ctx.beginPath();
    s.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
  }
  const data = ctx.getImageData(0, 0, SIZE, SIZE).data;
  const mask = new Uint8ClampedArray(SIZE * SIZE);
  for (let i = 0; i < mask.length; i++) mask[i] = data[i * 4 + 3] > 40 ? 1 : 0;
  return mask;
}

function dilate(mask: Uint8ClampedArray, r: number): Uint8ClampedArray {
  const out = new Uint8ClampedArray(mask.length);
  for (let y = 0; y < SIZE; y++) {
    for (let x = 0; x < SIZE; x++) {
      if (!mask[y * SIZE + x]) continue;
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

function scoreTrace(char: string, strokes: Pt[][]): Result {
  const guide = glyphMask(char);
  const ink = inkMask(strokes);
  const guideTol = dilate(guide, 9);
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
      if (!guideTol[i]) stray++;
    }
  }
  const traced = guideCount ? covered / guideCount : 0;
  const strayShare = inkCount ? stray / inkCount : 0;
  return { traced, stray: strayShare, pass: traced >= 0.6 && strayShare <= 0.35 };
}

interface Props {
  char: string;
  onResult?: (r: Result) => void;
}

export function StrokePad({ char, onResult }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const strokesRef = useRef<Pt[][]>([]);
  const drawingRef = useRef(false);
  const [showGuide, setShowGuide] = useState(true);
  const [result, setResult] = useState<Result | null>(null);
  const [, bump] = useState(0);

  const redraw = () => {
    const c = canvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d')!;
    ctx.clearRect(0, 0, SIZE, SIZE);
    ctx.strokeStyle = '#18181b';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = INK_WIDTH;
    for (const s of strokesRef.current) {
      ctx.beginPath();
      if (s.length === 1) {
        ctx.arc(s[0][0], s[0][1], INK_WIDTH / 2, 0, Math.PI * 2);
        ctx.fillStyle = '#18181b';
        ctx.fill();
        continue;
      }
      s.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.stroke();
    }
  };

  const toPt = (e: React.PointerEvent<HTMLCanvasElement>): Pt => {
    const r = e.currentTarget.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * SIZE, ((e.clientY - r.top) / r.height) * SIZE];
  };

  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    strokesRef.current.push([toPt(e)]);
    setResult(null);
    redraw();
  };

  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current) return;
    const s = strokesRef.current[strokesRef.current.length - 1];
    s.push(toPt(e));
    const c = canvasRef.current!;
    const ctx = c.getContext('2d')!;
    const [a, b] = s.slice(-2);
    ctx.strokeStyle = '#18181b';
    ctx.lineCap = 'round';
    ctx.lineWidth = INK_WIDTH;
    ctx.beginPath();
    ctx.moveTo(a[0], a[1]);
    ctx.lineTo(b[0], b[1]);
    ctx.stroke();
  };

  const onUp = () => {
    drawingRef.current = false;
    bump((n) => n + 1);
  };

  const clear = () => {
    strokesRef.current = [];
    setResult(null);
    redraw();
  };

  const check = async () => {
    if (!strokesRef.current.length) return;
    try {
      await document.fonts.load(`900 ${Math.round(SIZE * 0.78)}px 'Noto Sans KR'`);
    } catch {
      /* fall back to the system font */
    }
    const r = scoreTrace(char, strokesRef.current);
    setResult(r);
    onResult?.(r);
  };

  const undo = () => {
    strokesRef.current.pop();
    setResult(null);
    redraw();
  };

  return (
    <div className="trace">
      <div className="trace-board">
        {showGuide && <div className="trace-guide" aria-hidden="true">{char}</div>}
        <canvas
          ref={canvasRef}
          width={SIZE}
          height={SIZE}
          className="trace-canvas"
          aria-label={`Trace the letter ${char} with your finger, stylus or mouse`}
          role="img"
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerLeave={onUp}
          onPointerCancel={onUp}
        />
      </div>

      <div className="trace-actions">
        <button type="button" className="btn ghost sm" onClick={() => setShowGuide((g) => !g)}>
          {showGuide ? 'Hide guide' : 'Show guide'}
        </button>
        <button type="button" className="btn ghost sm" onClick={undo}>Undo</button>
        <button type="button" className="btn ghost sm" onClick={clear}>Clear</button>
        <button type="button" className="btn ph sm" onClick={check}>Check my trace</button>
      </div>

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
