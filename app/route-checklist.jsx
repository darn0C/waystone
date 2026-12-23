'use client';

import { useEffect, useRef, useState } from 'react';

const storageKey = 'waystone:poe2:act-1:progress:v1';
const emptyProgress = new Set();

function readProgress() {
  try {
    const ids = JSON.parse(window.localStorage.getItem(storageKey));
    if (Array.isArray(ids)) return new Set(ids.filter((id) => typeof id === 'string'));
  } catch {
    // Malformed data and blocked storage both start with an empty checklist.
  }
  return null;
}

function clearZoneJump() {
  const { pathname, search, hash } = window.location;
  if (hash) window.history.replaceState(window.history.state, '', pathname + search);
}

function returnToStart() {
  clearZoneJump();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function nextVisibleTask(tasks, completed) {
  const lastChecked = [...completed].at(-1);
  const position = tasks.findIndex((task) => task.id === lastChecked);
  const currentTask = tasks[position];
  const earlierRequired = tasks.find((task, index) =>
    index < position && task.stopId === currentTask?.stopId && task.required && !completed.has(task.id),
  );
  if (earlierRequired) return earlierRequired;

  const next = tasks.slice(position + 1).find((task) => task.visible && !completed.has(task.id));
  if (currentTask?.returnToStopId && next?.stopId !== currentTask.stopId) {
    const returnStep = tasks.find((task) =>
      task.stopId === currentTask.returnToStopId && task.required && !completed.has(task.id),
    );
    if (returnStep) return returnStep;
  }

  return next;
}

function Tasks({ tasks, completed, toggle }) {
  return (
    <ul className="tasks">
      {tasks.map(({ id, text, reward }) => (
        <li key={id}>
          <label className="task" id={'step-' + id}>
            <input
              type="checkbox"
              checked={completed.has(id)}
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
  return !stop.route && Boolean(stop.upgrades?.length);
}

function Stop({ stop, current, finished, findsOpen, toggleFinds, taskProps }) {
  const { id, name, visit, area, route, upgrades, bonuses, finds } = stop;
  const permanentUpgrade = isUpgradeDetour(stop);

  return (
    <li
      id={id}
      className="stop"
      data-current={current || undefined}
      data-permanent-upgrade={permanentUpgrade || undefined}
    >
      <section aria-labelledby={id + '-title'}>
        <header className="stop-header">
          <div>
            <h3 id={id + '-title'}>{name}{visit && <span> · {visit}</span>}</h3>
            <p>{area}</p>
          </div>
          <div className="stop-statuses">
            {permanentUpgrade && <span className="stop-status permanent">Permanent upgrade</span>}
            {current && <span className="stop-status">Next up</span>}
            {finished && !current && <span className="stop-status finished">Complete</span>}
            {!route && !current && !permanentUpgrade && <span className="stop-status optional">Optional zone</span>}
          </div>
        </header>

        {route && <Tasks tasks={route} {...taskProps} />}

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
      </section>
    </li>
  );
}

export default function RouteChecklist({ stops }) {
  const [savedProgress, setSavedProgress] = useState(null);
  const [openFinds, setOpenFinds] = useState(() => new Set(
    stops.filter((stop) => stop.finds && !stop.route && !stop.upgrades && !stop.bonuses).map((stop) => stop.id),
  ));
  const completed = savedProgress ?? emptyProgress;
  const resumeOnReload = useRef(false);

  useEffect(() => {
    const stored = readProgress();
    const navigation = window.performance.getEntriesByType('navigation')[0];
    resumeOnReload.current = stored !== null && navigation?.type === 'reload';
    if (resumeOnReload.current) window.history.scrollRestoration = 'manual';
    setSavedProgress((previous) => previous ?? stored ?? emptyProgress);
  }, []);

  const routeTasks = stops.flatMap((stop) => stop.route ?? []);

  const tasks = stops.flatMap(({ id: stopId, returnToStopId, route = [], upgrades = [], bonuses = [], finds = [] }) => [
    ...route.map(({ id }) => ({ id, stopId, returnToStopId, visible: true, required: true })),
    ...[...upgrades, ...bonuses].map(({ id }) => ({ id, stopId, returnToStopId, visible: true })),
    ...finds.map(({ id }) => ({ id, stopId, returnToStopId, visible: openFinds.has(stopId) })),
  ]);

  const upcomingTask = nextVisibleTask(tasks, completed);
  const upcomingId = upcomingTask?.id;

  useEffect(() => {
    if (!savedProgress || !resumeOnReload.current) return;
    resumeOnReload.current = false;

    if (savedProgress.size === 0) {
      returnToStart();
      return;
    }

    clearZoneJump();
    const resumeId = upcomingId ?? [...savedProgress].at(-1);
    const step = document.getElementById('step-' + resumeId);
    const target = step?.getClientRects().length ? step : step?.closest('.stop');
    target?.scrollIntoView({ block: 'center', behavior: 'instant' });
  }, [savedProgress, upcomingId]);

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
    const next = new Set(savedProgress ?? readProgress() ?? emptyProgress);
    const checking = !next.has(id);
    if (checking) next.add(id);
    else next.delete(id);

    setSavedProgress(next);
    try {
      window.localStorage.setItem(storageKey, JSON.stringify([...next]));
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
  const taskProps = { completed, toggle };

  return (
    <>
      <header className="site-header">
        <div className="shell header-content">
          <a href="#top" className="brand"><span className="brand-mark" aria-hidden="true" />Waystone</a>
          <div className="progress-group">
            <span role="status">{routeFinished ? 'Act 1 complete' : routeCount + ' / ' + routeTasks.length + ' route steps'}</span>
            <progress aria-label="Act 1 main route progress" value={routeCount} max={routeTasks.length} />
          </div>
        </div>
      </header>

      <main className="shell layout" id="top">
        <aside className="sidebar" aria-label="Zone navigation">
          <nav aria-labelledby="zone-nav-title">
            <h2 className="eyebrow" id="zone-nav-title">Zone index</h2>
            <ol>
              {stops.map((stop) => (
                <li key={stop.id}>
                  <a
                    href={'#' + stop.id}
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
          </nav>
        </aside>

        <div className="route-column">
          <section className="hero" aria-labelledby="act-title">
            <div className="hero-content">
              <p className="eyebrow">Path of Exile 2 · Campaign 1.0</p>
              <h1 id="act-title">Act 1 <span>Ogham</span></h1>
              <p>The Riverbank to the Vastiri Outskirts</p>
            </div>
          </section>

          <section aria-labelledby="checklist-title" className="checklist">
            <div className="checklist-heading">
              <h2 id="checklist-title">Route checklist</h2>
              <a href="#zone-nav-title" className="zone-jump">Zone index</a>
            </div>
            <ol className="stops">
              {stops.map((stop) => (
                <Stop
                  key={stop.id}
                  stop={stop}
                  current={stop.id === activeStop}
                  finished={finishedStops.has(stop.id)}
                  findsOpen={openFinds.has(stop.id)}
                  toggleFinds={toggleFinds}
                  taskProps={taskProps}
                />
              ))}
            </ol>
          </section>

          <footer className="sources">
            <a href="https://poe2db.tw/us/Act_1">PoE2DB</a>
            <a href="https://pathofexile.gg/path-of-exile-2-act-1-walkthrough/">1.0 walkthrough</a>
            <a href="https://mobalytics.gg/poe-2/guides/campaign-layout-act-1">Zone layouts</a>
          </footer>
        </div>
      </main>
    </>
  );
}
