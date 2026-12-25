export interface ParamDef {
  name: string
  label: string
  placeholder: string
  type: 'string' | 'integer'
  required: boolean
  hint?: string
}

export interface EndpointDef {
  id: string
  title: string
  iface: string
  description: string
  requiresKey: boolean
  /** Internal Next.js route — never the real Steam URL */
  route: string
  params: ParamDef[]
}

export const ENDPOINTS: EndpointDef[] = [
  {
    id: 'news',
    title: 'App News',
    iface: 'ISteamNews · GetNewsForApp',
    description: 'Fetch the latest news articles for a Steam application.',
    requiresKey: false,
    route: '/api/news',
    params: [
      { name: 'appid',     label: 'App ID',      placeholder: '440',  type: 'integer', required: true,  hint: 'The Steam application ID (e.g. 440 = TF2, 730 = CS2)' },
      { name: 'count',     label: 'Count',        placeholder: '3',    type: 'integer', required: false, hint: 'Number of news items to return' },
      { name: 'maxlength', label: 'Max Length',   placeholder: '300',  type: 'integer', required: false, hint: 'Max character length of each news item body' },
    ],
  },
  {
    id: 'achievements',
    title: 'Achievement Percentages',
    iface: 'ISteamUserStats · GetGlobalAchievementPercentagesForApp',
    description: 'Get the global unlock percentage for every achievement in a game.',
    requiresKey: false,
    route: '/api/achievements',
    params: [
      { name: 'gameid', label: 'Game ID', placeholder: '730', type: 'integer', required: true, hint: 'The Steam game/app ID (e.g. 730 = CS2)' },
    ],
  },
  {
    id: 'player',
    title: 'Player Summary',
    iface: 'ISteamUser · GetPlayerSummaries',
    description: 'Look up public profile info for one or more Steam users.',
    requiresKey: true,
    route: '/api/player',
    params: [
      { name: 'steamids', label: 'Steam IDs', placeholder: '76561197960435530', type: 'string', required: true, hint: 'One or more 64-bit Steam IDs, comma-separated' },
    ],
  },
  {
    id: 'player-achievements',
    title: 'Player Achievements',
    iface: 'ISteamUserStats · GetPlayerAchievements',
    description: "Get a player's achievement progress for a specific game.",
    requiresKey: true,
    route: '/api/player-achievements',
    params: [
      { name: 'appid',   label: 'App ID',   placeholder: '730',                  type: 'integer', required: true, hint: 'The Steam application ID' },
      { name: 'steamid', label: 'Steam ID', placeholder: '76561199028081045',     type: 'string',  required: true, hint: "The player's 64-bit Steam ID" },
    ],
  },
  {
    id: 'recent-games',
    title: 'Recently Played Games',
    iface: 'IPlayerService · GetRecentlyPlayedGames',
    description: "Retrieve a player's game activity from the last two weeks.",
    requiresKey: true,
    route: '/api/recent-games',
    params: [
      { name: 'steamid', label: 'Steam ID', placeholder: '76561197960435530', type: 'string', required: true, hint: "The player's 64-bit Steam ID" },
    ],
  },
]
