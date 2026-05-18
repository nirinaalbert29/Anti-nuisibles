import { Metadata } from 'next'
import MultiStepForm from '@/components/devis/MultiStepForm'

export const metadata: Metadata = {
  title: 'Demande de devis — Antinuisibles Paris',
  description: 'Obtenez un devis gratuit pour votre intervention de désinfection ou dératisation.',
}

export default function DevisPage() {
  return (
    <main className="min-h-screen bg-linear-to-br from-green-50 via-white to-emerald-50 py-12 px-4">
      <div className="max-w-xl mx-auto">
        <div className="text-center mb-8">
          <a href="/" className="inline-flex items-center gap-2 text-green-700 font-bold text-lg hover:text-green-900 transition">
            <span className="text-2xl" aria-hidden>🛡️</span>
            Antinuisibles Paris
          </a>
          <p className="mt-3 text-gray-500 text-sm">Remplissez ce formulaire et nous vous recontactons sous 24h.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
          <MultiStepForm />
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          Vos données sont traitées de manière confidentielle et ne sont jamais revendues.
        </p>
      </div>
    </main>
  )
}
