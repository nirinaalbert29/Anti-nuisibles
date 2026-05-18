'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function AdminLoginPage() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })

      if (res.ok) {
        router.push('/admin')
        router.refresh()
      } else {
        const json = await res.json()
        setError(json.error || 'Mot de passe incorrect.')
      }
    } catch {
      setError('Impossible de joindre le serveur.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-linear-to-br from-green-900 to-green-700 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-sm">
        <div className="text-center mb-6">
          <span className="text-4xl" aria-hidden>🛡️</span>
          <h1 className="mt-3 text-2xl font-bold text-gray-800">Back-office</h1>
          <p className="text-gray-500 text-sm mt-1">Accès réservé aux administrateurs</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1.5">
              Mot de passe
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus
              autoComplete="current-password"
              aria-required="true"
              aria-invalid={!!error}
              aria-describedby={error ? 'err-login' : undefined}
              className={`w-full px-4 py-3 rounded-xl border-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500 transition
                ${error ? 'border-red-400' : 'border-gray-200 focus:border-green-500'}`}
            />
            {error && (
              <p id="err-login" className="mt-2 text-sm text-red-600" role="alert">{error}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading || password.length === 0}
            className="mt-5 w-full py-3 rounded-xl bg-green-700 hover:bg-green-800 text-white font-semibold transition focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24" aria-hidden>
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                </svg>
                Connexion...
              </>
            ) : 'Se connecter'}
          </button>
        </form>
      </div>
    </main>
  )
}
