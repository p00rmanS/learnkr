/** Tests for the stroke-order checker. Run with: npm run test:strokes */
import { STROKES, acceptPointer, checkStrokeOrder, hasStrokeOrder, strokesDone, type Pt, type Stroke } from '../src/lib/strokes.ts';

let passed = 0;
let failed = 0;
const check = (name: string, ok: boolean, detail = '') => {
  if (ok) passed++;
  else {
    failed++;
    console.error(`FAIL ${name}${detail ? ` (${detail})` : ''}`);
  }
};

const shift = (s: Stroke, dx: number, dy: number): Stroke => s.map(([x, y]) => [x + dx, y + dy] as Pt);
const reverse = (s: Stroke): Stroke => [...s].reverse();
const jitter = (s: Stroke, amt: number): Stroke =>
  s.map(([x, y], i) => [x + (i % 2 ? amt : -amt), y + (i % 3 ? -amt : amt)] as Pt);

// 1. data integrity
for (const [ch, strokes] of Object.entries(STROKES)) {
  check(`${ch} has strokes`, strokes.length >= 1);
  for (const s of strokes) {
    check(`${ch} stroke has 2+ points`, s.length >= 2);
    check(`${ch} points in 0-100`, s.every(([x, y]) => x >= 0 && x <= 100 && y >= 0 && y <= 100));
  }
}
check('16 basic letters have stroke order', Object.keys(STROKES).length === 16, `got ${Object.keys(STROKES).length}`);
check('hasStrokeOrder true for ㅏ', hasStrokeOrder('ㅏ'));
check('hasStrokeOrder false for 가', !hasStrokeOrder('가'));

// 2. a perfect trace, in order, passes every stroke
for (const [ch, ref] of Object.entries(STROKES)) {
  const res = checkStrokeOrder(ref, ref.map((s) => [...s]));
  check(`${ch} perfect trace all ok`, strokesDone(res) === ref.length, `${strokesDone(res)}/${ref.length}`);
}

// 3. a trace with a small hand wobble still passes
{
  const ref = STROKES['ㄱ'];
  const res = checkStrokeOrder(ref, ref.map((s) => jitter(s, 2)));
  check('small wobble still ok', strokesDone(res) === ref.length, JSON.stringify(res));
}

// 4. reversed direction is flagged, not counted
{
  const ref = STROKES['ㅣ'];
  const res = checkStrokeOrder(ref, [reverse(ref[0])]);
  check('reversed stroke flagged', res[0].status === 'reversed', res[0].status);
  check('reversed stroke not counted', strokesDone(res) === 0);
}

// 5. wrong order: stroke 2 drawn before stroke 1
{
  const ref = STROKES['ㅏ'];
  const res = checkStrokeOrder(ref, [ref[1], ref[0]]);
  check('second stroke first is wrong-order', res[0].status === 'wrong-order', res[0].status);
  check('wrong-order points to the stroke that was expected', res[0].expected === 0, String(res[0].expected));
  check('then the correct first stroke is accepted', res[1].status === 'ok', res[1].status);
}

// 6. a scribble far from the letter is off-path
{
  const ref = STROKES['ㅣ'];
  const res = checkStrokeOrder(ref, [[[90, 5], [92, 95]] as Stroke]);
  check('far scribble is off-path', res[0].status === 'off-path', res[0].status);
}

// 7. a stroke that is too short is ignored
{
  const ref = STROKES['ㅡ'];
  const res = checkStrokeOrder(ref, [[[50, 50], [51, 50]] as Stroke, [[50, 50]] as Stroke]);
  check('tiny strokes are too-short', res.every((r) => r.status === 'too-short'), JSON.stringify(res));
}

// 8. a large offset (off the letter) is not accepted
{
  const ref = STROKES['ㅣ'];
  const res = checkStrokeOrder(ref, [shift(ref[0], 40, 0)]);
  check('stroke moved far away is not accepted', strokesDone(res) === 0, res[0].status);
}

// 9. no strokes, no results, nothing done
{
  const res = checkStrokeOrder(STROKES['ㅇ'], []);
  check('empty drawing gives no checks', res.length === 0);
  check('empty drawing has 0 done', strokesDone(res) === 0);
}

// 10. the circle for ㅇ starts at the top and goes all the way around
{
  const ref = STROKES['ㅇ'];
  const res = checkStrokeOrder(ref, [[...ref[0]]]);
  check('a full circle is ok', res[0].status === 'ok', res[0].status);
}

// 11. a partial trace counts only the strokes finished
{
  const ref = STROKES['ㄴ'];
  const res = checkStrokeOrder(ref, [ref[0]]);
  check('one of two strokes done', strokesDone(res) === 1 && res[0].expected === 0);
}

// 12. the order checker never claims more strokes than the letter has
for (const [ch, ref] of Object.entries(STROKES)) {
  const doubled = [...ref, ...ref].map((s) => [...s]);
  const res = checkStrokeOrder(ref, doubled);
  check(`${ch} cannot exceed its stroke count`, strokesDone(res) <= ref.length, `${strokesDone(res)} > ${ref.length}`);
}

// 13. a stroke that stops a little short of the reference end is still accepted
{
  const ref = STROKES['ㅏ'];
  const stub = ref[1];
  const shortStub: Stroke = [stub[0], [stub[0][0] + (stub[1][0] - stub[0][0]) * 0.75, stub[1][1]]];
  const res = checkStrokeOrder(ref, [ref[0], shortStub]);
  check('stub 25% short still ok', strokesDone(res) === 2, JSON.stringify(res));
}

// 14. a trace a few units off the reference (glyph and guide do not line up exactly) is accepted
{
  const ref = STROKES['ㅣ'];
  const res = checkStrokeOrder(ref, [shift(ref[0], 5, 0)]);
  check('5-unit alignment error still ok', strokesDone(res) === 1, res[0].status);
}

// 15. a trace clearly far off the reference is not accepted
{
  const ref = STROKES['ㅣ'];
  const res = checkStrokeOrder(ref, [shift(ref[0], 25, 0)]);
  check('25-unit alignment error not accepted', strokesDone(res) === 0, res[0].status);
}

// 16. palm rejection: a touch right after the stylus is ignored, a later touch is not
check('touch right after pen is rejected', !acceptPointer('touch', 200, 1500));
check('touch long after pen is accepted', acceptPointer('touch', 5000, 1500));
check('pen is always accepted', acceptPointer('pen', 0, 1500));
check('mouse is always accepted', acceptPointer('mouse', 0, 1500));
check('touch before any pen is accepted', acceptPointer('touch', Infinity, 1500));

console.log(`${passed} passed, ${failed} failed`);
if (failed) process.exit(1);
