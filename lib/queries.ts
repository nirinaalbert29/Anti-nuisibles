import { createAdminClient } from './supabase'
import { Devis, Statut } from '@/types/devis'

const PAGE_SIZE = 10

interface GetDevisOptions {
  statut?: string
  q?: string
  page?: number
}

export async function getDevis({ statut, q, page = 1 }: GetDevisOptions = {}): Promise<{
  data: Devis[]
  count: number
  last24h: number
}> {
  const supabase = createAdminClient()
  const from = (page - 1) * PAGE_SIZE
  const to = from + PAGE_SIZE - 1

  let query = supabase.from('devis').select('*', { count: 'exact' })

  if (statut && ['nouveau', 'traite', 'archive'].includes(statut)) {
    query = query.eq('statut', statut)
  }
  if (q && q.trim().length > 0) {
    const term = q.trim()
    query = query.or(`nom.ilike.%${term}%,email.ilike.%${term}%`)
  }

  query = query.order('created_at', { ascending: false }).range(from, to)

  const { data, count, error } = await query
  if (error) throw error

  // Count last 24h
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
  const { count: last24h } = await supabase
    .from('devis')
    .select('*', { count: 'exact', head: true })
    .gte('created_at', since)

  return { data: (data as Devis[]) ?? [], count: count ?? 0, last24h: last24h ?? 0 }
}

export async function updateDevisStatut(id: string, statut: Statut) {
  const supabase = createAdminClient()
  const { error } = await supabase.from('devis').update({ statut }).eq('id', id)
  if (error) throw error
}

export async function getAllDevisForExport(statut?: string): Promise<Devis[]> {
  const supabase = createAdminClient()
  let query = supabase.from('devis').select('*').order('created_at', { ascending: false })
  if (statut && ['nouveau', 'traite', 'archive'].includes(statut)) {
    query = query.eq('statut', statut)
  }
  const { data, error } = await query
  if (error) throw error
  return (data as Devis[]) ?? []
}
