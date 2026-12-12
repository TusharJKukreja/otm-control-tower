import { Users, MessageCircle, BookOpen, ShieldCheck, Lightbulb } from 'lucide-react'
import CommunityComposer from '../../../components/CommunityComposer'

async function getDiscussions() {
  try {
    const base = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
    const r = await fetch(`${base}/api/discussions?where[status][in]=open,answered&limit=30&sort=-createdAt`, { cache: 'no-store' })
    if (!r.ok) return []
    return (await r.json()).docs || []
  } catch { return [] }
}

const topics = ['Order Management', 'Shipment Management', 'Rates & Contracts', 'Automation Agents', 'Integrations', 'Technical & SQL']

export default async function Community() {
  const discussions = await getDiscussions()
  return (
    <div className="page-wrap community-page">
      <div className="community-heading">
        <div className="page-intro">
          <div className="eyebrow">OTM COMMUNITY / KNOWLEDGE SHARING</div>
          <h1>Good questions move us forward.</h1>
          <p>Connect with OTM practitioners, compare approaches and share what you have learned in real projects.</p>
        </div>
        <div className="community-heading-actions"><div className="community-mark"><Users size={27} /><span>COMMUNITY<br />EXCHANGE</span></div><CommunityComposer /></div>
      </div>
      <div className="community-layout">
        <section className="community-main">
          <div className="community-section-head">
            <div><span className="eyebrow">DISCUSSIONS</span><h2>Latest conversations</h2></div>
            <span className="community-count">{discussions.length} {discussions.length === 1 ? 'discussion' : 'discussions'}</span>
          </div>
          {discussions.length ? <div className="question-list community-discussion-list">
            {discussions.map((d: any) => <article key={d.id}>
              <span className="eyebrow">{d.category || 'DISCUSSION'} · {d.status}</span>
              <h3>{d.title}</h3>
              <p>{typeof d.body === 'string' ? d.body : 'Open this discussion to read the full details.'}</p>
              <span className="muted">{d.author || 'Community member'} · {d.createdAt ? new Date(d.createdAt).toLocaleDateString() : ''}</span>
            </article>)}
          </div> : <div className="community-empty">
            <div className="empty-icon"><MessageCircle size={24} /></div>
            <span className="eyebrow">A NEW SPACE TO SHARE KNOWLEDGE</span>
            <h2>The first conversation starts with you.</h2>
            <p>There are no published discussions yet. Start a useful OTM conversation and help build this community.</p>
            <div className="empty-note"><ShieldCheck size={17} /><span>New discussions are reviewed by a moderator before they appear publicly.</span></div>
            <div className="community-empty-action"><CommunityComposer /></div>
          </div>}
        </section>
        <aside className="community-sidebar">
          <section className="community-side-panel">
            <div className="side-panel-title"><BookOpen size={17} /><h3>Explore topics</h3></div>
            <p>Browse the areas OTM practitioners work with every day.</p>
            <ul className="topic-list">{topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
          </section>
          <section className="community-side-panel community-guidelines">
            <div className="side-panel-title"><Lightbulb size={17} /><h3>Make it useful</h3></div>
            <p>Share the context, explain what you tried, and include relevant error messages or configuration details. Never post credentials or confidential customer data.</p>
          </section>
        </aside>
      </div>
    </div>
  )
}
