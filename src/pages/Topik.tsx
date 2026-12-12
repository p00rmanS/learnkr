import { useState } from 'react';
import { TOPIK_QUIZ } from '../content/topik';

const SKILL_LABEL = { vocabulary: 'Vocabulary', grammar: 'Grammar', reading: 'Reading' } as const;

export function Topik() {
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const q = TOPIK_QUIZ[index];

  const choose = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.answer) setScore((s) => s + 1);
  };

  const next = () => {
    if (index + 1 >= TOPIK_QUIZ.length) {
      setFinished(true);
      return;
    }
    setIndex(index + 1);
    setPicked(null);
  };

  const restart = () => {
    setIndex(0);
    setPicked(null);
    setScore(0);
    setFinished(false);
  };

  if (finished) {
    const pct = Math.round((score / TOPIK_QUIZ.length) * 100);
    return (
      <div className="page topik">
        <p className="eyebrow">Practice test</p>
        <h1 className="h-page" style={{ marginTop: 14 }}>You scored {score} of {TOPIK_QUIZ.length}.</h1>
        <p className="lede">
          {pct >= 80 ? 'Strong result. Move on to the next lessons and come back in a week.'
            : pct >= 50 ? 'Solid start. Review the grammar questions you missed, then retry.'
            : 'Keep going. Repeat the lessons for the skills you missed, then try again.'}
        </p>
        <button type="button" className="btn ph" style={{ marginTop: 22 }} onClick={restart}>Try again</button>
      </div>
    );
  }

  return (
    <div className="page topik">
      <p className="eyebrow">Practice test · {index + 1} of {TOPIK_QUIZ.length}</p>
      <div className="topik-progress" aria-hidden="true"><i style={{ width: `${(index / TOPIK_QUIZ.length) * 100}%` }} /></div>
      <span className="topik-skill">{SKILL_LABEL[q.skill]}</span>
      <h1 className="topik-prompt">{q.prompt}</h1>

      <div className="topik-options" role="group" aria-label="Answer options">
        {q.options.map((o, i) => {
          const isRight = picked !== null && i === q.answer;
          const isWrong = picked === i && i !== q.answer;
          return (
            <button
              key={o}
              type="button"
              className={`topik-opt ${isRight ? 'right' : ''} ${isWrong ? 'wrong' : ''}`}
              onClick={() => choose(i)}
              disabled={picked !== null}
            >
              <span className="topik-num">{i + 1}</span> {o}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className={`topik-why ${picked === q.answer ? 'good' : 'bad'}`} role="status">
          <b>{picked === q.answer ? 'Correct.' : 'Not quite.'}</b> {q.why}
          <div>
            <button type="button" className="btn ph sm" style={{ marginTop: 12 }} onClick={next}>
              {index + 1 >= TOPIK_QUIZ.length ? 'See my score' : 'Next question'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
