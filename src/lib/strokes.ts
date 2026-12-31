/**
 * Stroke order for the basic Hangul letters. Coordinates run 0 to 100 on each axis (x right, y down).
 * Each stroke is drawn in the order a Korean textbook teaches it. The paths are simplified guides,
 * not exact font outlines: they show the order and direction, and the tracing score handles the rest.
 */

export type Pt = [number, number];
export type Stroke = Pt[];

const line = (a: Pt, b: Pt): Stroke => [a, b];

const circle = (cx: number, cy: number, r: number, n = 28): Stroke =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = (i / n) * Math.PI * 2 - Math.PI / 2;
    return [cx + r * Math.cos(t), cy + r * Math.sin(t)] as Pt;
  });

export const STROKES: Record<string, Stroke[]> = {
  // vowels: sky (dot), earth (line), person (stroke)
  ㅏ: [line([50, 8], [50, 92]), line([50, 50], [92, 50])],
  ㅓ: [line([50, 8], [50, 92]), line([50, 50], [8, 50])],
  ㅗ: [line([50, 8], [50, 50]), line([8, 50], [92, 50])],
  ㅜ: [line([8, 50], [92, 50]), line([50, 50], [50, 92])],
  ㅡ: [line([8, 50], [92, 50])],
  ㅣ: [line([50, 8], [50, 92])],

  // consonants
  ㄱ: [line([10, 12], [88, 12]), line([88, 12], [88, 90])],
  ㄴ: [line([20, 8], [20, 90]), line([20, 90], [90, 90])],
  ㄷ: [line([10, 12], [90, 12]), line([12, 12], [12, 88]), line([12, 88], [90, 88])],
  ㄹ: [line([12, 12], [88, 12]), line([88, 12], [12, 88]), line([12, 88], [88, 88])],
  ㅁ: [line([12, 12], [88, 12]), line([12, 12], [12, 88]), line([12, 88], [88, 88]), line([88, 12], [88, 88])],
  ㅂ: [line([14, 12], [14, 88]), line([86, 12], [86, 88]), line([14, 12], [86, 12]), line([14, 88], [86, 88])],
  ㅅ: [line([50, 10], [12, 90]), line([50, 10], [88, 90])],
  ㅇ: [circle(50, 50, 40)],
  ㅈ: [line([12, 14], [88, 14]), line([50, 14], [14, 90]), line([50, 14], [86, 90])],
  ㅎ: [line([22, 12], [78, 12]), circle(50, 60, 28)],
};

export const hasStrokeOrder = (ch: string): boolean => ch in STROKES;

const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);

/** Points spaced about `step` apart along a path, so a line is compared as a line, not as two endpoints. */
function densify(path: Pt[], step = 2): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i < path.length - 1; i++) {
    const [a, b] = [path[i], path[i + 1]];
    const n = Math.max(1, Math.ceil(dist(a, b) / step));
    for (let k = 0; k < n; k++) {
      const t = k / n;
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  }
  if (path.length) out.push(path[path.length - 1]);
  return out;
}

/** The average distance from each point on the reference to the nearest point the learner drew. */
function coverageError(ref: Pt[], user: Pt[]): number {
  if (!user.length) return Infinity;
  const refPts = densify(ref);
  const userPts = densify(user);
  let total = 0;
  for (const s of refPts) {
    let best = Infinity;
    for (const u of userPts) best = Math.min(best, dist(s, u));
    total += best;
  }
  return total / refPts.length;
}

export type StrokeStatus = 'ok' | 'wrong-order' | 'reversed' | 'off-path' | 'too-short';

export interface StrokeCheck {
  index: number; // index of the user's stroke
  status: StrokeStatus;
  matched?: number; // reference stroke it matched
  expected?: number; // reference stroke that should have come next
}

const START_TOL = 22;
const END_TOL = 30;
const FIT_TOL = 14;
const MIN_LENGTH = 6;

function pathLength(s: Stroke): number {
  let len = 0;
  for (let i = 1; i < s.length; i++) len += dist(s[i - 1], s[i]);
  return len;
}

/** Does this user stroke follow this reference stroke, in the same direction? */
function fits(ref: Stroke, user: Stroke): 'ok' | 'reversed' | 'no' {
  if (user.length < 2 || pathLength(user) < MIN_LENGTH) return 'no';
  const fwd = dist(user[0], ref[0]) <= START_TOL && dist(user[user.length - 1], ref[ref.length - 1]) <= END_TOL;
  const rev = dist(user[0], ref[ref.length - 1]) <= START_TOL && dist(user[user.length - 1], ref[0]) <= END_TOL;
  const fit = coverageError(ref, user);
  if (fwd && fit <= FIT_TOL) return 'ok';
  if (rev && fit <= FIT_TOL) return 'reversed';
  return 'no';
}

/**
 * Check each stroke the learner drew, in the order drawn, against the reference strokes.
 * The next expected stroke is `expected`; a stroke that matches a later one is a wrong order.
 */
export function checkStrokeOrder(ref: Stroke[], user: Stroke[]): StrokeCheck[] {
  const results: StrokeCheck[] = [];
  let next = 0;
  user.forEach((u, index) => {
    if (u.length < 2 || pathLength(u) < MIN_LENGTH) {
      results.push({ index, status: 'too-short' });
      return;
    }
    if (next < ref.length) {
      const f = fits(ref[next], u);
      if (f === 'ok') {
        results.push({ index, status: 'ok', matched: next, expected: next });
        next++;
        return;
      }
      if (f === 'reversed') {
        results.push({ index, status: 'reversed', matched: next, expected: next });
        return;
      }
    }
    const later = ref.findIndex((r, j) => j > next && fits(r, u) !== 'no');
    if (later !== -1) {
      results.push({ index, status: 'wrong-order', matched: later, expected: next });
      return;
    }
    results.push({ index, status: 'off-path', expected: next < ref.length ? next : undefined });
  });
  return results;
}

/** How many of the reference strokes are done, given the checks. */
export function strokesDone(checks: StrokeCheck[]): number {
  return checks.filter((c) => c.status === 'ok').length;
}

/**
 * Palm rejection: while a stylus is in use, touches from a resting hand are ignored.
 * `msSincePen` is the time since the stylus was last seen.
 */
export function acceptPointer(pointerType: string, msSincePen: number, graceMs: number): boolean {
  return !(pointerType === 'touch' && msSincePen < graceMs);
}
