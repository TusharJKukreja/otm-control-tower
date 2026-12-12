import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'OTM Control Tower', description: 'One destination for OTM learning, tools, interviews and community.' }
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html> }
