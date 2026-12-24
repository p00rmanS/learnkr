import { Link } from 'react-router-dom';
import { LESSONS } from '../content/lessons';
import { DAILY_ROUTINE, PLAN_NOTE, PLAN_WEEKS } from '../content/plan';
import { useAppStore } from '../store';

export function Plan() {
  const completed = useAppStore((s) => s.progress.completedLessons);
  const doneSet = new Set(completed);
  const known = new Set(LESSONS.map((l) => l.id));

  const weeks = PLAN_WEEKS.map((w) => {
    const ids = w.lessons.filter((id) => known.has(id));
    const done = ids.filter((id) => doneSet.has(id)).length;
    const next = ids.find((id) => !doneSet.has(id));
    return { ...w, ids, done, next };
  });
  const currentWeek = weeks.find((w) => w.done < w.ids.length)?.week ?? null;
  const totalDone = weeks.reduce((n, w) => n + w.done, 0);
  const totalLessons = weeks.reduce((n, w) => n + w.ids.length, 0);

  return (
    <div className="page plan">
      <p className="eyebrow">Three-month path</p>
      <h1 className="h-page" style={{ marginTop: 14 }}>From zero to hero, in twenty weeks.</h1>
      <p className="lede">{PLAN_NOTE}</p>
      <p className="lede">Weeks 1 to 12 take you to everyday conversation. Weeks 13 to 20 finish the advanced grammar on the road.</p>

      <div className="plan-summary">
        <div>
          <span className="plan-num">{totalDone}</span>
          <small>of {totalLessons} lessons done</small>
        </div>
        <div>
          <span className="plan-num">{currentWeek ?? '—'}</span>
          <small>{currentWeek ? 'current week' : 'all weeks done'}</small>
        </div>
      </div>

      <section className="plan-daily" aria-label="Daily routine">
        <h2>Every day, about 30 minutes</h2>
        <ol>
          {DAILY_ROUTINE.map((d) => (
            <li key={d.label}>
              <b>{d.min} min · {d.label}</b>
              <small>{d.detail}</small>
            </li>
          ))}
        </ol>
      </section>

      <ol className="plan-weeks">
        {weeks.map((w) => {
          const pct = w.ids.length ? Math.round((w.done / w.ids.length) * 100) : 0;
          const isCurrent = w.week === currentWeek;
          return (
            <li key={w.week} className={`plan-week ${isCurrent ? 'current' : ''} ${w.done === w.ids.length ? 'done' : ''}`}>
              <header>
                <span className="plan-wk">Week {w.week}</span>
                {isCurrent && <span className="plan-tag">This week</span>}
                {w.done === w.ids.length && <span className="plan-tag done">Done</span>}
              </header>
              <h3>{w.title}</h3>
              <p className="plan-goal">{w.goal}</p>

              <div className="plan-bar" aria-label={`${pct}% of week ${w.week}`}><i style={{ width: `${pct}%` }} /></div>
              <p className="plan-count">{w.done} / {w.ids.length} lessons</p>

              <div className="plan-actions">
                {w.next && <Link to={`/learn/${w.next}`} className="btn ph sm">Continue · {w.next}</Link>}
                {w.stories.map((s) => (
                  <Link key={s} to={`/stories/${s}`} className="btn ghost sm">Story: {s.replace(/-/g, ' ')}</Link>
                ))}
              </div>

              <p className="plan-check"><b>Checkpoint:</b> {w.checkpoint}</p>
              <p className="plan-tip"><b>Tip:</b> {w.tip}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
