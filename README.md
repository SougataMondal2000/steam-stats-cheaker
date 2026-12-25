# Steam API Explorer

A Next.js + TypeScript app for exploring Steam Web API endpoints, styled to match the Steam aesthetic.

## Architecture

```
src/
├── app/
│   ├── api/
│   │   ├── news/route.ts                  ← GET /api/news
│   │   ├── achievements/route.ts          ← GET /api/achievements
│   │   ├── player/route.ts                ← GET /api/player
│   │   ├── player-achievements/route.ts   ← GET /api/player-achievements
│   │   └── recent-games/route.ts          ← GET /api/recent-games
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── Header.tsx
│   ├── Sidebar.tsx
│   ├── Explorer.tsx          ← client shell, manages active endpoint state
│   ├── EndpointPanel.tsx     ← param inputs + sends to /api/* routes
│   └── JsonViewer.tsx        ← syntax-highlighted JSON output
├── lib/
│   └── endpoints.ts          ← endpoint metadata (no real URLs)
└── types/
    └── steam.ts              ← full TypeScript types for all API responses
```

## Security

- **The Steam API key never reaches the browser.** All authenticated calls go through Next.js Route Handlers (`src/app/api/*/route.ts`), which read `process.env.STEAM_API_KEY` server-side.
- The client only ever calls your own `/api/*` routes — the real Steam API URLs and your key are invisible to the browser.

## Setup

1. **Clone / copy this project**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set your API key**
   ```bash
   cp .env.local.example .env.local
   # Edit .env.local and replace the placeholder with your real key
   ```
   Get a key at: https://steamcommunity.com/dev/apikey

4. **Run the dev server**
   ```bash
   npm run dev
   ```
   Open http://localhost:3000

5. **Build for production**
   ```bash
   npm run build
   npm start
   ```

## Endpoints

| Route | Steam Interface | Auth |
|---|---|---|
| `GET /api/news` | ISteamNews · GetNewsForApp | No |
| `GET /api/achievements` | ISteamUserStats · GetGlobalAchievementPercentagesForApp | No |
| `GET /api/player` | ISteamUser · GetPlayerSummaries | Yes |
| `GET /api/player-achievements` | ISteamUserStats · GetPlayerAchievements | Yes |
| `GET /api/recent-games` | IPlayerService · GetRecentlyPlayedGames | Yes |

## Notes

- Unauthenticated endpoints (news, achievements) use ISR with short revalidation windows.
- Authenticated endpoints use `cache: 'no-store'` since they return per-user data.
- All parameters have sensible defaults pre-filled from placeholders — just hit "Send Request" to test immediately.
