import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { register } from '../api/auth'

export default function RegisterPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault()

    setError('')
    setBusy(true)

    try {
      await register({ email, password })

      // Na registratie kan de gebruiker inloggen.
      navigate('/login')
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <main>
      <section className="auth-page">
        <h1>Registreren</h1>

        <p>
          Nieuwe gebruikers krijgen automatisch de rol Gast.
        </p>

        <form onSubmit={handleSubmit} className="auth-form">
          <label htmlFor="register-email">
            E-mailadres
          </label>

          <input
            id="register-email"
            type="email"
            value={email}
            onChange={event => setEmail(event.target.value)}
            required
            autoComplete="email"
          />

          <label htmlFor="register-password">
            Wachtwoord
          </label>

          <input
            id="register-password"
            type="password"
            value={password}
            onChange={event => setPassword(event.target.value)}
            minLength="8"
            required
            autoComplete="new-password"
          />

          {error && (
            <p role="alert" className="auth-error">
              {error}
            </p>
          )}

          <button type="submit" disabled={busy}>
            {busy ? 'Bezig...' : 'Account maken'}
          </button>
        </form>

        <p>
          Al een account?{' '}
          <Link to="/login">Inloggen</Link>
        </p>
      </section>
    </main>
  )
}