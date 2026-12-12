import type { CollectionConfig } from 'payload'
const isAdmin = ({ req }: any) => (req.user as any)?.role === 'admin'
export const Tools: CollectionConfig = {
  slug: 'tools',
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'url', 'sortOrder'] },
  access: { read: () => true, create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'description', type: 'textarea' },
    { name: 'url', type: 'text', required: true },
    { name: 'icon', type: 'text' },
    { name: 'sortOrder', type: 'number', defaultValue: 0 },
  ],
}
