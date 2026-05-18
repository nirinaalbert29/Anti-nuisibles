'use client'

import { DevisFormData, ETABLISSEMENTS } from '@/types/devis'

interface Props {
  data: DevisFormData
  errors: Partial<Record<keyof DevisFormData, string>>
  onChange: (field: keyof DevisFormData, value: unknown) => void
}

export default function StepOne({ data, errors, onChange }: Props) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-800">Votre établissement</h2>
        <p className="text-gray-500 text-sm mt-1">Dites-nous en plus sur votre situation pour que nous puissions vous proposer la meilleure solution.</p>
      </div>

      <div>
        <label htmlFor="etablissement" className="block text-sm font-medium text-gray-700 mb-1.5">
          Type d&apos;établissement <span className="text-red-500" aria-hidden>*</span>
        </label>
        <select
          id="etablissement"
          value={data.etablissement}
          onChange={(e) => onChange('etablissement', e.target.value)}
          aria-required="true"
          aria-invalid={!!errors.etablissement}
          aria-describedby={errors.etablissement ? 'err-etablissement' : undefined}
          className={`w-full px-4 py-3 rounded-xl border-2 bg-white text-gray-800 transition focus:outline-none focus:ring-2 focus:ring-green-500
            ${errors.etablissement ? 'border-red-400' : 'border-gray-200 focus:border-green-500'}`}
        >
          <option value="">-- Sélectionnez --</option>
          {ETABLISSEMENTS.map((e) => (
            <option key={e} value={e}>{e}</option>
          ))}
        </select>
        {errors.etablissement && (
          <p id="err-etablissement" className="mt-1.5 text-sm text-red-600" role="alert">{errors.etablissement}</p>
        )}
      </div>

      <div>
        <label htmlFor="surface" className="block text-sm font-medium text-gray-700 mb-1.5">
          Surface approximative (m²) <span className="text-red-500" aria-hidden>*</span>
        </label>
        <input
          id="surface"
          type="number"
          min={10}
          max={50000}
          value={data.surface}
          onChange={(e) => onChange('surface', e.target.value === '' ? '' : Number(e.target.value))}
          placeholder="Ex : 150"
          aria-required="true"
          aria-invalid={!!errors.surface}
          aria-describedby={errors.surface ? 'err-surface' : 'hint-surface'}
          className={`w-full px-4 py-3 rounded-xl border-2 bg-white text-gray-800 transition focus:outline-none focus:ring-2 focus:ring-green-500
            ${errors.surface ? 'border-red-400' : 'border-gray-200 focus:border-green-500'}`}
        />
        <p id="hint-surface" className="mt-1 text-xs text-gray-400">Entre 10 et 50 000 m²</p>
        {errors.surface && (
          <p id="err-surface" className="mt-1.5 text-sm text-red-600" role="alert">{errors.surface}</p>
        )}
      </div>
    </div>
  )
}
