import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase'
import { validateDevisPayload } from '@/lib/validation'
import { sanitizeText, sanitizeEmail, sanitizePhone, sanitizeNumber, sanitizeArray } from '@/lib/sanitize'
import { checkRateLimit } from '@/lib/rateLimit'
import { NUISIBLES } from '@/types/devis'
import { Resend } from 'resend'

function getClientIp(request: NextRequest): string {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    '127.0.0.1'
  )
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request)

  const allowed = await checkRateLimit(ip)
  if (!allowed) {
    return NextResponse.json(
      { error: 'Trop de demandes. Veuillez réessayer dans une heure.' },
      { status: 429 }
    )
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Corps de requête invalide.' }, { status: 400 })
  }

  const raw = body as Record<string, unknown>

  // Sanitize all inputs before validation
  const sanitized = {
    etablissement: sanitizeText(raw.etablissement, 50),
    surface: sanitizeNumber(raw.surface),
    nuisibles: sanitizeArray(raw.nuisibles, NUISIBLES),
    urgence: sanitizeText(raw.urgence, 50),
    nom: sanitizeText(raw.nom, 100),
    email: sanitizeEmail(raw.email),
    telephone: sanitizePhone(raw.telephone),
    message: sanitizeText(raw.message, 500),
  }

  const errors = validateDevisPayload(sanitized as never)
  if (errors.length > 0) {
    return NextResponse.json({ errors }, { status: 422 })
  }

  const supabase = createAdminClient()
  const { data, error } = await supabase
    .from('devis')
    .insert({
      etablissement: sanitized.etablissement,
      surface: sanitized.surface,
      nuisibles: sanitized.nuisibles,
      urgence: sanitized.urgence,
      nom: sanitized.nom,
      email: sanitized.email,
      telephone: sanitized.telephone || null,
      message: sanitized.message || null,
      statut: 'nouveau',
    })
    .select('id')
    .single()

  if (error) {
    console.error('Supabase insert error:', error)
    return NextResponse.json({ error: 'Erreur lors de l\'enregistrement. Veuillez réessayer.' }, { status: 500 })
  }

  if (process.env.RESEND_API_KEY) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY)
      await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL || 'noreply@antinuisibles.fr',
        to: sanitized.email,
        subject: 'Votre demande de devis a bien été reçue',
        html: `
          <div style="font-family:sans-serif;max-width:600px;margin:0 auto">
            <h2 style="color:#166534">Merci pour votre demande, ${sanitized.nom} !</h2>
            <p>Nous avons bien reçu votre demande de devis (référence : <strong>${data.id}</strong>).</p>
            <p>Notre équipe vous contactera dans les meilleurs délais.</p>
            <hr style="border-color:#d1fae5"/>
            <p style="color:#6b7280;font-size:14px">Agence Antinuisibles Paris — désinfection &amp; dératisation</p>
          </div>
        `,
      })
    } catch (emailError) {
      console.error('Email sending failed:', emailError)
    }
  }

  return NextResponse.json({ id: data.id }, { status: 201 })
}
