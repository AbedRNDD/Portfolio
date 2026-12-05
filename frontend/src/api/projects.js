import { apiRequest } from './client'

// Haalt alle projecten op uit mijn ASP.NET Core API.
export async function getProjects(signal) {
  const response = await fetch('/api/Projects', {
    signal,
    credentials: 'same-origin',
  })

  if (!response.ok) {
    throw new Error(`Projecten ophalen mislukt (HTTP ${response.status}).`)
  }

  return response.json()
}

// Haalt één project op via het ID.
export async function getProject(id, signal) {
  const response = await fetch(`/api/Projects/${id}`, {
    signal,
    credentials: 'same-origin',
  })

  // Het project bestaat niet.
  if (response.status === 404) {
    return null
  }

  if (!response.ok) {
    throw new Error(`Project ophalen mislukt (HTTP ${response.status}).`)
  }

  return response.json()
}

// Nieuw project toevoegen via de API.
export function createProject(data) {
  return apiRequest('/Projects', {
    method: 'POST',
    body: data,
  })
}

// Bestaand project wijzigen.
export function updateProject(id, data) {
  return apiRequest(`/Projects/${id}`, {
    method: 'PUT',
    body: data,
  })
}

// Project verwijderen.
export function deleteProject(id) {
  return apiRequest(`/Projects/${id}`, {
    method: 'DELETE',
  })
}