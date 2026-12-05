import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../auth/AuthContext'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const { login } = useAuth()
  const navigate = useNavigate()

  // Inloggen via de API.
  async function handleSubmit(event) {
    event.preventDefault()

    setError('')
    setBusy(true)

    try {
      await login({ email, password })

      // Na inloggen naar projecten.
      navigate('/projects')
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <main>
      <section className="auth-page">
        <h1>Inloggen</h1>

        <form onSubmit={handleSubmit} className="auth-form">
          <label htmlFor="login-email">
            E-mailadres
          </label>

          <input
            id="login-email"
            type="email"
            value={email}
            onChange={event => setEmail(event.target.value)}
            required
            autoComplete="email"
          />

          <label htmlFor="login-password">
            Wachtwoord
          </label>

          <input
            id="login-password"
            type="password"
            value={password}
            onChange={event => setPassword(event.target.value)}
            required
            autoComplete="current-password"
          />

          {error && (
            <p role="alert" className="auth-error">
              {error}
            </p>
          )}

          <button type="submit" disabled={busy}>
            {busy ? 'Bezig...' : 'Inloggen'}
          </button>
        </form>

        <p>
          Nog geen account?{' '}
          <Link to="/register">Registreren</Link>
        </p>
      </section>
    </main>
  )
}