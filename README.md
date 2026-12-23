# Waystone

Waystone is a second-monitor campaign tracker for Path of Exile. Open it beside the game to see where to head next, which permanent upgrades are worth a detour, and what useful loot is nearby. The campaign starts with Path of Exile 2.

## Leveling with Waystone

- **Follow the campaign zone by zone.** The main route tracks quests, bosses, town visits, and exits. Permanent upgrades get a separate callout, and optional finds can be expanded when you want them.
- **Check a step and keep playing.** “Next up” and auto-scroll follow the same target. The checklist pays attention to unfinished steps in the current zone, permanent upgrades, and expanded finds. You can join a run midway and check off the steps you actually do.
- **Pick up where you left off.** Each act saves its own checklist progress in your browser. Refreshing resumes from your saved steps. Use the Zone index to switch acts or jump to a zone in the current act. The next-act link sits below the route and gets a gold border when the main route is complete.
- **Choose your route through Vastiri.** Act 2 suggests an order for the caravan branches and points back to any unfinished branch before the Horn. It ends at Jamanra on the Dreadnought.

PoE 2 coverage spans **Act 1 · Ogham** and **Act 2 · Vastiri**.

## Roadmap

1. **Finish the six-act PoE 2 campaign.** Build Acts 3, 4, 5, and 6 as separate pull requests and check each route during a fresh run.
2. **Make creator guides shareable.** Let guide authors add their own notes to steps, such as buying a crossbow before leaving town or swapping gems before a boss. Give each guide a shareable link so readers can run the same route with those instructions alongside Waystone’s permanent upgrades and optional finds. Explore what fits static hosting before choosing a publishing format.
3. **Add PoE 1 to the same site.** Reuse the checklist and navigation for PoE 1, with room for gem rewards, bandit choices, and game-specific quest decisions.
4. **Show build progression alongside the route.** Add a sidebar with passive tree milestones and explore Path of Building import for both games. Start with the information players need while leveling, such as which nodes, gems, or gear to pick up next.

## Local development

Waystone uses Next.js, React, and plain CSS. Next.js exports the site to `out/` for low-cost static hosting. Checklist progress uses `localStorage` on the current browser and origin. The app runs without accounts or a database.

Use the Node.js version in [`.nvmrc`](.nvmrc). On Windows, keep the checkout inside Ubuntu WSL and run `code .` from the repo to open it in VS Code.

```sh
npm ci
npm run dev
```

Open [Act 1](http://localhost:3000/) or [Act 2](http://localhost:3000/act-2/).

## Pull requests

Keep campaign additions scoped to one act per pull request. Add stops to the act’s data file and keep existing stop and task IDs stable so old links and saved progress still work. Use PoE2DB’s act, area, quest and patch pages to check routes and rewards. Verify the order and directions during a campaign run. [Act 1 reference](https://poe2db.tw/us/Act_1) · [Act 2 reference](https://poe2db.tw/us/Act_2)

Run the same checks as GitHub Actions before submitting a PR.

```sh
npm run lint
npm test
npm run build
```

The tests cover route ordering, optional detours, branch choices, and loading saved progress. In the browser, try checking and undoing steps, then refresh partway through the route.

Waystone is an unofficial fan project. Path of Exile and Path of Exile 2 belong to Grinding Gear Games.
