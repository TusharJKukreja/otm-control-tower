import type { CollectionConfig } from 'payload'

const isAdmin = (req: any) => (req.user as any)?.role === 'admin'

export const Reports: CollectionConfig = {
  slug: 'reports',
  admin: { useAsTitle: 'reason', defaultColumns: ['discussion', 'reason', 'reporter', 'createdAt'] },
  access: {
    read: ({ req }) => isAdmin(req),
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => isAdmin(req),
    delete: ({ req }) => isAdmin(req),
  },
  fields: [
    { name: 'discussion', type: 'relationship', relationTo: 'discussions', required: true, index: true },
    { name: 'reporter', type: 'relationship', relationTo: 'users', required: true, index: true },
    { name: 'reason', type: 'select', required: true, options: [
      { label: 'Spam or advertising', value: 'spam' },
      { label: 'Harassment or bullying', value: 'harassment' },
      { label: 'Abusive or hateful content', value: 'abuse' },
      { label: 'Inappropriate content', value: 'inappropriate' },
      { label: 'Misinformation', value: 'misinformation' },
      { label: 'Other', value: 'other' },
    ] },
    { name: 'details', type: 'textarea', maxLength: 1000 },
    { name: 'reviewStatus', type: 'select', defaultValue: 'new', options: [
      { label: 'New', value: 'new' }, { label: 'Reviewed', value: 'reviewed' }, { label: 'Dismissed', value: 'dismissed' },
    ] },
  ],
  hooks: {
    beforeChange: [async ({ data, operation, req }) => {
      if (operation !== 'create') return data
      if (!req.user) throw new Error('Sign in to report a community post.')
      data.reporter = req.user.id
      const discussionId = typeof data.discussion === 'object' ? data.discussion?.id : data.discussion
      const existing = await req.payload.find({
        collection: 'reports',
        where: { and: [{ discussion: { equals: discussionId } }, { reporter: { equals: req.user.id } }] },
        limit: 1,
        overrideAccess: true,
      })
      if (existing.totalDocs > 0) throw new Error('You have already reported this post.')
      return data
    }],
    afterChange: [async ({ doc, operation, req }) => {
      if (operation !== 'create') return doc
      const discussionId = typeof doc.discussion === 'object' ? doc.discussion.id : doc.discussion
      const count = await req.payload.find({
        collection: 'reports',
        where: { discussion: { equals: discussionId } },
        limit: 1000,
        depth: 0,
        overrideAccess: true,
      })
      if (count.totalDocs >= 3) {
        await req.payload.update({
          collection: 'discussions',
          id: discussionId,
          data: { status: 'hidden', moderationReason: 'Automatically hidden after reaching 3 unique reports.' },
          overrideAccess: true,
        })
      }
      return doc
    }],
  },
}
