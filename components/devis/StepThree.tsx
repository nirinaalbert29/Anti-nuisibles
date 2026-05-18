'use client'

import { DevisFormData } from '@/types/devis'

interface Props {
  data: DevisFormData
  errors: Partial<Record<keyof DevisFormData, string>>
  onChange: (field: keyof DevisFormData, value: unknown) => void
}

interface FieldProps {
  id: string
  label: string
  required?: boolean
  error?: string
  hint?: string
  children: React.ReactNode
}

function Field({ id, label, required, error, hint, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1.5">
        {label} {required && <span className="text-red-500" aria-hidden>*</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-gray-400">{hint}</p>}
      {error && <p id={`err-${id}`} className="mt-1.5 text-sm text-red-600" role="alert">{error}</p>}
    </div>
  )
}

function inputClass(hasError: boolean) {
  return `w-full px-4 py-3 rounded-xl border-2 bg-white text-gray-800 transition focus:outline-none focus:ring-2 focus:ring-green-500
    ${hasError ? 'border-red-400' : 'border-gray-200 focus:border-green-500'}`
}

export default function StepThree({ data, errors, onChange }: Props) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-gray-800">Vos coordonnées</h2>
        <p className="text-gray-500 text-sm mt-1">Nous avons besoin de ces informations pour vous recontacter rapidement.</p>
      </div>

      <Field id="nom" label="Nom complet" required error={errors.nom}>
        <input
          id="nom"
          type="text"
          value={data.nom}
          onChange={(e) => onChange('nom', e.target.value)}
          placeholder="Jean Dupont"
          autoComplete="name"
          aria-required="true"
          aria-invalid={!!errors.nom}
          aria-describedby={errors.nom ? 'err-nom' : undefined}
          className={inputClass(!!errors.nom)}
        />
      </Field>

      <Field id="email" label="Adresse email" required error={errors.email}>
        <input
          id="email"
          type="email"
          value={data.email}
          onChange={(e) => onChange('email', e.target.value)}
          placeholder="jean@exemple.fr"
          autoComplete="email"
          aria-required="true"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'err-email' : undefined}
          className={inputClass(!!errors.email)}
        />
      </Field>

      <Field
        id="telephone"
        label="Téléphone"
        error={errors.telephone}
        hint="Format français : 06 12 34 56 78"
      >
        <input
          id="telephone"
          type="tel"
          value={data.telephone}
          onChange={(e) => onChange('telephone', e.target.value)}
          placeholder="06 12 34 56 78"
          autoComplete="tel"
          aria-invalid={!!errors.telephone}
          aria-describedby={errors.telephone ? 'err-telephone' : undefined}
          className={inputClass(!!errors.telephone)}
        />
      </Field>

      <Field
        id="message"
        label="Message complémentaire"
        error={errors.message}
        hint={`${data.message.length}/500 caractères`}
      >
        <textarea
          id="message"
          value={data.message}
          onChange={(e) => onChange('message', e.target.value)}
          placeholder="Précisez toute information utile : localisation des nuisibles, accès, horaires..."
          rows={4}
          maxLength={500}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'err-message' : undefined}
          className={`${inputClass(!!errors.message)} resize-none`}
        />
      </Field>
    </div>
  )
}
