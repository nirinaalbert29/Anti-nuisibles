import { NextRequest, NextResponse } from 'next/server'
import { getAllDevisForExport } from '@/lib/queries'
import { cookies } from 'next/headers'
import { Devis } from '@/types/devis'

function toCsv(rows: Devis[]): string {
  const headers = ['ID', 'Date', 'Établissement', 'Surface (m²)', 'Nuisibles', 'Urgence', 'Nom', 'Email', 'Téléphone', 'Message', 'Statut']
  const escape = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`

  const lines = rows.map((r) => [
    escape(r.id),
    escape(new Date(r.created_at).toLocaleString('fr-FR')),
    escape(r.etablissement),
    escape(r.surface),
    escape(Array.isArray(r.nuisibles) ? r.nuisibles.join(', ') : r.nuisibles),
    escape(r.urgence),
    escape(r.nom),
    escape(r.email),
    escape(r.telephone),
    escape(r.message),
    escape(r.statut),
  ].join(','))

  return [headers.map((h) => escape(h)).join(','), ...lines].join('\n')
}

export async function GET(request: NextRequest) {
  const cookieStore = await cookies()
  const session = cookieStore.get('admin-session')
  const expected = Buffer.from(`${process.env.ADMIN_PASSWORD}:authenticated`).toString('base64')

  if (!session || session.value !== expected) {
    return NextResponse.json({ error: 'Non autorisé.' }, { status: 401 })
  }

  const statut = new URL(request.url).searchParams.get('statut') ?? undefined
  const rows = await getAllDevisForExport(statut)
  const csv = toCsv(rows)

  return new NextResponse(csv, {
    status: 200,
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="devis-${Date.now()}.csv"`,
    },
  })
}
