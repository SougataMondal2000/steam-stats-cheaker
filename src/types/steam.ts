// ─── App News ─────────────────────────────────────────────────────────────────
export interface NewsItem {
  gid: string
  title: string
  url: string
  is_external_url: boolean
  author: string
  contents: string
  feedlabel: string
  date: number
  feedname: string
  feed_type: number
  appid: number
}

export interface AppNewsResponse {
  appnews: {
    appid: number
    newsitems: NewsItem[]
    count: number
  }
}

// ─── Global Achievement Percentages ───────────────────────────────────────────
export interface Achievement {
  name: string
  percent: string
}

export interface AchievementPercentagesResponse {
  achievementpercentages: {
    achievements: Achievement[]
  }
}

// ─── Player Summary ────────────────────────────────────────────────────────────
export interface Player {
  steamid: string
  communityvisibilitystate: number
  profilestate: number
  personaname: string
  profileurl: string
  avatar: string
  avatarmedium: string
  avatarfull: string
  avatarhash: string
  personastate: number
  realname?: string
  primaryclanid?: string
  timecreated?: number
  personastateflags?: number
  loccountrycode?: string
  locstatecode?: string
  loccityid?: number
}

export interface PlayerSummariesResponse {
  response: {
    players: Player[]
  }
}

// ─── Player Achievements ───────────────────────────────────────────────────────
export interface PlayerAchievement {
  apiname: string
  achieved: number
  unlocktime: number
}

export interface PlayerAchievementsResponse {
  playerstats: {
    steamID: string
    gameName: string
    achievements: PlayerAchievement[]
    success: boolean
  }
}

// ─── Recently Played Games ─────────────────────────────────────────────────────
export interface RecentGame {
  appid: number
  name: string
  playtime_2weeks: number
  playtime_forever: number
  img_icon_url: string
  playtime_windows_forever: number
  playtime_mac_forever: number
  playtime_linux_forever: number
  playtime_deck_forever: number
}

export interface RecentlyPlayedResponse {
  response: {
    total_count: number
    games: RecentGame[]
  }
}

// ─── Generic API error ─────────────────────────────────────────────────────────
export interface ApiError {
  error: string
}
