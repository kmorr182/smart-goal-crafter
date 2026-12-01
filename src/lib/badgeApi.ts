import type { Badge } from '../types/badge'

const API_URL = import.meta.env.VITE_API_URL ?? ''

export async function fetchBadges(accessToken: string): Promise<Badge[]> {
  const response = await fetch(`${API_URL}/api/badges`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  })
  if (!response.ok) {
    const body = await response.json().catch(() => null)
    throw new Error(body?.error || `Request failed (${response.status})`)
  }
  return response.json()
}
