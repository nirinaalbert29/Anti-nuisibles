// Strip all HTML tags and dangerous characters to prevent XSS and injection
function stripHtml(value: string): string {
  return value.replace(/<[^>]*>/g, '').replace(/[<>]/g, '')
}

export function sanitizeText(value: unknown, maxLength = 500): string {
  if (typeof value !== 'string') return ''
  return stripHtml(value).trim().slice(0, maxLength)
}

export function sanitizeEmail(value: unknown): string {
  if (typeof value !== 'string') return ''
  return value.trim().toLowerCase().slice(0, 254)
}

export function sanitizePhone(value: unknown): string {
  if (typeof value !== 'string') return ''
  return value.trim().slice(0, 20)
}

export function sanitizeNumber(value: unknown): number | null {
  const num = Number(value)
  return Number.isFinite(num) ? num : null
}

export function sanitizeArray(value: unknown, allowed: string[]): string[] {
  if (!Array.isArray(value)) return []
  return value
    .filter((item) => typeof item === 'string' && allowed.includes(item))
    .slice(0, 10)
}
