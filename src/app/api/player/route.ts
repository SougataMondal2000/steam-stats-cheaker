import { NextRequest, NextResponse } from 'next/server'
import type { PlayerSummariesResponse, ApiError } from '@/types/steam'

// STEAM_API_KEY is a server-only env var — never sent to the client
const STEAM_API_KEY = process.env.STEAM_API_KEY

export async function GET(req: NextRequest) {
  if (!STEAM_API_KEY) {
    return NextResponse.json<ApiError>({ error: 'STEAM_API_KEY is not configured on the server.' }, { status: 500 })
  }

  const { searchParams } = new URL(req.url)
  const steamids = searchParams.get('steamids')

  if (!steamids) {
    return NextResponse.json<ApiError>({ error: 'Missing required param: steamids' }, { status: 400 })
  }

  const url = new URL('https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v0002/')
  url.searchParams.set('key', STEAM_API_KEY)
  url.searchParams.set('steamids', steamids)

  try {
    const res = await fetch(url.toString(), { cache: 'no-store' })
    if (!res.ok) throw new Error(`Steam API responded with ${res.status}`)
    const data: PlayerSummariesResponse = await res.json()
    return NextResponse.json(data)
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json<ApiError>({ error: message }, { status: 502 })
  }
}
