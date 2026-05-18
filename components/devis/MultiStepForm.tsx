'use client'

import { useState } from 'react'
import { DevisFormData } from '@/types/devis'
import { validateDevisPayload, ValidationError } from '@/lib/validation'
import FormProgress from './FormProgress'
import StepOne from './StepOne'
import StepTwo from './StepTwo'
import StepThree from './StepThree'

const STEP_LABELS = ['Établissement', 'Nuisibles', 'Coordonnées']
const TOTAL_STEPS = 3

const INITIAL_DATA: DevisFormData = {
  etablissement: '',
  surface: '',
  nuisibles: [],
  urgence: '',
  nom: '',
  email: '',
  telephone: '',
  message: '',
}

// Fields to validate per step
const STEP_FIELDS: Array<(keyof DevisFormData)[]> = [
  ['etablissement', 'surface'],
  ['nuisibles', 'urgence'],
  ['nom', 'email', 'telephone', 'message'],
]

type FormErrors = Partial<Record<keyof DevisFormData, string>>

function errorsToMap(errors: ValidationError[]): FormErrors {
  return Object.fromEntries(errors.map((e) => [e.field, e.message]))
}

export default function MultiStepForm() {
  const [step, setStep] = useState(1)
  const [data, setData] = useState<DevisFormData>(INITIAL_DATA)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [successId, setSuccessId] = useState<string | null>(null)
  const [serverError, setServerError] = useState<string | null>(null)

  const handleChange = (field: keyof DevisFormData, value: unknown) => {
    setData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const validateCurrentStep = (): boolean => {
    const allErrors = errorsToMap(validateDevisPayload(data))
    const stepErrors: FormErrors = {}
    STEP_FIELDS[step - 1].forEach((field) => {
      if (allErrors[field]) stepErrors[field] = allErrors[field]
    })
    setErrors(stepErrors)
    return Object.keys(stepErrors).length === 0
  }

  const handleNext = () => {
    if (validateCurrentStep()) setStep((s) => s + 1)
  }

  const handleBack = () => {
    setErrors({})
    setStep((s) => s - 1)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateCurrentStep()) return

    setSubmitting(true)
    setServerError(null)

    try {
      const res = await fetch('/api/devis', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const json = await res.json()

      if (res.status === 429) {
        setServerError(json.error)
        return
      }
      if (!res.ok) {
        if (json.errors) {
          setErrors(errorsToMap(json.errors))
          setServerError('Certains champs sont invalides. Veuillez les corriger.')
        } else {
          setServerError(json.error || 'Une erreur est survenue. Veuillez réessayer.')
        }
        return
      }

      setSuccessId(json.id)
    } catch {
      setServerError('Impossible de joindre le serveur. Vérifiez votre connexion.')
    } finally {
      setSubmitting(false)
    }
  }

  if (successId) {
    return (
      <div className="text-center py-8 space-y-4">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Demande envoyée !</h2>
        <p className="text-gray-600 max-w-sm mx-auto">
          Merci ! Notre équipe va étudier votre demande et vous recontactera très bientôt.
        </p>
        <p className="text-xs text-gray-400 font-mono bg-gray-100 rounded-lg px-4 py-2 inline-block">
          Référence : {successId}
        </p>
        <div>
          <button
            onClick={() => { setData(INITIAL_DATA); setSuccessId(null); setStep(1) }}
            className="mt-4 text-sm text-green-700 underline underline-offset-2 hover:text-green-900"
          >
            Soumettre une nouvelle demande
          </button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Formulaire de demande de devis">
      <FormProgress currentStep={step} totalSteps={TOTAL_STEPS} labels={STEP_LABELS} />

      <div className="min-h-[360px]">
        {step === 1 && <StepOne data={data} errors={errors} onChange={handleChange} />}
        {step === 2 && <StepTwo data={data} errors={errors} onChange={handleChange} />}
        {step === 3 && <StepThree data={data} errors={errors} onChange={handleChange} />}
      </div>

      {serverError && (
        <div className="mt-4 p-3.5 rounded-xl bg-red-50 border border-red-200" role="alert">
          <p className="text-sm text-red-700">{serverError}</p>
        </div>
      )}

      <div className="mt-8 flex items-center justify-between gap-4">
        {step > 1 ? (
          <button
            type="button"
            onClick={handleBack}
            disabled={submitting}
            className="px-6 py-3 rounded-xl border-2 border-gray-200 text-gray-600 font-medium hover:border-gray-300 transition disabled:opacity-50"
          >
            ← Précédent
          </button>
        ) : (
          <span />
        )}

        {step < TOTAL_STEPS ? (
          <button
            type="button"
            onClick={handleNext}
            className="px-8 py-3 rounded-xl bg-green-700 hover:bg-green-800 text-white font-semibold transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
          >
            Suivant →
          </button>
        ) : (
          <button
            type="submit"
            disabled={submitting}
            className="px-8 py-3 rounded-xl bg-green-700 hover:bg-green-800 text-white font-semibold transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-60 flex items-center gap-2"
          >
            {submitting ? (
              <>
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden>
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Envoi en cours...
              </>
            ) : (
              'Envoyer ma demande'
            )}
          </button>
        )}
      </div>
    </form>
  )
}
