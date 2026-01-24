const API_URL = import.meta.env.VITE_API_URL || ''

async function jsonFecth(path, { method = 'GET', body, headers, ...rest } = {}) {
  const res = await fetch(API_URL + path, {
    method,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(headers || {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    ...rest,
  })

  const isJson = (res.headers.get('content-type') || '').includes('application/json')
  const data = isJson ? await res.json().catch(() => ({})) : null

  if (!res.ok) {
    const msg = data?.error || data?.message || `HTTP ${res.status}`
    throw new Error(msg)
  }
  return data
}

export const api = {
  me: () => jsonFecth('/auth/me'),
  login: (email, password) =>
    jsonFecth('/auth/login', { method: 'POST', body: { email, password } }),
  logout: () => jsonFecth('/auth/logout', { method: 'POST' }),
  register: (email, password, displayName) =>
    jsonFecth('/auth/register', { method: 'POST', body: { email, password, displayName } }),
}
