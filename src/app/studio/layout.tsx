import type { Metadata } from 'next'
import StudioProvider from '../../components/studio/StudioProvider'
import './studio.css'
export const metadata: Metadata = { title: 'Studio — OTM Control Tower' }
export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return <StudioProvider>{children}</StudioProvider>
}
