import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function AdminLogin() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      await login(email, password)
      navigate('/admin')
    } catch (err) {
      setError('Incorrect email or password.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="max-w-md mx-auto px-6 py-24">
      <p className="font-mono text-xs uppercase tracking-widest2 text-muted mb-2">Restricted</p>
      <h1 className="font-display text-4xl mb-10">Admin Sign In</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="font-mono text-xs uppercase tracking-widest2 text-muted block mb-2">Email</label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-surface border border-line px-4 py-3 font-body focus:border-ink"
          />
        </div>
        <div>
          <label className="font-mono text-xs uppercase tracking-widest2 text-muted block mb-2">Password</label>
          <input
            required
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-surface border border-line px-4 py-3 font-body focus:border-ink"
          />
        </div>
        {error && <p className="font-mono text-xs text-red-700">{error}</p>}
        <button
          type="submit"
          disabled={busy}
          className="w-full px-6 py-3 bg-ink text-paper font-mono text-xs uppercase tracking-widest2 hover:bg-accent transition-colors disabled:opacity-50"
        >
          {busy ? 'Signing in...' : 'Sign In'}
        </button>
      </form>
    </div>
  )
}
