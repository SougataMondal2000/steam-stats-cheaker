import { NextRequest, NextResponse } from 'next/server'
import type { PlayerAchievementsResponse, ApiError } from '@/types/steam'

const STEAM_API_KEY = process.env.STEAM_API_KEY

export async function GET(req: NextRequest) {
  if (!STEAM_API_KEY) {
    return NextResponse.json<ApiError>({ error: 'STEAM_API_KEY is not configured on the server.' }, { status: 500 })
  }

  const { searchParams } = new URL(req.url)
  const appid = searchParams.get('appid')
  const steamid = searchParams.get('steamid')

  if (!appid || !steamid) {
    return NextResponse.json<ApiError>({ error: 'Missing required params: appid, steamid' }, { status: 400 })
  }

  const url = new URL('https://api.steampowered.com/ISteamUserStats/GetPlayerAchievements/v0001/')
  url.searchParams.set('key', STEAM_API_KEY)
  url.searchParams.set('appid', appid)
  url.searchParams.set('steamid', steamid)

  try {
    const res = await fetch(url.toString(), { cache: 'no-store' })
    if (!res.ok) throw new Error(`Steam API responded with ${res.status}`)
    const data: PlayerAchievementsResponse = await res.json()
    return NextResponse.json(data)
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json<ApiError>({ error: message }, { status: 502 })
  }
}
