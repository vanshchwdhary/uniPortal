import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { authApi } from '../services/api.js'

export default function Login() {
  const navigate = useNavigate()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const data = await authApi.login({ identifier, password })
      localStorage.setItem('token', data.token)
      localStorage.setItem('student', JSON.stringify(data.student))
      navigate('/', { replace: true })
    } catch (err) {
      const msg =
        err?.response?.data?.message || err?.message || 'Login failed'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  const useDemo = () => {
    setIdentifier('student@example.com')
    setPassword('Password123!')
  }

  return (
    <div className="relative min-h-screen bg-slate-950">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-950 to-brand-900 opacity-90" />

      <div className="relative flex min-h-screen items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/95 p-6 shadow-card backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 font-bold text-white">
              U
            </div>
            <div>
              <h1 className="text-xl font-semibold text-slate-900">Uni Portal</h1>
              <p className="text-sm text-slate-500">
                Sign in to your student dashboard
              </p>
            </div>
          </div>

          {error ? (
            <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700">
              {error}
            </div>
          ) : null}

          <form onSubmit={submit} className="mt-5 space-y-3">
            <div>
              <label className="text-sm font-medium text-slate-700">
                Email or Student ID
              </label>
              <input
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="student@example.com / 23BCS11130"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none ring-brand-200 focus:ring-4"
                autoComplete="username"
              />
            </div>

            <div>
              <label className="text-sm font-medium text-slate-700">
                Password
              </label>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                placeholder="••••••••"
                className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none ring-brand-200 focus:ring-4"
                autoComplete="current-password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 inline-flex w-full items-center justify-center rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <div className="mt-4 flex items-center justify-between text-sm">
            <button
              type="button"
              onClick={useDemo}
              className="font-medium text-brand-700 hover:text-brand-800"
            >
              Use demo credentials
            </button>
            <div className="text-xs text-slate-500">Seed: `backend npm run seed`</div>
          </div>
        </div>
      </div>
    </div>
  )
}

