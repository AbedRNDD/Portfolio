import { apiRequest } from './client'

// Nieuwe gebruiker registreren.
export function register(data) {
  return apiRequest('/Auth/register', {
    method: 'POST',
    body: data,
  })
}

// Inloggen met e-mailadres en wachtwoord.
export function login(data) {
  return apiRequest('/Auth/login', {
    method: 'POST',
    body: data,
  })
}

// Huidige ingelogde gebruiker ophalen.
export function getMe() {
  return apiRequest('/Auth/me')
}

// Uitloggen.
export function logout() {
  return apiRequest('/Auth/logout', {
    method: 'POST',
  })
}