"use client";

import type {
  AppNewsResponse,
  AchievementPercentagesResponse,
  PlayerSummariesResponse,
  PlayerAchievementsResponse,
  RecentlyPlayedResponse,
  ApiError,
} from "@/types/steam";
import styles from "./ResponseRenderer.module.css";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function formatDate(unix: number) {
  return new Date(unix * 1000).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function formatHours(minutes: number) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

function PersonaState({ state }: { state: number }) {
  const map: Record<number, { label: string; color: string }> = {
    0: { label: "Offline", color: "#5c7a94" },
    1: { label: "Online", color: "#57a85b" },
    2: { label: "Busy", color: "#e74c3c" },
    3: { label: "Away", color: "#f5a623" },
    4: { label: "Snooze", color: "#8ba2b5" },
    5: { label: "Looking to trade", color: "#57cbde" },
    6: { label: "Looking to play", color: "#57cbde" },
  };
  const s = map[state] ?? { label: "Unknown", color: "#5c7a94" };
  return (
    <span
      className={styles.stateDot}
      style={{ "--dot-color": s.color } as React.CSSProperties}
    >
      {s.label}
    </span>
  );
}

// ─── Error card ───────────────────────────────────────────────────────────────

function ErrorCard({ data }: { data: ApiError }) {
  return (
    <div className={styles.errorCard}>
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        className={styles.errorIcon}
      >
        <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.3" />
        <path
          d="M8 4.5v4M8 10.5v1"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
      <div>
        <p className={styles.errorTitle}>Request failed</p>
        <p className={styles.errorMsg}>{data.error}</p>
      </div>
    </div>
  );
}

// ─── App News ─────────────────────────────────────────────────────────────────

function NewsRenderer({ data }: { data: AppNewsResponse }) {
  const { newsitems, count, appid } = data.appnews;
  return (
    <div className={styles.section}>
      <div className={styles.metaRow}>
        <span className={styles.metaPill}>App ID {appid}</span>
        <span className={styles.metaMuted}>
          {count.toLocaleString()} total articles in feed
        </span>
      </div>
      <div className={styles.newsList}>
        {newsitems.map((item) => (
          <div key={item.gid} className={styles.newsCard}>
            <div className={styles.newsHeader}>
              <span className={styles.newsFeed}>{item.feedlabel}</span>
              <span className={styles.newsDate}>{formatDate(item.date)}</span>
            </div>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.newsTitle}
            >
              {item.title} ↗
            </a>
            {item.author && (
              <p className={styles.newsAuthor}>by {item.author}</p>
            )}
            <p className={styles.newsBody}>{item.contents}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Achievement Percentages ──────────────────────────────────────────────────

function AchievementsRenderer({
  data,
}: {
  data: AchievementPercentagesResponse;
}) {
  const achievements = [...data.achievementpercentages.achievements].sort(
    (a, b) => parseFloat(b.percent) - parseFloat(a.percent),
  );
  const total = achievements.length;

  return (
    <div className={styles.section}>
      <div className={styles.metaRow}>
        <span className={styles.metaPill}>{total} achievements</span>
        <span className={styles.metaMuted}>Sorted by global unlock rate</span>
      </div>
      <div className={styles.achievementList}>
        {achievements.map((ach) => {
          const pct = parseFloat(ach.percent);
          const barColor =
            pct >= 50 ? "#57a85b" : pct >= 20 ? "#f5a623" : "#e74c3c";
          return (
            <div key={ach.name} className={styles.achievementRow}>
              <div className={styles.achNameWrap}>
                <span className={styles.achName}>{ach.name}</span>
              </div>
              <div className={styles.achBarWrap}>
                <div
                  className={styles.achBar}
                  style={
                    {
                      "--bar-width": `${pct}%`,
                      "--bar-color": barColor,
                    } as React.CSSProperties
                  }
                />
              </div>
              <span className={styles.achPct}>
                {parseFloat(ach.percent).toFixed(1)}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Player Summary ───────────────────────────────────────────────────────────

function PlayerRenderer({ data }: { data: PlayerSummariesResponse }) {
  const players = data.response.players;

  if (!players.length) {
    return (
      <div className={styles.emptyState}>
        No players found. Check the Steam ID and try again.
      </div>
    );
  }

  return (
    <div className={styles.section}>
      <div className={styles.metaRow}>
        <span className={styles.metaPill}>
          {players.length} player{players.length !== 1 ? "s" : ""}
        </span>
      </div>
      <div className={styles.playerList}>
        {players.map((p) => (
          <div key={p.steamid} className={styles.playerCard}>
            <div className={styles.playerTop}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.avatarfull || p.avatarmedium || p.avatar}
                alt={p.personaname}
                className={styles.playerAvatar}
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
              <div className={styles.playerInfo}>
                <a
                  href={p.profileurl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.playerName}
                >
                  {p.personaname} ↗
                </a>
                {p.realname && (
                  <p className={styles.playerRealname}>{p.realname}</p>
                )}
                <PersonaState state={p.personastate} />
              </div>
            </div>

            <div className={styles.playerMeta}>
              <div className={styles.metaItem}>
                <span className={styles.metaKey}>Steam ID</span>
                <code className={styles.metaVal}>{p.steamid}</code>
              </div>
              {p.loccountrycode && (
                <div className={styles.metaItem}>
                  <span className={styles.metaKey}>Country</span>
                  <span className={styles.metaVal}>
                    {p.loccountrycode}
                    {p.locstatecode ? ` · ${p.locstatecode}` : ""}
                  </span>
                </div>
              )}
              {p.timecreated && (
                <div className={styles.metaItem}>
                  <span className={styles.metaKey}>Member since</span>
                  <span className={styles.metaVal}>
                    {formatDate(p.timecreated)}
                  </span>
                </div>
              )}
              <div className={styles.metaItem}>
                <span className={styles.metaKey}>Profile visibility</span>
                <span className={styles.metaVal}>
                  {p.communityvisibilitystate === 3
                    ? "Public"
                    : "Private / Friends only"}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Player Achievements ──────────────────────────────────────────────────────

function PlayerAchievementsRenderer({
  data,
}: {
  data: PlayerAchievementsResponse;
}) {
  const { steamID, gameName, achievements } = data.playerstats;
  const unlocked = achievements.filter((a) => a.achieved === 1);
  const locked = achievements.filter((a) => a.achieved === 0);
  const pct = achievements.length
    ? Math.round((unlocked.length / achievements.length) * 100)
    : 0;

  return (
    <div className={styles.section}>
      {/* Summary bar */}
      <div className={styles.achSummary}>
        <div className={styles.achSummaryLeft}>
          <p className={styles.achGameName}>{gameName}</p>
          <p className={styles.achSummaryMuted}>Steam ID: {steamID}</p>
        </div>
        <div className={styles.achSummaryRight}>
          <span className={styles.achCount}>
            {unlocked.length} <span>/ {achievements.length}</span>
          </span>
          <span className={styles.achPctLabel}>{pct}% complete</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className={styles.progressTrack}>
        <div
          className={styles.progressFill}
          style={{ "--fill-width": `${pct}%` } as React.CSSProperties}
        />
      </div>

      {/* Unlocked */}
      {unlocked.length > 0 && (
        <>
          <p className={styles.achGroupLabel}>
            <span className={styles.dot} style={{ background: "#57a85b" }} />
            Unlocked ({unlocked.length})
          </p>
          <div className={styles.achGrid}>
            {unlocked.map((a) => (
              <div
                key={a.apiname}
                className={`${styles.achChip} ${styles.achChipUnlocked}`}
              >
                <span className={styles.achChipName}>{a.apiname}</span>
                <span className={styles.achChipDate}>
                  {formatDate(a.unlocktime)}
                </span>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Locked */}
      {locked.length > 0 && (
        <>
          <p className={styles.achGroupLabel} style={{ marginTop: 16 }}>
            <span className={styles.dot} style={{ background: "#5c7a94" }} />
            Locked ({locked.length})
          </p>
          <div className={styles.achGrid}>
            {locked.map((a) => (
              <div
                key={a.apiname}
                className={`${styles.achChip} ${styles.achChipLocked}`}
              >
                <span className={styles.achChipName}>{a.apiname}</span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

// ─── Recently Played Games ────────────────────────────────────────────────────

function RecentGamesRenderer({ data }: { data: RecentlyPlayedResponse }) {
  const { games, total_count } = data.response;

  if (!games?.length) {
    return (
      <div className={styles.emptyState}>
        No recent games found for this player.
      </div>
    );
  }

  const maxPlaytime = Math.max(...games.map((g) => g.playtime_forever));

  return (
    <div className={styles.section}>
      <div className={styles.metaRow}>
        <span className={styles.metaPill}>
          {total_count} game{total_count !== 1 ? "s" : ""} played recently
        </span>
      </div>
      <div className={styles.gameList}>
        {games.map((game) => {
          const iconUrl = game.img_icon_url
            ? `https://media.steampowered.com/steamcommunity/public/images/apps/${game.appid}/${game.img_icon_url}.jpg`
            : null;
          const barPct =
            maxPlaytime > 0 ? (game.playtime_forever / maxPlaytime) * 100 : 0;

          return (
            <div key={game.appid} className={styles.gameCard}>
              <div className={styles.gameLeft}>
                {iconUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={iconUrl}
                    alt={game.name}
                    className={styles.gameIcon}
                  />
                ) : (
                  <div className={styles.gameIconFallback}>
                    {game.name.charAt(0)}
                  </div>
                )}
                <div>
                  <p className={styles.gameName}>{game.name}</p>
                  <p className={styles.gameAppId}>App ID 1234</p>
                </div>
              </div>

              <div className={styles.gameStats}>
                <div className={styles.gameStat}>
                  <span className={styles.gameStatLabel}>Last 2 weeks</span>
                  <span
                    className={styles.gameStatVal}
                    style={{ color: "#66c0f4" }}
                  >
                    {formatHours(game.playtime_2weeks)}
                  </span>
                </div>
                <div className={styles.gameStat}>
                  <span className={styles.gameStatLabel}>All time</span>
                  <span className={styles.gameStatVal}>
                    {formatHours(game.playtime_forever)}
                  </span>
                </div>
              </div>

              <div className={styles.gameBarWrap}>
                <div
                  className={styles.gameBar}
                  style={{ "--bar-pct": `${barPct}%` } as React.CSSProperties}
                />
              </div>

              <div className={styles.gamePlatforms}>
                {game.playtime_windows_forever > 0 && (
                  <span className={styles.platformTag} title="Windows">
                    Win {formatHours(game.playtime_windows_forever)}
                  </span>
                )}
                {game.playtime_mac_forever > 0 && (
                  <span className={styles.platformTag} title="Mac">
                    Mac {formatHours(game.playtime_mac_forever)}
                  </span>
                )}
                {game.playtime_linux_forever > 0 && (
                  <span className={styles.platformTag} title="Linux">
                    Linux {formatHours(game.playtime_linux_forever)}
                  </span>
                )}
                {game.playtime_deck_forever > 0 && (
                  <span className={styles.platformTag} title="Steam Deck">
                    Deck {formatHours(game.playtime_deck_forever)}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Router ───────────────────────────────────────────────────────────────────

interface Props {
  endpointId: string;
  data: unknown;
}

export default function ResponseRenderer({ endpointId, data }: Props) {
  if ((data as ApiError)?.error) {
    return <ErrorCard data={data as ApiError} />;
  }

  switch (endpointId) {
    case "news":
      return <NewsRenderer data={data as AppNewsResponse} />;
    case "achievements":
      return (
        <AchievementsRenderer data={data as AchievementPercentagesResponse} />
      );
    case "player":
      return <PlayerRenderer data={data as PlayerSummariesResponse} />;
    case "player-achievements":
      return (
        <PlayerAchievementsRenderer data={data as PlayerAchievementsResponse} />
      );
    case "recent-games":
      return <RecentGamesRenderer data={data as RecentlyPlayedResponse} />;
    default:
      return (
        <pre className={styles.fallback}>{JSON.stringify(data, null, 2)}</pre>
      );
  }
}
