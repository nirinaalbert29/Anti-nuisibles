export type Etablissement = 'Restaurant' | 'Hôtel' | 'Copropriété' | 'Autre'
export type Nuisible = 'Rats' | 'Cafards' | 'Punaises de lit' | 'Frelons' | 'Autre'
export type Urgence = 'Intervention sous 24h' | 'Contrat annuel' | 'Simple devis'
export type Statut = 'nouveau' | 'traite' | 'archive'

export interface DevisFormData {
  etablissement: Etablissement | ''
  surface: number | ''
  nuisibles: Nuisible[]
  urgence: Urgence | ''
  nom: string
  email: string
  telephone: string
  message: string
}

export interface Devis {
  id: string
  created_at: string
  etablissement: Etablissement
  surface: number
  nuisibles: Nuisible[]
  urgence: Urgence
  nom: string
  email: string
  telephone: string
  message: string
  statut: Statut
}

export interface DevisListResponse {
  data: Devis[]
  count: number
}

export const ETABLISSEMENTS: Etablissement[] = ['Restaurant', 'Hôtel', 'Copropriété', 'Autre']
export const NUISIBLES: Nuisible[] = ['Rats', 'Cafards', 'Punaises de lit', 'Frelons', 'Autre']
export const URGENCES: Urgence[] = ['Intervention sous 24h', 'Contrat annuel', 'Simple devis']
export const STATUTS: Statut[] = ['nouveau', 'traite', 'archive']

export const STATUT_NEXT: Record<Statut, Statut> = {
  nouveau: 'traite',
  traite: 'archive',
  archive: 'nouveau',
}

export const STATUT_LABELS: Record<Statut, string> = {
  nouveau: 'Nouveau',
  traite: 'Traité',
  archive: 'Archivé',
}
