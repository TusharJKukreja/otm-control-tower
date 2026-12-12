import type { CollectionConfig } from 'payload'
const isAdmin = ({ req }: any) => (req.user as any)?.role === 'admin'
export const Media: CollectionConfig = {
  slug: 'media',
  upload: { staticDir: 'media', mimeTypes: ['image/*', 'application/pdf'] },
  access: { read: () => true, create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [{ name: 'alt', type: 'text', required: true }],
}
