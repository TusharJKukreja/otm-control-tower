import type { CollectionConfig } from 'payload'

export const Discussions: CollectionConfig = {
  slug: 'discussions',
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'category', 'status', 'createdAt'] },
  access: {
    read: ({ req }) => req.user ? true : { status: { in: ['open', 'answered'] } },
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'title', type: 'text', required: true, maxLength: 160 },
    { name: 'body', type: 'richText', required: true },
    { name: 'category', type: 'text', required: true },
    { name: 'author', type: 'text' },
    { name: 'status', type: 'select', defaultValue: 'pending', options: ['pending', 'open', 'answered', 'locked', 'hidden'].map(x => ({ label: x.charAt(0).toUpperCase() + x.slice(1), value: x })) },
  ],
}
