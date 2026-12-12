import type { CollectionConfig } from 'payload'
export const Users: CollectionConfig = {
  slug: 'users', auth: true, admin: { useAsTitle: 'email', defaultColumns: ['email','role','createdAt'] },
  access: { admin: ({ req }) => (req.user as any)?.role === 'admin', create: ({ req }) => Boolean(req.user), read: ({ req }) => Boolean(req.user), update: ({ req }) => Boolean(req.user), delete: ({ req }) => (req.user as any)?.role === 'admin' },
  fields: [{ name: 'name', type: 'text' }, { name: 'role', type: 'select', defaultValue: 'admin', options: [{ label: 'Administrator', value: 'admin' }, { label: 'Member', value: 'member' }] }],
}
