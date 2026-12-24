import { lazy, Suspense, useEffect, useState } from 'react';
import { HashRouter, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { db } from './lib/db';
import { getCardsDue } from './lib/srs';
import { useAppStore } from './store';
import { Home } from './pages/Home';
import { Path } from './pages/Path';
import { ErrorBoundary } from './components/ErrorBoundary';
import { StreakChip } from './components/Growth';
import { useOnline } from './lib/pwa';
import { applyShields, normalize } from './lib/growth';

const LessonPlayer = lazy(() => import('./pages/LessonPlayer').then((m) => ({ default: m.LessonPlayer })));
const Letters = lazy(() => import('./pages/Letters').then((m) => ({ default: m.Letters })));
const Build = lazy(() => import('./pages/Build').then((m) => ({ default: m.Build })));
const Review = lazy(() => import('./pages/Review').then((m) => ({ default: m.Review })));
const StoryList = lazy(() => import('./pages/Stories').then((m) => ({ default: m.StoryList })));
const StoryReader = lazy(() => import('./pages/Stories').then((m) => ({ default: m.StoryReader })));
const Kids = lazy(() => import('./pages/Kids').then((m) => ({ default: m.Kids })));
const Phrasebook = lazy(() => import('./pages/Phrasebook').then((m) => ({ default: m.Phrasebook })));
const Settings = lazy(() => import('./pages/Settings').then((m) => ({ default: m.Settings })));
const Placement = lazy(() => import('./pages/Placement').then((m) => ({ default: m.Placement })));
const ProgressPage = lazy(() => import('./pages/Progress').then((m) => ({ default: m.Progress })));
const Plan = lazy(() => import('./pages/Plan').then((m) => ({ default: m.Plan })));
const Topik = lazy(() => import('./pages/Topik').then((m) => ({ default: m.Topik })));
const Trace = lazy(() => import('./pages/Trace').then((m) => ({ default: m.Trace })));

const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/learn', label: 'Road' },
  { to: '/plan', label: 'Zero to hero' },
  { to: '/topik', label: 'Practice test' },
  { to: '/trace', label: 'Write' },
  { to: '/stories', label: 'Stories' },
  { to: '/kids', label: 'Kids' },
  { to: '/hangul', label: 'Letters' },
  { to: '/phrases', label: 'Phrases' },
  { to: '/review', label: 'Review' },
];

const TITLES: [string, string][] = [
  ['/learn/', 'Lesson'],
  ['/learn', 'The road'],
  ['/stories', 'Stories'],
  ['/kids', 'Kids'],
  ['/hangul', 'Letters'],
  ['/syllables', 'Build a syllable'],
  ['/phrases', 'Phrasebook'],
  ['/review', 'Review'],
  ['/settings', 'Settings'],
  ['/progress', 'Progress'],
  ['/placement', 'Placement quiz'],
  ['/plan', 'Zero to hero'],
  ['/topik', 'Practice test'],
  ['/trace', 'Write letters'],
];

function Shell() {
  const setProgress = useAppStore((s) => s.setProgress);
  const completed = useAppStore((s) => s.progress.completedLessons.length);
  const [ready, setReady] = useState(false);
  const [due, setDue] = useState(0);
  const { pathname } = useLocation();
  const online = useOnline();

  useEffect(() => {
    (async () => {
      try {
        const saved = await db.progress.toCollection().first();
        if (saved) {
          // bring older saves up to date, then let rest-day shields cover any missed days
          const fixed = applyShields(normalize(saved));
          setProgress(fixed);
          if (JSON.stringify(fixed) !== JSON.stringify(saved)) await db.progress.put(fixed);
        } else {
          // a fixed id keeps this idempotent even if startup runs twice (React StrictMode in dev)
          const base = { ...useAppStore.getState().progress, id: 1 };
          await db.progress.put(base);
          setProgress(base);
        }
      } catch (e) {
        console.error('Failed to load progress', e);
      } finally {
        setReady(true);
      }
    })();
  }, [setProgress]);

  useEffect(() => {
    db.reviewCards.toArray().then((c) => setDue(getCardsDue(c).length)).catch(() => setDue(0));
  }, [completed, pathname]);

  useEffect(() => {
    window.scrollTo(0, 0);
    const hit = TITLES.find(([p]) => pathname.startsWith(p));
    document.title = `${hit ? hit[1] + ' · ' : ''}한글길 Hangeul-gil`;
  }, [pathname]);

  if (!ready) return <div className="splash"><span className="kr">한글길</span></div>;
  const inLesson = pathname.startsWith('/learn/');

  return (
    <>
      {/* ink-bleed filter used by the teacher's stamps */}
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
        <filter id="rough" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3.2" />
        </filter>
      </svg>
      {!online && <div className="offline-pill" role="status">Offline. Everything still works and your progress is saved.</div>}
      {!inLesson && <StreakChip />}
      {!inLesson && (
        <header className="topbar">
          <NavLink to="/" className="logo"><i />한글길</NavLink>
          <nav aria-label="Main">
            {NAV.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => (isActive ? 'on' : '')}>
                {n.label}
                {n.to === '/review' && due > 0 && <span className="badge">{due > 99 ? '99+' : due}</span>}
              </NavLink>
            ))}
          </nav>
          <NavLink to="/settings" className={({ isActive }) => `gear ${isActive ? 'on' : ''}`} aria-label="Settings" title="Settings">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z" /></svg>
          </NavLink>
        </header>
      )}
      {inLesson ? (
        <ErrorBoundary key={pathname}><Suspense fallback={null}><Routes><Route path="/learn/:id" element={<LessonPlayer />} /></Routes></Suspense></ErrorBoundary>
      ) : (
        <main>
          <ErrorBoundary key={pathname}>
          <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/learn" element={<Path />} />
            <Route path="/stories" element={<StoryList />} />
            <Route path="/stories/:id" element={<StoryReader />} />
            <Route path="/kids" element={<Kids />} />
            <Route path="/hangul" element={<Letters />} />
            <Route path="/syllables" element={<Build />} />
            <Route path="/review" element={<Review />} />
            <Route path="/phrases" element={<Phrasebook />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/progress" element={<ProgressPage />} />
            <Route path="/placement" element={<Placement />} />
            <Route path="/plan" element={<Plan />} />
            <Route path="/topik" element={<Topik />} />
            <Route path="/trace" element={<Trace />} />
            <Route path="*" element={<Home />} />
          </Routes>
          </Suspense>
          </ErrorBoundary>
        </main>
      )}
    </>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Shell />
    </HashRouter>
  );
}
