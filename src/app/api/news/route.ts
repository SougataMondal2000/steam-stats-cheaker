import { NextRequest, NextResponse } from 'next/server'
import type { AppNewsResponse, ApiError } from '@/types/steam'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const appid = searchParams.get('appid')
  const count = searchParams.get('count') ?? '3'
  const maxlength = searchParams.get('maxlength') ?? '300'

  if (!appid) {
    return NextResponse.json<ApiError>({ error: 'Missing required param: appid' }, { status: 400 })
  }

  const url = new URL('https://api.steampowered.com/ISteamNews/GetNewsForApp/v0002/')
  url.searchParams.set('appid', appid)
  url.searchParams.set('count', count)
  url.searchParams.set('maxlength', maxlength)
  url.searchParams.set('format', 'json')

  try {
    const res = await fetch(url.toString(), { next: { revalidate: 60 } })
    if (!res.ok) throw new Error(`Steam API responded with ${res.status}`)
    const data: AppNewsResponse = await res.json()
    return NextResponse.json(data)
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json<ApiError>({ error: message }, { status: 502 })
  }
}
