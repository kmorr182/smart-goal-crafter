import type { CardShare } from '../types/cardShare'
import type { BingoCard } from '../types/bingoCard'
import { createShareRequest, deleteShareRequest, fetchMyShares, fetchSharedWithMe, fetchSharedCard } from './shareApi'

export async function shareCard(accessToken: string, recipientHandle: string): Promise<void> {
  return createShareRequest(accessToken, recipientHandle)
}

export async function unshareCard(accessToken: string, recipientHandle: string): Promise<void> {
  return deleteShareRequest(accessToken, recipientHandle)
}

export async function getMyShares(accessToken: string): Promise<CardShare[]> {
  return fetchMyShares(accessToken)
}

export async function getSharedWithMe(accessToken: string): Promise<CardShare[]> {
  return fetchSharedWithMe(accessToken)
}

export async function getSharedCard(accessToken: string, ownerId: string): Promise<BingoCard> {
  return fetchSharedCard(accessToken, ownerId)
}
