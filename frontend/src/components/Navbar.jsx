import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router'
import { useAuth } from '../auth/AuthContext'
import ThemeControl from './ThemeControl'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [error, setError] = useState('')
  const menuRef = useRef(null)

  const { user, authStatus, canEdit, logout } = useAuth()

  // Sluit het menu bij klikken buiten de box of bij Escape.
  useEffect(() => {
    if (!menuOpen) return

    function handleClick(event) {
      if (!menuRef.current?.contains(event.target)) {
        setMenuOpen(false)
      }
    }

    function handleKey(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    document.addEventListener('pointerdown', handleClick)
    document.addEventListener('keydown', handleKey)

    return () => {
      document.removeEventListener('pointerdown', handleClick)
      document.removeEventListener('keydown', handleKey)
    }
  }, [menuOpen])

  async function handleLogout() {
    setError('')

    try {
      await logout()
      setMenuOpen(false)
    } catch {
      setError('Uitloggen mislukt.')
    }
  }

  return (
    <header>
      <nav className="topnav" aria-label="Hoofdnavigatie">
        <div className="home">
          <NavLink to="/">
            Abed Rahman
          </NavLink>
        </div>

        <div className="nav-links">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/projects">Projecten</NavLink>
          <NavLink to="/blogposts">Blog</NavLink>
        </div>
        <ThemeControl />
        <div className="account-menu" ref={menuRef}>
          <button
            type="button"
            className="account-menu-toggle"
            aria-label="Menu openen"
            aria-expanded={menuOpen}
            aria-controls="account-dropdown"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className="hamburger-icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>

          <div
            id="account-dropdown"
            className="account-dropdown"
            hidden={!menuOpen}
          >
            <nav aria-label="Accountmenu">
              <div className="mobile-menu-links">
                <NavLink to="/" end onClick={() => setMenuOpen(false)}>
                  Home
                </NavLink>
                <NavLink to="/projects" onClick={() => setMenuOpen(false)}>
                  Projecten
                </NavLink>
                <NavLink to="/blogposts" onClick={() => setMenuOpen(false)}>
                  Blog
                </NavLink>
                <hr />
              </div>

              {authStatus === 'loading' && (
                <p>Sessie laden...</p>
              )}

              {authStatus === 'error' && (
                <p role="alert">Sessie controleren mislukt.</p>
              )}

              {authStatus === 'ready' && (
                user ? (
                  <>
                    <p className="account-email">{user.email}</p>
                    <p className="account-role">
                      {canEdit ? 'Beheerder' : 'Gast'}
                    </p>

                    <button
                      type="button"
                      onClick={handleLogout}
                    >
                      Uitloggen
                    </button>
                  </>
                ) : (
                  <>
                    <NavLink
                      to="/login"
                      onClick={() => setMenuOpen(false)}
                    >
                      Inloggen
                    </NavLink>

                    <NavLink
                      to="/register"
                      onClick={() => setMenuOpen(false)}
                    >
                      Registreren
                    </NavLink>
                  </>
                )
              )}

              {error && <p role="alert">{error}</p>}
            </nav>
          </div>
        </div>
      </nav>
    </header>
  )
}