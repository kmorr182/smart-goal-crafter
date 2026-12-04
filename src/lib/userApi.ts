const API_URL = import.meta.env.VITE_API_URL ?? ''

async function parseErrorBody(response: Response): Promise<never> {
  const body = await response.json().catch(() => null)
  throw new Error(body?.error || `Request failed (${response.status})`)
}

export async function setMyHandle(accessToken: string, handle: string): Promise<string> {
  const response = await fetch(`${API_URL}/api/users/handle`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${accessToken}` },
    body: JSON.stringify({ handle }),
  })
  if (!response.ok) return parseErrorBody(response)
  const body = await response.json()
  return body.handle
}

export async function getMyHandle(accessToken: string): Promise<string | null> {
  const response = await fetch(`${API_URL}/api/users/handle`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  })
  if (!response.ok) return parseErrorBody(response)
  const body = await response.json()
  return body.handle
}

export async function lookupHandle(accessToken: string, handle: string): Promise<boolean> {
  const response = await fetch(`${API_URL}/api/users/lookup?handle=${encodeURIComponent(handle)}`, {
    headers: { Authorization: `Bearer ${accessToken}` },
  })
  if (!response.ok) return parseErrorBody(response)
  const body = await response.json()
  return body.exists
}
