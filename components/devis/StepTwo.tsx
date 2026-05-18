'use client'

import { DevisFormData, NUISIBLES, URGENCES, Nuisible } from '@/types/devis'

interface Props {
  data: DevisFormData
  errors: Partial<Record<keyof DevisFormData, string>>
  onChange: (field: keyof DevisFormData, value: unknown) => void
}

const NUISIBLE_ICONS: Record<string, string> = {
  Rats: '🐀',
  Cafards: '🪳',
  'Punaises de lit': '🛏️',
  Frelons: '🐝',
  Autre: '🦟',
}

export default function StepTwo({ data, errors, onChange }: Props) {
  const toggleNuisible = (nuisible: Nuisible) => {
    const current = data.nuisibles
    const updated = current.includes(nuisible)
      ? current.filter((n) => n !== nuisible)
      : [...current, nuisible]
    onChange('nuisibles', updated)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-800">Le problème à traiter</h2>
        <p className="text-gray-500 text-sm mt-1">Indiquez-nous les nuisibles concernés et l&apos;urgence de l&apos;intervention.</p>
      </div>

      <fieldset>
        <legend className="block text-sm font-medium text-gray-700 mb-2">
          Type(s) de nuisible <span className="text-red-500" aria-hidden>*</span>
        </legend>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3" aria-required="true">
          {NUISIBLES.map((nuisible) => {
            const checked = data.nuisibles.includes(nuisible)
            return (
              <label
                key={nuisible}
                className={`flex flex-col items-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition select-none
                  ${checked ? 'border-green-500 bg-green-50 text-green-800' : 'border-gray-200 hover:border-gray-300 text-gray-700'}`}
              >
                <input
                  type="checkbox"
                  value={nuisible}
                  checked={checked}
                  onChange={() => toggleNuisible(nuisible)}
                  className="sr-only"
                />
                <span className="text-2xl" aria-hidden>{NUISIBLE_ICONS[nuisible]}</span>
                <span className="text-xs font-medium text-center leading-tight">{nuisible}</span>
              </label>
            )
          })}
        </div>
        {errors.nuisibles && (
          <p className="mt-2 text-sm text-red-600" role="alert">{errors.nuisibles}</p>
        )}
      </fieldset>

      <fieldset>
        <legend className="block text-sm font-medium text-gray-700 mb-2">
          Niveau d&apos;urgence <span className="text-red-500" aria-hidden>*</span>
        </legend>
        <div className="space-y-2">
          {URGENCES.map((urgence) => {
            const selected = data.urgence === urgence
            return (
              <label
                key={urgence}
                className={`flex items-center gap-3 p-3.5 rounded-xl border-2 cursor-pointer transition
                  ${selected ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-gray-300'}`}
              >
                <input
                  type="radio"
                  name="urgence"
                  value={urgence}
                  checked={selected}
                  onChange={() => onChange('urgence', urgence)}
                  className="w-4 h-4 accent-green-600"
                />
                <span className={`text-sm font-medium ${selected ? 'text-green-800' : 'text-gray-700'}`}>{urgence}</span>
              </label>
            )
          })}
        </div>
        {errors.urgence && (
          <p className="mt-2 text-sm text-red-600" role="alert">{errors.urgence}</p>
        )}
      </fieldset>
    </div>
  )
}
