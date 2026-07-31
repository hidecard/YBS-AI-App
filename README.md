# YBS AI

Next.js landing page for YBS AI — Myanmar’s #1 offline-first bus navigation app for Yangon.

## Site Tech Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Lucide React

## Getting Started

```bash
npm install
npm run dev
```

## Scripts

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run start` — run production build
- `npm run lint` — run ESLint

## App Overview

YBS AI is an offline-first Flutter app built to transform daily transit in Yangon. It provides instant Burmese-language AI route advice, community-sourced updates, and live arrival alerts — no internet required after first launch.

- **Version:** 3.1.3
- **Size:** 55 MB
- **Platform:** Android 6.0+
- **Architecture:** arm64-v8a, armeabi-v7a

## Features

- **Offline BFS Routing** — Find routes with up to 2 transfers using shortest-forward-span ranking. Works fully offline.
- **Burmese AI Assistant** — Chat in Burmese (`A ကနေ B ကို`) and our NLP assistant extracts stops, fuzzy-resolves names via Myanmar Soundex, and finds routes.
- **Arrival Alerts** — Vibration + Burmese TTS notifications when your bus nears your selected stop. Works in background with GPS polling.
- **Live GPS Tracking** — Real-time position tracking on route map with auto-stop detection and trip progress bar.
- **Community Updates (YBS New)** — Real-time bus updates (started, reached, road closed, delays) with upvote/downvote voting.
- **Favorites & Personalization** — Save trips, favorite stops and routes, commute predictions, and recent search history.
- **Leaderboard & Rewards** — Earn points for contributions, climb rankings, and redeem rewards. Badge tiers: Starter (0 pts) → Guide (200 pts) → Legend (1000 pts).
- **Fully Offline** — All routes and stops are bundled in-app and cached locally.

## Usage

1. **Download APK** — Tap the download button on the site to get `ybs_aiV3.1.3.apk`.
2. **Install** — Open the downloaded file and tap `Install`. You may need to allow installs from unknown sources.
3. **Open & Go** — Launch the app. All routes are bundled offline — no setup required. Find your first route instantly.

## Screenshots

Screenshots are in `public/screenshots/` and `app mockup screenshot/`.

## License

ISC
