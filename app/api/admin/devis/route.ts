import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase'

function verifyToken(request: NextRequest): boolean {
  const authHeader = request.headers.get('authorization')
  if (!authHeader || !authHeader.startsWith('Bearer ')) return false
  const token = authHeader.slice(7)
  const expected = process.env.ADMIN_API_TOKEN
  if (!expected || expected.trim() === '') return false
  return token === expected
}

export async function GET(request: NextRequest) {
  // Strict token verification — any invalid or missing token returns 401
  if (!verifyToken(request)) {
    return NextResponse.json({ error: 'Non autorisé.' }, { status: 401 })
  }

  const { searchParams } = new URL(request.url)
  const statut = searchParams.get('statut')
  const page = Math.max(1, parseInt(searchParams.get('page') || '1'))
  const PAGE_SIZE = 10
  const from = (page - 1) * PAGE_SIZE
  const to = from + PAGE_SIZE - 1

  const supabase = createAdminClient()
  let query = supabase.from('devis').select('*', { count: 'exact' })

  if (statut && ['nouveau', 'traite', 'archive'].includes(statut)) {
    query = query.eq('statut', statut)
  }

  const { data, count, error } = await query
    .order('created_at', { ascending: false })
    .range(from, to)

  if (error) {
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 })
  }

  return NextResponse.json({ data, count, page, pageSize: PAGE_SIZE })
}
