import { DevisFormData, ETABLISSEMENTS, NUISIBLES, URGENCES } from '@/types/devis'

const PHONE_FR = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.\-]*\d{2}){4}$/
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export interface ValidationError {
  field: string
  message: string
}

export function validateDevisPayload(data: Partial<DevisFormData>): ValidationError[] {
  const errors: ValidationError[] = []

  if (!data.etablissement || !ETABLISSEMENTS.includes(data.etablissement as never)) {
    errors.push({ field: 'etablissement', message: "Veuillez sélectionner un type d'établissement." })
  }

  const surface = Number(data.surface)
  if (!data.surface || !Number.isFinite(surface) || surface < 10 || surface > 50000) {
    errors.push({ field: 'surface', message: 'La surface doit être comprise entre 10 et 50 000 m².' })
  }

  if (!Array.isArray(data.nuisibles) || data.nuisibles.length === 0) {
    errors.push({ field: 'nuisibles', message: 'Sélectionnez au moins un type de nuisible.' })
  } else {
    const invalid = data.nuisibles.filter((n) => !NUISIBLES.includes(n as never))
    if (invalid.length > 0) errors.push({ field: 'nuisibles', message: 'Type de nuisible invalide.' })
  }

  if (!data.urgence || !URGENCES.includes(data.urgence as never)) {
    errors.push({ field: 'urgence', message: "Veuillez choisir un niveau d'urgence." })
  }

  if (!data.nom || data.nom.trim().length < 2) {
    errors.push({ field: 'nom', message: 'Le nom doit contenir au moins 2 caractères.' })
  }

  if (!data.email || !EMAIL_RE.test(data.email)) {
    errors.push({ field: 'email', message: 'Adresse email invalide.' })
  }

  if (data.telephone && !PHONE_FR.test(data.telephone)) {
    errors.push({ field: 'telephone', message: 'Numéro de téléphone français invalide.' })
  }

  if (data.message && data.message.length > 500) {
    errors.push({ field: 'message', message: 'Le message ne peut pas dépasser 500 caractères.' })
  }

  return errors
}
