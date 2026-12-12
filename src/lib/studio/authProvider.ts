import type { AuthProvider } from '@refinedev/core'

const authProvider: AuthProvider = {
  login: async ({ email, password }) => {
    const response = await fetch('/api/users/login', {
      method: 'POST', credentials: 'include', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    const data = await response.json().catch(() => ({}))
    if (!response.ok || !data.token) return { success: false, error: { name: 'LoginError', message: data.errors?.[0]?.message || 'Unable to sign in.' } }
    localStorage.setItem('otm-studio-token', data.token)
    return { success: true, redirectTo: '/studio' }
  },
  logout: async () => {
    localStorage.removeItem('otm-studio-token')
    await fetch('/api/users/logout', { method: 'POST', credentials: 'include', headers: { Authorization: `JWT ${localStorage.getItem('otm-studio-token') || ''}` } }).catch(() => undefined)
    return { success: true, redirectTo: '/studio/login' }
  },
  check: async () => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('otm-studio-token') : null
    if (!token) return { authenticated: false, redirectTo: '/studio/login' }
    const response = await fetch('/api/users/me', { credentials: 'include', headers: { Authorization: `JWT ${token}` } })
    if (!response.ok) {
      localStorage.removeItem('otm-studio-token')
      return { authenticated: false, redirectTo: '/studio/login' }
    }
    return { authenticated: true }
  },
  getIdentity: async () => {
    const token = localStorage.getItem('otm-studio-token')
    const response = await fetch('/api/users/me', { credentials: 'include', headers: { Authorization: `JWT ${token || ''}` } })
    if (!response.ok) return null
    const data = await response.json()
    return { id: data.user?.id, name: data.user?.name || data.user?.email, email: data.user?.email }
  },
  onError: async (error) => ({ error }),
}
export default authProvider
