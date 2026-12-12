import { buildConfig } from 'payload'
import sharp from 'sharp'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { Articles } from './src/collections/Articles'
import { LearningTopics } from './src/collections/LearningTopics'
import { Questions } from './src/collections/Questions'
import { Discussions } from './src/collections/Discussions'
import { Replies } from './src/collections/Replies'
import { Reports } from './src/collections/Reports'
import { Tools } from './src/collections/Tools'
import { Media } from './src/collections/Media'
import { Users } from './src/collections/Users'

export default buildConfig({
  admin: { user: Users.slug, meta: { titleSuffix: '— OTM Control Tower', title: 'Control Tower Admin' } },
  editor: lexicalEditor(),
  collections: [Users, Media, Articles, LearningTopics, Questions, Discussions, Replies, Reports, Tools],
  db: postgresAdapter({ pool: { connectionString: process.env.DATABASE_URL || '' } }),
  secret: process.env.PAYLOAD_SECRET || 'development-only-change-this-secret-before-deploying',
  typescript: { outputFile: './src/payload-types.ts' },
  serverURL: process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000',
  sharp,
})
