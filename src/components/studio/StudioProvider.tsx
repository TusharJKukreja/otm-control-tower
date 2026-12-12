'use client'
import { Refine } from '@refinedev/core'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import dataProvider from '../../lib/studio/dataProvider'
import authProvider from '../../lib/studio/authProvider'

const resources = [
  { name: 'articles', label: 'Blog Studio' },
  { name: 'learning-topics', label: 'Learning Content' },
  { name: 'questions', label: 'Interview Q&A' },
  { name: 'discussions', label: 'Community' },
  { name: 'reports', label: 'Community Moderation' },
  { name: 'replies', label: 'Replies' },
  { name: 'users', label: 'Members' },
  { name: 'media', label: 'Media Library' },
  { name: 'tools', label: 'Tools' },
]
export default function StudioProvider({ children }: { children: React.ReactNode }) {
  const [client] = useState(() => new QueryClient())
  return <QueryClientProvider client={client}>
    <Refine dataProvider={dataProvider} authProvider={authProvider} resources={resources.map(r => ({ name: r.name, meta: { label: r.label } }))} options={{ disableTelemetry: true, warnWhenUnsavedChanges: true }}>
      {children}
    </Refine>
  </QueryClientProvider>
}
