import type { CollectionConfig } from 'payload'
const isAdmin = ({ req }: any) => (req.user as any)?.role === 'admin'
export const LearningTopics: CollectionConfig = {
  slug: 'learning-topics',
  admin: { useAsTitle: 'title', defaultColumns: ['title', 'module', 'release'] },
  access: { read: () => true, create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    { name: 'title', type: 'text', required: true },
    { name: 'module', type: 'select', required: true, options: ['Order Management','Shipment Management','Contract and Rate Management','Business Process Automation','Operational Planning','Financials','Booking and Forwarding','Fleet Management','Cooperative Routing','Sourcing','Transportation Intelligence','Logistics Network Modeling','Classification','Restricted Party Screening'].map(x => ({ label: x, value: x })) },
    { name: 'release', type: 'text', defaultValue: '26C' },
    { name: 'oracleUrl', type: 'text', required: true },
    { name: 'summary', type: 'textarea' },
    { name: 'sortOrder', type: 'number', defaultValue: 0 },
  ],
}
