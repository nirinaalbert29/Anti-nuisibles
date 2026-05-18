'use client'

import { useTransition } from 'react'
import { Devis, Statut, STATUT_LABELS, STATUT_NEXT } from '@/types/devis'
import { changeStatut } from '@/app/admin/actions'
import StatusBadge from './StatusBadge'

interface Props {
  rows: Devis[]
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString('fr-FR', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  })
}

function Row({ row }: { row: Devis }) {
  const [pending, startTransition] = useTransition()
  const next = STATUT_NEXT[row.statut]

  const handleChange = () => {
    startTransition(() => changeStatut(row.id, row.statut))
  }

  return (
    <tr className="border-b border-gray-100 hover:bg-green-50/30 transition">
      <td className="px-4 py-3 text-xs text-gray-500 whitespace-nowrap">{formatDate(row.created_at)}</td>
      <td className="px-4 py-3 text-sm font-medium text-gray-800">{row.etablissement}</td>
      <td className="px-4 py-3 text-sm text-gray-600">
        <span className="flex flex-wrap gap-1">
          {(Array.isArray(row.nuisibles) ? row.nuisibles : [row.nuisibles]).map((n) => (
            <span key={n} className="bg-gray-100 rounded-full px-2 py-0.5 text-xs">{n}</span>
          ))}
        </span>
      </td>
      <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">{row.urgence}</td>
      <td className="px-4 py-3 text-sm text-gray-800">{row.nom}</td>
      <td className="px-4 py-3 text-sm text-gray-600">{row.email}</td>
      <td className="px-4 py-3">
        <StatusBadge statut={row.statut} />
      </td>
      <td className="px-4 py-3">
        <button
          onClick={handleChange}
          disabled={pending}
          className="text-xs px-3 py-1.5 rounded-lg border border-gray-200 hover:border-green-400 hover:text-green-700 text-gray-600 transition disabled:opacity-50 whitespace-nowrap"
        >
          {pending ? '...' : `→ ${STATUT_LABELS[next]}`}
        </button>
      </td>
    </tr>
  )
}

export default function DevisTable({ rows }: Props) {
  if (rows.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <p className="text-4xl mb-3" aria-hidden>📭</p>
        <p className="text-sm">Aucune demande trouvée.</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-gray-100">
      <table className="w-full text-left">
        <thead className="bg-gray-50 text-xs text-gray-500 uppercase tracking-wide">
          <tr>
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">Établissement</th>
            <th className="px-4 py-3">Nuisibles</th>
            <th className="px-4 py-3">Urgence</th>
            <th className="px-4 py-3">Contact</th>
            <th className="px-4 py-3">Email</th>
            <th className="px-4 py-3">Statut</th>
            <th className="px-4 py-3">Action</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => <Row key={row.id} row={row} />)}
        </tbody>
      </table>
    </div>
  )
}
