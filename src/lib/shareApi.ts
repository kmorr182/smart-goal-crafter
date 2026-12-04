import type { CardShare } from '../types/cardShare'
import type { BingoCard } from '../types/bingoCard'

const API_URL = import.meta.env.VITE_API_URL ?? ''

async function parseErrorBody(response: Response): Promise<never> {
  const body = await response.json().catch(() => null)
  throw new Error(body?.error || `Request failed (${response.status})`)
}

export async function createShareRequest(accessToken: string, recipientHandle: string): Promise<void> {
  const response = await fetch(`${API_URL}/api/bingo-card/shares`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${accessToken}` },
    body: JSON.stringify({ recipientHandle }),
  })
  if (!response.ok) return parseErrorBody(response)
}

export async function deleteShareRequest(accessToken: string, recipientHandle: string): Promise<void> {
  const response = await fetch(`${API_URL}/api/bingo-card/shares`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${accessToken}` },
    body: JSON.stringify({ recipientHandle }),
  })
  if (!response.ok) return parseErrorBody(response)
}

export async function fetchMyShares(accessToken: string): Promise<CardShare[]> {
  const response = await fetch(`${API_URL}/api/bingo-card/shares`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  })
  if (!response.ok) return parseErrorBody(response)
  return response.json()
}

export async function fetchSharedWithMe(accessToken: string): Promise<CardShare[]> {
  const response = await fetch(`${API_URL}/api/shared-with-me`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  })
  if (!response.ok) return parseErrorBody(response)
  return response.json()
}

export async function fetchSharedCard(accessToken: string, ownerId: string): Promise<BingoCard> {
  const response = await fetch(`${API_URL}/api/shared-card?ownerId=${encodeURIComponent(ownerId)}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  })
  if (!response.ok) return parseErrorBody(response)
  return response.json()
}
