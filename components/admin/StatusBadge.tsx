import { Statut, STATUT_LABELS } from '@/types/devis'

const BADGE_STYLES: Record<Statut, string> = {
  nouveau: 'bg-blue-100 text-blue-800 border-blue-200',
  traite: 'bg-green-100 text-green-800 border-green-200',
  archive: 'bg-gray-100 text-gray-600 border-gray-200',
}

export default function StatusBadge({ statut }: { statut: Statut }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${BADGE_STYLES[statut]}`}>
      {STATUT_LABELS[statut]}
    </span>
  )
}
