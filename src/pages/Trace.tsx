import { useMemo, useState } from 'react';
import { GROUP_LABEL, LETTERS, type LetterGroup } from '../content/letters';
import { StrokePad } from '../components/StrokePad';
import { speakKorean } from '../lib/speech';

const GROUP_ORDER: LetterGroup[] = ['vowel', 'yvowel', 'consonant', 'aspirated', 'tense'];

export function Trace() {
  const [current, setCurrent] = useState(LETTERS[0].char);
  const [done, setDone] = useState<Set<string>>(new Set());
  const letter = LETTERS.find((l) => l.char === current) ?? LETTERS[0];

  const groups = useMemo(
    () => GROUP_ORDER.map((g) => ({ g, items: LETTERS.filter((l) => l.group === g) })),
    [],
  );

  const index = LETTERS.findIndex((l) => l.char === current);
  const next = () => setCurrent(LETTERS[(index + 1) % LETTERS.length].char);

  return (
    <div className="page trace-page">
      <p className="eyebrow">Write it</p>
      <h1 className="h-page" style={{ marginTop: 14 }}>Trace every letter.</h1>
      <p className="lede">
        Draw over the faint letter with your finger, a stylus, or a mouse on a computer. Tracing builds the shape in your hand before your eyes can read it.
      </p>

      <div className="trace-layout">
        <div className="trace-main">
          <div className="trace-head">
            <span className="trace-char">{letter.char}</span>
            <div>
              <b>{letter.rom}</b>
              <small>{letter.sound}</small>
            </div>
            <button type="button" className="btn ghost sm" onClick={() => speakKorean(letter.char)}>Hear it</button>
          </div>

          <StrokePad
            key={letter.char}
            char={letter.char}
            onResult={(r) => {
              if (r.pass) setDone((d) => new Set(d).add(letter.char));
            }}
          />

          <div className="trace-next">
            <button type="button" className="btn ph sm" onClick={next}>Next letter</button>
            <span className="trace-count">{done.size} of {LETTERS.length} traced well</span>
          </div>

          <p className="trace-note">{letter.note}</p>
        </div>

        <aside className="trace-picker" aria-label="Choose a letter">
          {groups.map(({ g, items }) => (
            <div key={g} className="trace-group">
              <h2>{GROUP_LABEL[g].en} <span>{GROUP_LABEL[g].ko}</span></h2>
              <div className="trace-chips">
                {items.map((l) => (
                  <button
                    key={l.char}
                    type="button"
                    className={`trace-chip ${l.char === current ? 'on' : ''} ${done.has(l.char) ? 'done' : ''}`}
                    onClick={() => setCurrent(l.char)}
                    aria-label={`${l.char}, ${l.rom}`}
                  >
                    {l.char}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </aside>
      </div>
    </div>
  );
}
