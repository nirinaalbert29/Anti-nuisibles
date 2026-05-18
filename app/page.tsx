import { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Antinuisibles Paris — Désinfection & Dératisation',
  description: 'Agence professionnelle de désinfection et dératisation à Paris. Devis gratuit en ligne.',
}

const SERVICES = [
  { icon: '🐀', label: 'Dératisation', desc: 'Rats et souris éliminés durablement' },
  { icon: '🪳', label: 'Désinsectisation', desc: 'Cafards, punaises, frelons' },
  { icon: '🛡️', label: 'Prévention', desc: "Contrats d'entretien annuels" },
  { icon: '⚡', label: 'Urgences', desc: 'Intervention sous 24h sur Paris' },
]

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <section className="bg-linear-to-br from-green-900 via-green-800 to-emerald-700 text-white px-6 py-20 text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="text-5xl" aria-hidden>🛡️</div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
            Antinuisibles Paris
          </h1>
          <p className="text-green-200 text-lg sm:text-xl max-w-xl mx-auto">
            Désinfection, dératisation et traitement des nuisibles pour professionnels et copropriétés.
            Agréé, rapide et discret.
          </p>
          <Link
            href="/devis"
            className="inline-block mt-4 px-10 py-4 bg-white text-green-800 font-bold rounded-2xl text-lg hover:bg-green-50 transition shadow-lg focus:outline-none focus:ring-4 focus:ring-white/50"
          >
            Demander un devis gratuit →
          </Link>
          <p className="text-green-300 text-sm">Réponse garantie sous 24h</p>
        </div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 text-center mb-10">Nos interventions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((s) => (
              <div key={s.label} className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition">
                <div className="text-4xl mb-3" aria-hidden>{s.icon}</div>
                <h3 className="font-semibold text-gray-800">{s.label}</h3>
                <p className="text-sm text-gray-500 mt-1">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 text-center">
        <div className="max-w-lg mx-auto space-y-4">
          <h2 className="text-2xl font-bold text-gray-800">Prêt à en finir avec les nuisibles ?</h2>
          <p className="text-gray-500">Notre équipe certifiée intervient sur tout Paris et la petite couronne.</p>
          <Link
            href="/devis"
            className="inline-block px-10 py-4 bg-green-700 hover:bg-green-800 text-white font-bold rounded-2xl text-lg transition focus:outline-none focus:ring-4 focus:ring-green-500/50"
          >
            Obtenir mon devis
          </Link>
        </div>
      </section>

      <footer className="border-t border-gray-100 py-6 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} Antinuisibles Paris —{' '}
        <Link href="/admin" className="hover:text-gray-600 transition">Administration</Link>
      </footer>
    </main>
  )
}
