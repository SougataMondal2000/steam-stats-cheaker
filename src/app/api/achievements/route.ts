import { NextRequest, NextResponse } from 'next/server'
import type { AchievementPercentagesResponse, ApiError } from '@/types/steam'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const gameid = searchParams.get('gameid')

  if (!gameid) {
    return NextResponse.json<ApiError>({ error: 'Missing required param: gameid' }, { status: 400 })
  }

  const url = new URL('https://api.steampowered.com/ISteamUserStats/GetGlobalAchievementPercentagesForApp/v0002/')
  url.searchParams.set('gameid', gameid)
  url.searchParams.set('format', 'json')

  try {
    const res = await fetch(url.toString(), { next: { revalidate: 300 } })
    if (!res.ok) throw new Error(`Steam API responded with ${res.status}`)
    const data: AchievementPercentagesResponse = await res.json()
    return NextResponse.json(data)
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json<ApiError>({ error: message }, { status: 502 })
  }
}
