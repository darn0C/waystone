'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { campaignActs } from './campaign';
import { guideLinkPrefix, noteStorageKey } from './creator-notes';
import ZoneNote, { GuideActions, useCreatorGuide } from './zone-note';
import { checklistTasks, nextVisibleTask, parseSavedProgress } from './checklist';

const emptyProgress = new Set();

function readProgress(stops, storageKey, viewingGuide) {
  try {
    const storage = viewingGuide ? window.sessionStorage : window.localStorage;
    return parseSavedProgress(storage.getItem(storageKey), checklistTasks(stops));
  } catch {
    // The browser may block access to storage.
  }
  return null;
}

function clearZoneJump() {
  const { pathname, search, hash } = window.location;
  if (hash && !hash.startsWith(guideLinkPrefix)) window.history.replaceState(window.history.state, '', pathname + search);
}

function returnToStart() {
  clearZoneJump();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function Tasks({ tasks, completed, toggle, disabled }) {
  return (
    <ul className="tasks">
      {tasks.map(({ id, text, reward }) => (
        <li key={id}>
          <label className="task" id={'step-' + id}>
            <input
              type="checkbox"
              checked={completed.has(id)}
              disabled={disabled}
              onChange={() => toggle(id)}
            />
            <span className="task-text">{text}</span>
            {reward && <span className="reward">{reward}</span>}
          </label>
        </li>
      ))}
    </ul>
  );
}

function isUpgradeDetour(stop) {
  return !stop.route && !stop.detour?.length && Boolean(stop.upgrades?.length);
}

function Stop({ stop, current, finished, findsOpen, toggleFinds, taskProps, noteProps }) {
  const { id, name, visit, area, route, detour, upgrades, bonuses, finds } = stop;
  const permanentUpgrade = isUpgradeDetour(stop);

  return (
    <li
      id={id}
      className="stop"
      data-current={current || undefined}
    >
      <section aria-labelledby={id + '-title'}>
        <header className="stop-header">
          <div>
            <h3 id={id + '-title'}>{name}{visit && <span> · {visit}</span>}</h3>
            <p>{area}</p>
          </div>
          <div className="stop-statuses">
            {current && <span className="stop-status">Next up</span>}
            {permanentUpgrade && <span className="stop-status permanent">Permanent upgrade</span>}
            {finished && !current && <span className="stop-status finished">Complete</span>}
            {!route && !permanentUpgrade && <span className="stop-status optional">Optional zone</span>}
          </div>
        </header>

        {route && <Tasks tasks={route} {...taskProps} />}
        {detour && <Tasks tasks={detour} {...taskProps} />}

        {upgrades?.length > 0 && (
          <div className="bonuses upgrades">
            {!permanentUpgrade && <h4>{upgrades.length === 1 ? 'Permanent upgrade' : 'Permanent upgrades'}</h4>}
            <Tasks tasks={upgrades} {...taskProps} />
          </div>
        )}

        {bonuses && (
          <div className="bonuses">
            <h4>Optional rewards</h4>
            <Tasks tasks={bonuses} {...taskProps} />
          </div>
        )}

        {finds && (
          <details
            className="finds"
            open={findsOpen}
            onToggle={(event) => toggleFinds(id, event.currentTarget.open)}
          >
            <summary>Optional finds <span>{finds.length}</span></summary>
            <Tasks tasks={finds} {...taskProps} />
          </details>
        )}
        <ZoneNote stop={stop} {...noteProps} />
      </section>
    </li>
  );
}

function ZoneIndex({ act, stops, activeStop, finishedStops, guideHash, jumpToAnchor }) {
  return (
    <aside className="sidebar">
      <nav aria-labelledby="zone-nav-title">
        <h2 className="eyebrow" id="zone-nav-title">Zone index</h2>
        <ol className="act-index">
          {campaignActs.map(({ number, name, href }) => {
            const current = number === act.number;

            return (
              <li key={number} data-expanded={current || undefined}>
                <Link className="act-index-link" href={current ? '#top' : href + guideHash} onClick={current ? jumpToAnchor : undefined} aria-current={current ? 'page' : undefined}>
                  <span>Act {number} <span className="act-index-name">· {name}</span></span>
                  <span className="act-index-chevron" aria-hidden="true" />
                </Link>
                {current && (
                  <ol className="zone-list" aria-label={'Act ' + number + ' zones'}>
                    {stops.map((stop) => (
                      <li key={stop.id}>
                        <a
                          href={'#' + stop.id}
                          onClick={jumpToAnchor}
                          aria-current={stop.id === activeStop ? 'step' : undefined}
                          className={!stop.route ? 'optional-link' : undefined}
                          data-permanent-upgrade={isUpgradeDetour(stop) || undefined}
                          aria-label={isUpgradeDetour(stop) ? stop.name + ' (permanent upgrade)' : undefined}
                        >
                          <span className="zone-icon" aria-hidden="true">
                            {isUpgradeDetour(stop) ? '◆' : finishedStops.has(stop.id) ? '✓' : stop.route ? '·' : '◇'}
                          </span>
                          <span>{stop.visit ?? stop.name}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </aside>
  );
}

export default function RouteChecklist({ act, stops }) {
  const actLabel = 'Act ' + act.number;
  const nextAct = campaignActs.find(({ number }) => number === act.number + 1);
  const progressKey = 'waystone:poe2:act-' + act.number + ':progress:v1';
  const [savedProgress, setSavedProgress] = useState(null);
  const [openFinds, setOpenFinds] = useState(() => new Set());
  const creatorGuide = useCreatorGuide();
  const { draftNotes, view, ready, saveNote } = creatorGuide;
  const notes = view ? view.notes : draftNotes;
  const guideHash = view?.hash ?? '';
  const viewingGuide = Boolean(view);
  const canTrackProgress = ready && (!view || Boolean(view.notes));
  const storageKey = canTrackProgress ? progressKey + guideHash : null;
  const activeProgress = savedProgress?.key === storageKey ? savedProgress.completed : null;
  const completed = activeProgress ?? emptyProgress;
  const resumeOnReload = useRef(false);

  useEffect(() => {
    if (!storageKey) return;
    const stored = readProgress(stops, storageKey, viewingGuide);
    const navigation = window.performance.getEntriesByType('navigation')[0];
    resumeOnReload.current = stored !== null && navigation?.type === 'reload';
    const scrollRestoration = window.history.scrollRestoration;
    if (resumeOnReload.current) window.history.scrollRestoration = 'manual';
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Read browser-only storage after hydration.
    setSavedProgress((previous) => previous?.key === storageKey ? previous : { key: storageKey, completed: stored ?? emptyProgress });
    return () => { window.history.scrollRestoration = scrollRestoration; };
  }, [stops, storageKey, viewingGuide]);

  const routeTasks = stops.flatMap((stop) => stop.route ?? []);

  const tasks = checklistTasks(stops, openFinds);
  const upcomingTask = nextVisibleTask(tasks, completed);
  const upcomingId = upcomingTask?.id;

  useEffect(() => {
    if (!activeProgress || !resumeOnReload.current) return;
    resumeOnReload.current = false;

    if (activeProgress.size === 0) {
      returnToStart();
      return;
    }

    clearZoneJump();
    const resumeId = upcomingId ?? [...activeProgress].at(-1);
    const step = document.getElementById('step-' + resumeId);
    const target = step?.getClientRects().length ? step : step?.closest('.stop');
    target?.scrollIntoView({ block: 'center', behavior: 'instant' });
  }, [activeProgress, upcomingId]);

  function jumpToAnchor(event) {
    if (!guideHash) return;
    event.preventDefault();
    const id = event.currentTarget.hash.slice(1);
    document.getElementById(id)?.scrollIntoView();
  }

  function toggleFinds(stopId, open) {
    setOpenFinds((previous) => {
      if (previous.has(stopId) === open) return previous;
      const next = new Set(previous);
      if (open) next.add(stopId);
      else next.delete(stopId);
      return next;
    });
  }

  function toggle(id) {
    if (!storageKey) return;
    const next = new Set(activeProgress ?? readProgress(stops, storageKey, viewingGuide) ?? emptyProgress);
    const checking = !next.has(id);
    if (checking) next.add(id);
    else next.delete(id);

    setSavedProgress({ key: storageKey, completed: next });
    try {
      const storage = viewingGuide ? window.sessionStorage : window.localStorage;
      storage.setItem(storageKey, JSON.stringify([...next]));
    } catch {
      // Keep the checklist usable for this visit if the browser refuses the write.
    }

    if (next.size === 0) {
      returnToStart();
      return;
    }

    const upcoming = nextVisibleTask(tasks, next);
    if (!upcoming) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('step-' + upcoming.id)?.scrollIntoView({
      block: 'center',
      behavior: reduceMotion ? 'instant' : 'smooth',
    });
  }

  const routeCount = routeTasks.filter((task) => completed.has(task.id)).length;
  const routeFinished = routeCount === routeTasks.length;
  const finishedStops = new Set(
    stops.filter((stop) => stop.route?.every((task) => completed.has(task.id))).map((stop) => stop.id),
  );
  const activeStop = upcomingTask?.stopId;
  const taskProps = { completed, toggle, disabled: !canTrackProgress };

  return (
    <>
      <header className="site-header">
        <div className="shell header-content">
          <Link href="/" className="brand"><span className="brand-mark" aria-hidden="true" />Waystone</Link>
          <div className="header-actions">
            <div className="progress-group">
              <span role="status">{routeFinished ? actLabel + ' complete' : routeCount + ' / ' + routeTasks.length + ' route steps'}</span>
              <progress aria-label={actLabel + ' main route progress'} value={routeCount} max={routeTasks.length} />
            </div>
            <GuideActions ready={ready} view={view} draftNotes={draftNotes} />
          </div>
        </div>
      </header>

      <main className="shell layout" id="top">
        <ZoneIndex
          act={act}
          stops={stops}
          activeStop={activeStop}
          finishedStops={finishedStops}
          guideHash={guideHash}
          jumpToAnchor={jumpToAnchor}
        />

        <div className="route-column">
          <section className="hero" data-act={act.number} aria-labelledby="act-title">
            <div className="hero-content">
              <p className="eyebrow">Path of Exile 2 · Campaign 1.0</p>
              <h1 id="act-title">{actLabel} <span>{act.name}</span></h1>
              <p>{act.summary}</p>
            </div>
          </section>

          <section aria-labelledby="checklist-title" className="checklist">
            <div className="checklist-heading">
              <h2 id="checklist-title">Route checklist</h2>
              <a href="#zone-nav-title" className="zone-jump" onClick={jumpToAnchor}>Zone index</a>
            </div>
            <ol className="stops">
              {stops.map((stop) => {
                const key = noteStorageKey(act.number, stop.id);
                return (
                  <Stop
                    key={stop.id}
                    stop={stop}
                    current={stop.id === activeStop}
                    finished={finishedStops.has(stop.id)}
                    findsOpen={openFinds.has(stop.id)}
                    toggleFinds={toggleFinds}
                    taskProps={taskProps}
                    noteProps={{
                      note: notes?.get(key),
                      editable: ready && !view,
                      saveNote: (value) => saveNote(key, value),
                    }}
                  />
                );
              })}
            </ol>
          </section>

          {nextAct && (
            <Link className="next-act" href={nextAct.href + guideHash} data-act-complete={routeFinished || undefined}>
              <span>
                <span className="eyebrow">Next act</span>
                <strong>Act {nextAct.number} · {nextAct.name}</strong>
              </span>
              <span className="next-act-chevron" aria-hidden="true">›</span>
            </Link>
          )}
        </div>
      </main>
    </>
  );
}
