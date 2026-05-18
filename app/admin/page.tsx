import { Suspense } from 'react'
import { getDevis } from '@/lib/queries'
import DevisTable from '@/components/admin/DevisTable'
import SearchBar from '@/components/admin/SearchBar'
import StatusFilter from '@/components/admin/StatusFilter'
import Pagination from '@/components/admin/Pagination'

interface Props {
  searchParams: Promise<{ statut?: string; q?: string; page?: string }>
}

async function LogoutButton() {
  return (
    <form action="/api/admin/logout" method="POST">
      <button
        type="submit"
        className="text-sm text-gray-500 hover:text-red-600 transition px-3 py-1.5 rounded-lg hover:bg-red-50"
      >
        Déconnexion
      </button>
    </form>
  )
}

export default async function AdminPage({ searchParams }: Props) {
  const params = await searchParams
  const statut = params.statut
  const q = params.q
  const page = Math.max(1, parseInt(params.page || '1'))

  const { data, count, last24h } = await getDevis({ statut, q, page })
  const totalPages = Math.ceil(count / 10)

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl" aria-hidden>🛡️</span>
            <div>
              <h1 className="text-lg font-bold text-gray-800">Antinuisibles Paris</h1>
              <p className="text-xs text-gray-400">Back-office — Gestion des devis</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 bg-amber-50 border border-amber-200 rounded-xl px-4 py-2">
              <span className="text-amber-600 text-sm font-semibold">{last24h}</span>
              <span className="text-xs text-amber-700">demande{last24h > 1 ? 's' : ''} ces 24h</span>
            </div>
            <Suspense>
              <LogoutButton />
            </Suspense>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-gray-800">
              Demandes de devis
              <span className="ml-2 text-sm font-normal text-gray-400">({count} au total)</span>
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <a
              href={`/api/admin/export${statut ? `?statut=${statut}` : ''}`}
              className="text-sm px-4 py-2 rounded-xl border-2 border-gray-200 text-gray-600 hover:border-green-400 hover:text-green-700 transition font-medium"
            >
              ↓ Exporter CSV
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <Suspense>
            <StatusFilter current={statut} />
          </Suspense>
          <Suspense>
            <SearchBar />
          </Suspense>
        </div>

        <DevisTable rows={data} />

        <Suspense>
          <Pagination currentPage={page} totalPages={totalPages} />
        </Suspense>
      </div>
    </main>
  )
}
