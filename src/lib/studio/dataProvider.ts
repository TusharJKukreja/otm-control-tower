import type { DataProvider } from '@refinedev/core'

const API = '/api'
function authHeaders() {
  if (typeof window === 'undefined') return {}
  const token = localStorage.getItem('otm-studio-token')
  return token ? { Authorization: `JWT ${token}` } : {}
}
async function request(path: string, init: RequestInit = {}) {
  const response = await fetch(`${API}/${path}`, {
    ...init,
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...authHeaders(), ...(init.headers || {}) },
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.errors?.[0]?.message || data.message || `Request failed (${response.status})`)
  return data
}
const provider: DataProvider = {
  getApiUrl: () => API,
  getList: async ({ resource, pagination, sorters, filters }) => {
    const page = pagination?.currentPage || 1
    const limit = pagination?.pageSize || 20
    const params = new URLSearchParams({ page: String(page), limit: String(limit), depth: '1' })
    if (sorters?.[0]) params.set('sort', `${sorters[0].order === 'desc' ? '-' : ''}${sorters[0].field}`)
    for (const filter of filters || []) {
      if ('field' in filter && 'value' in filter && filter.value !== undefined && filter.value !== '') {
        params.set(`where[${filter.field}][equals]`, String(filter.value))
      }
    }
    const result = await request(`${resource}?${params.toString()}`)
    return { data: result.docs || [], total: result.totalDocs || 0 }
  },
  getOne: async ({ resource, id }) => ({ data: await request(`${resource}/${id}?depth=1`) }),
  create: async ({ resource, variables }) => ({ data: await request(resource, { method: 'POST', body: JSON.stringify(variables) }) }),
  update: async ({ resource, id, variables }) => ({ data: await request(`${resource}/${id}`, { method: 'PATCH', body: JSON.stringify(variables) }) }),
  deleteOne: async ({ resource, id }) => ({ data: await request(`${resource}/${id}`, { method: 'DELETE' }) }),
  getMany: async ({ resource, ids }) => {
    const result = await request(`${resource}?where[id][in]=${ids.join(',')}&limit=${ids.length}`)
    return { data: result.docs || [] }
  },
  createMany: async ({ resource, variables }) => ({ data: await Promise.all(variables.map((v) => request(resource, { method: 'POST', body: JSON.stringify(v) }))) }),
  updateMany: async ({ resource, ids, variables }) => ({ data: await Promise.all(ids.map((id) => request(`${resource}/${id}`, { method: 'PATCH', body: JSON.stringify(variables) }))) }),
  deleteMany: async ({ resource, ids }) => ({ data: await Promise.all(ids.map((id) => request(`${resource}/${id}`, { method: 'DELETE' }))) }),
}
export default provider
