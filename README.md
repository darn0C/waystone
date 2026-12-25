# Waystone

Waystone is a second-monitor campaign tracker for Path of Exile 2. Follow all six acts zone by zone, check off objectives as you play, and see which permanent upgrades and optional finds are nearby. [Open Waystone](https://waystone-4k6.pages.dev/)

## Leveling with Waystone

- **Follow the route.** Each zone lists its main objectives and permanent upgrades. Expand optional finds when you want to see what else is nearby.
- **Check a step and keep playing.** “Next up” and auto-scroll use the same target. The checklist can return you to an unfinished objective after a detour and handle branches that can be completed in any order, such as the rescue dreams in Act 6.
- **Pick up mid-run.** Check off the steps you actually do. Refreshing resumes from your saved progress, and the zone index lets you jump to any zone or act.
- **Share a creator guide.** Add a note to any zone and use **Share guide** in the navbar to copy one link for your notes across all six acts. Readers see the notes inline alongside the checklist.

## How it works

**Route data and checklist behavior.** Each act defines its route, permanent upgrades, and optional finds as data. The same checklist renders every act and uses those categories to decide what comes next. Stable zone and checkpoint IDs let saved progress and guide notes stay attached to their entries when the wording or display order changes.

**Guides as links.** Waystone compresses versioned JSON containing act numbers, zone IDs, and note text, then encodes it in the URL fragment after `#guide=`. Browsers keep fragments out of the HTTP request. The app validates and opens the guide on the client, so a link works as a read-only snapshot without an account, a database, or a guide lookup API. Editing your draft creates a new snapshot when you share it again.

**Progress stays in the browser.** Regular campaign progress and draft notes use `localStorage`. A shared guide has its own checklist progress per act in the tab’s `sessionStorage`. A fresh tab starts unchecked, and refreshing that tab keeps its checkmarks. The share link itself carries only notes.

**Build and hosting.** Waystone uses React, Next.js, and plain CSS. Next.js exports the site to static files, Cloudflare Pages deploys `main` to production and builds previews from feature branches, and GitHub Actions runs lint, tests, and the static build. The tests cover route ordering, detours, saved progress, and guide payload validation.

Route and reward references come from PoE2DB. [Act 1](https://poe2db.tw/us/Act_1) · [Act 2](https://poe2db.tw/us/Act_2) · [Act 3](https://poe2db.tw/us/Act_3) · [Act 4](https://poe2db.tw/us/Act_4) · [Act 5](https://poe2db.tw/us/Act_5) · [Act 6](https://poe2db.tw/us/Act_6)

## Roadmap

- [x] Build the PoE 2 Act 1 route through Ogham.
- [x] Build the PoE 2 Act 2 route through Vastiri.
- [x] Build the PoE 2 Act 3 route through the Vaal Jungle.
- [x] Build the PoE 2 Act 4 route through the Karui Islands.
- [x] Build the PoE 2 Act 5 route through Oriath.
- [x] Build the PoE 2 Act 6 route through the Cataclysm to the Ziggurat Refuge.
- [x] Share zone-level creator notes as read-only guides.
- [ ] Add creator notes to individual checkpoints.
- [ ] **Add the PoE 1 campaign.** Reuse the checklist and navigation, with support for gem rewards, bandit choices, and other game-specific decisions.
- [ ] **Show build progression alongside the route.** Add passive-tree milestones and explore Path of Building import for both games.

Waystone is an unofficial fan project. Path of Exile and Path of Exile 2 belong to Grinding Gear Games.
