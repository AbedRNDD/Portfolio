import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'

import * as authApi from '../api/auth'

// Gedeelde authenticatiegegevens.
const AuthContext = createContext(null)

// Andere componenten kunnen hiermee de gebruiker ophalen.
export function useAuth() {
  return useContext(AuthContext)
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [authStatus, setAuthStatus] = useState('loading')

  // Controleert de sessie via de backend.
  async function refreshUser() {
    try {
      const currentUser = await authApi.getMe()

      setUser(currentUser)
      setAuthStatus('ready')

      return currentUser
    } catch (error) {
      if (error.status === 401) {
        setUser(null)
        setAuthStatus('ready')
        return null
      }

      setAuthStatus('error')
      throw error
    }
  }

  // Controleer de sessie bij het openen van React.
  useEffect(() => {
    refreshUser().catch(error => {
      console.error('Sessie controleren mislukt:', error)
    })
  }, [])

  // Inloggen en daarna de gebruiker ophalen.
  async function login(credentials) {
    await authApi.login(credentials)
    await refreshUser()
  }

  // Uitloggen en React-state aanpassen.
  async function logout() {
    await authApi.logout()

    setUser(null)
    setAuthStatus('ready')
  }

  // Alleen Editor en Admin mogen beheren.
  const canEdit =
    user?.roles?.some(role =>
      ['Editor', 'Admin'].includes(role)
    ) ?? false

  return (
    <AuthContext.Provider
      value={{
        user,
        authStatus,
        canEdit,
        login,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}