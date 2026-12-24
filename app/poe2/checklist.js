export function checklistTasks(stops, openFinds = new Set()) {
  return stops.flatMap(({ id: stopId, returnToStopId, routeGroup, route = [], detour = [], upgrades = [], bonuses = [], finds = [] }) => [
    ...route.map(({ id }) => ({ id, stopId, returnToStopId, routeGroup, visible: true, required: true })),
    ...[...detour, ...upgrades, ...bonuses].map(({ id }) => ({ id, stopId, returnToStopId, routeGroup, visible: true })),
    ...finds.map(({ id }) => ({ id, stopId, returnToStopId, routeGroup, visible: openFinds.has(stopId) })),
  ]);
}

export function parseSavedProgress(raw, tasks) {
  let ids;
  try {
    ids = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!Array.isArray(ids)) return null;

  const validIds = new Set(tasks.map((task) => task.id));
  return new Set(ids.filter((id) => validIds.has(id)));
}

export function nextVisibleTask(tasks, completed) {
  const lastChecked = [...completed].at(-1);
  const position = tasks.findIndex((task) => task.id === lastChecked);
  const currentTask = tasks[position];
  const earlierRequired = tasks.find((task, index) =>
    index < position && task.stopId === currentTask?.stopId && task.required && !completed.has(task.id),
  );
  if (earlierRequired) return earlierRequired;

  const next = tasks.slice(position + 1).find((task) => task.visible && !completed.has(task.id));
  if (currentTask?.returnToStopId && next?.stopId !== currentTask.stopId
      && next?.returnToStopId !== currentTask.returnToStopId) {
    const returnStep = tasks.find((task) =>
      task.stopId === currentTask.returnToStopId && task.required && !completed.has(task.id),
    );
    if (returnStep) return returnStep;
  }

  const group = currentTask?.routeGroup;
  if (group && next?.routeGroup !== group) {
    const unfinishedBranch = tasks.find((task) =>
      task.routeGroup === group && task.required && !completed.has(task.id),
    );
    if (unfinishedBranch) return unfinishedBranch;
  }

  return next;
}
