import type { Metadata } from 'next'
import Link from 'next/link'
import { BookOpen, MessagesSquare, Users, Wrench, LayoutDashboard, Search, ArrowUpRight } from 'lucide-react'
import ThemeToggle from '../../components/ThemeToggle'
import '../../css/site.css'

export const metadata: Metadata = {
  title: 'OTM Control Tower — By Tushar Kukreja',
  description: 'One destination for OTM learning, tools, interviews and community.',
}

const nav = [
  ['Learning', '/learning', BookOpen],
  ['Interview Q&A', '/interviews', MessagesSquare],
  ['Community', '/community', Users],
  ['Tools', '/tools', Wrench],
  ['My Dashboard', '/dashboard', LayoutDashboard],
] as const

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-shell">
      <header className="topbar">
        <Link className="brand" href="/">
          <span className="brand-symbol">OT</span>
          <span><b>OTM CONTROL TOWER</b><small>BY TUSHAR KUKREJA</small></span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          {nav.map(([label, href, Icon]) => (
            <Link key={href} href={href}><Icon size={16} />{label}</Link>
          ))}
        </nav>
        <div className="top-actions">
          <Link className="search-link" href="/learning"><Search size={16} /> Search <kbd>⌘ K</kbd></Link>
          <ThemeToggle />
          <Link className="admin-link" href="/studio">Admin Studio <ArrowUpRight size={14} /></Link>
        </div>
      </header>
      <main>{children}</main>
      <footer className="footer">
        <span>OTM CONTROL TOWER</span>
        <span>Independent learning community · Not affiliated with Oracle</span>
      </footer>
    </div>
  )
}
