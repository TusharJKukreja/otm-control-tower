import type { CollectionConfig } from 'payload'

const isAdmin = (req: any) => (req.user as any)?.role === 'admin'

export const Discussions: CollectionConfig = {
  slug: 'discussions',
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'category', 'status', 'createdAt'] },
  access: {
    read: ({ req }) => isAdmin(req) || req.user ? true : { status: { in: ['open', 'answered'] } },
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => isAdmin(req),
    delete: ({ req }) => isAdmin(req),
  },
  fields: [
    { name: 'title', type: 'text', required: true, maxLength: 160 },
    { name: 'body', type: 'richText', required: true },
    { name: 'category', type: 'text', required: true },
    { name: 'author', type: 'text' },
    { name: 'status', type: 'select', defaultValue: 'open', index: true, options: ['pending', 'open', 'answered', 'locked', 'hidden', 'rejected'].map(x => ({ label: x.charAt(0).toUpperCase() + x.slice(1), value: x })) },
    { name: 'moderationReason', type: 'textarea', admin: { readOnly: true, description: 'System-generated moderation note.' } },
  ],
}
