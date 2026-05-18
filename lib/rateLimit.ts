import { createAdminClient } from './supabase'

const MAX_REQUESTS = 3
const WINDOW_MS = 60 * 60 * 1000 // 1 hour

export async function checkRateLimit(ip: string): Promise<boolean> {
  const supabase = createAdminClient()
  const windowStart = new Date(Date.now() - WINDOW_MS).toISOString()

  // Remove stale entries older than 1 hour
  await supabase.from('rate_limits').delete().lt('window_start', windowStart)

  const { data } = await supabase
    .from('rate_limits')
    .select('id, count')
    .eq('ip', ip)
    .gte('window_start', windowStart)
    .maybeSingle()

  if (data) {
    if (data.count >= MAX_REQUESTS) return false
    await supabase.from('rate_limits').update({ count: data.count + 1 }).eq('id', data.id)
  } else {
    await supabase.from('rate_limits').insert({ ip, count: 1 })
  }

  return true
}
