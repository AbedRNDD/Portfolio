// Algemene functie voor HTTP-verzoeken naar mijn API.

// CSRF-token ophalen bij de backend.
async function getCsrfToken() {
  const response = await fetch('/api/security/csrf', {
    credentials: 'include',
    cache: 'no-store',
  })

  if (!response.ok) {
    throw new Error('CSRF-token kon niet worden opgehaald.')
  }

  const data = await response.json()

  return data.token
}

export async function apiRequest(path, { body, ...options } = {}) {
  const headers = { ...options.headers }
  const method = (options.method || 'GET').toUpperCase()

  if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }

  // Bij verzoeken die gegevens wijzigen is een CSRF-token nodig.
  if (!['GET', 'HEAD', 'OPTIONS', 'TRACE'].includes(method)) {
    headers['X-CSRF-TOKEN'] = await getCsrfToken()
  }

  const response = await fetch(`/api${path}`, {
    ...options,
    headers,
    credentials: 'include',
    ...(body !== undefined
      ? { body: JSON.stringify(body) }
      : {}),
  })

  if (!response.ok) {
    const data = await response.json().catch(() => null)

    // Validatiefouten ophalen uit de backend.
    const validationMessage = data?.errors
      ? Object.values(data.errors).flat().join(' ')
      : null

    const messages = {
      400: 'Controleer je invoer.',
      401: 'Niet ingelogd of onjuiste inloggegevens.',
      403: 'Je hebt onvoldoende rechten.',
      404: 'Niet gevonden.',
    }

    const error = new Error(
      validationMessage ||
      messages[response.status] ||
      `HTTP ${response.status}`
    )

    error.status = response.status

    throw error
  }

  // Bij PUT en DELETE is er geen responsebody.
  if (response.status === 204) {
    return null
  }

  return response.json()
}