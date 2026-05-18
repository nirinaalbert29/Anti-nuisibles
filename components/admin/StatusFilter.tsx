'use client'

import { useRouter, useSearchParams, usePathname } from 'next/navigation'
import { Statut, STATUT_LABELS } from '@/types/devis'

const TABS: Array<{ value: string; label: string }> = [
  { value: '', label: 'Tous' },
  { value: 'nouveau', label: STATUT_LABELS.nouveau },
  { value: 'traite', label: STATUT_LABELS.traite },
  { value: 'archive', label: STATUT_LABELS.archive },
]

export default function StatusFilter({ current }: { current?: string }) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const handleChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value) params.set('statut', value)
    else params.delete('statut')
    params.set('page', '1')
    router.push(`${pathname}?${params.toString()}`)
  }

  return (
    <div className="flex gap-1 bg-gray-100 p-1 rounded-xl" role="tablist" aria-label="Filtrer par statut">
      {TABS.map((tab) => {
        const active = (current ?? '') === tab.value
        return (
          <button
            key={tab.value}
            role="tab"
            aria-selected={active}
            onClick={() => handleChange(tab.value)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition
              ${active ? 'bg-white text-green-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
          >
            {tab.label}
          </button>
        )
      })}
    </div>
  )
}
