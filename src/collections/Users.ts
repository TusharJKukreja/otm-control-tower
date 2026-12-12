import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: { useAsTitle: 'email', defaultColumns: ['email', 'name', 'role', 'createdAt'] },
  access: {
    admin: ({ req }) => (req.user as any)?.role === 'admin',
    create: () => true,
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => (req.user as any)?.role === 'admin',
  },
  hooks: {
    beforeChange: [
      async ({ data, operation, req }) => {
        if (operation === 'create') {
          const existing = await req.payload.find({ collection: 'users', limit: 1, depth: 0, overrideAccess: true })
          data.role = existing.totalDocs === 0 ? 'admin' : 'member'
        }
        return data
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text' },
    {
      name: 'role',
      type: 'select',
      defaultValue: 'member',
      access: {
        create: ({ req }) => (req.user as any)?.role === 'admin',
        update: ({ req }) => (req.user as any)?.role === 'admin',
      },
      options: [{ label: 'Administrator', value: 'admin' }, { label: 'Member', value: 'member' }],
    },
  ],
}
