import { apiRequest } from './client'

// Haalt alle blogposts op.
export async function getBlogposts(signal) {
  const response = await fetch('/api/Blogposts', {
    signal,
    credentials: 'same-origin',
  })

  if (!response.ok) {
    throw new Error(
      `Blogposts ophalen mislukt (HTTP ${response.status}).`
    )
  }

  return response.json()
}

// Haalt één blogpost op via het ID.
export async function getBlogpost(id, signal) {
  const response = await fetch(
    `/api/Blogposts/${encodeURIComponent(id)}`,
    {
      signal,
      credentials: 'same-origin',
    }
  )

  if (response.status === 404) {
    return null
  }

  if (!response.ok) {
    throw new Error(
      `Blogpost ophalen mislukt (HTTP ${response.status}).`
    )
  }

  return response.json()
}

// Nieuwe blogpost toevoegen.
export function createBlogpost(data) {
  return apiRequest('/Blogposts', {
    method: 'POST',
    body: data,
  })
}

// Bestaande blogpost wijzigen.
export function updateBlogpost(id, data) {
  return apiRequest(`/Blogposts/${id}`, {
    method: 'PUT',
    body: data,
  })
}

// Blogpost verwijderen.
export function deleteBlogpost(id) {
  return apiRequest(`/Blogposts/${id}`, {
    method: 'DELETE',
  })
}