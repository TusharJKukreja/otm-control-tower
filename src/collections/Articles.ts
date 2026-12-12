import type { CollectionConfig } from 'payload'
const isAdmin = ({ req }: any) => (req.user as any)?.role === 'admin'
export const Articles: CollectionConfig = {
  slug: 'articles',
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'category', '_status', 'publishedAt'] },
  versions: { drafts: true, maxPerDoc: 30 },
  access: { read: ({ req }) => isAdmin({req}) ? true : { _status: { equals: 'published' } }, create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'slug', type: 'text', required: true, unique: true, index: true },
    { name: 'excerpt', type: 'textarea' },
    { name: 'category', type: 'select', options: ['Fundamentals','Order Management','Shipment Management','Contract & Rate Management','Automation Agents','Integrations','SQL & BI Publisher','Cloud & Migration','Troubleshooting'].map(x => ({ label: x, value: x })) },
    { name: 'coverImage', type: 'upload', relationTo: 'media' },
    { name: 'content', type: 'richText', required: true },
    { name: 'authorName', type: 'text', defaultValue: 'Tushar Kukreja' },
    { name: 'publishedAt', type: 'date' },
    { name: 'seoTitle', type: 'text' },
    { name: 'seoDescription', type: 'textarea' },
  ],
}
