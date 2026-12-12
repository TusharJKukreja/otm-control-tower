import type { CollectionConfig } from 'payload'

export const Questions: CollectionConfig = {
  slug: 'questions',
  admin: { useAsTitle: 'question', defaultColumns: ['question', 'category', 'difficulty', '_status', 'updatedAt'] },
  versions: { drafts: true, maxPerDoc: 30 },
  access: {
    read: ({ req }) => (req.user as any)?.role === 'admin' ? true : { _status: { equals: 'published' } },
    create: ({ req }) => (req.user as any)?.role === 'admin',
    update: ({ req }) => (req.user as any)?.role === 'admin',
    delete: ({ req }) => (req.user as any)?.role === 'admin',
  },
  fields: [
    { name: 'question', type: 'text', required: true },
    { name: 'slug', type: 'text', unique: true },
    { name: 'category', type: 'text' },
    { name: 'difficulty', type: 'select', options: ['Beginner', 'Intermediate', 'Advanced'].map(x => ({ label: x, value: x })) },
    { name: 'answer', type: 'richText', required: true },
    { name: 'tags', type: 'text', hasMany: true },
  ],
}
