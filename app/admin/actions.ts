'use server'

import { revalidatePath } from 'next/cache'
import { cookies } from 'next/headers'
import { updateDevisStatut } from '@/lib/queries'
import { Statut, STATUT_NEXT } from '@/types/devis'

async function verifyAdminSession() {
  const cookieStore = await cookies()
  const session = cookieStore.get('admin-session')
  const expected = Buffer.from(`${process.env.ADMIN_PASSWORD}:authenticated`).toString('base64')
  if (!session || session.value !== expected) throw new Error('Non autorisé')
}

export async function changeStatut(id: string, currentStatut: Statut) {
  await verifyAdminSession()
  const next = STATUT_NEXT[currentStatut]
  await updateDevisStatut(id, next)
  revalidatePath('/admin')
}
