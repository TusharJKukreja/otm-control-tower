import { ExternalLink, BookOpen, ShieldCheck } from 'lucide-react'

const modules = [
  'Order Management','Shipment Management','Contract and Rate Management',
  'Business Process Automation','Operational Planning','Financials',
  'Booking and Forwarding','Fleet Management','Cooperative Routing','Sourcing',
  'Transportation Intelligence','Logistics Network Modeling','Classification',
  'Restricted Party Screening',
]
const oracleDocs = 'https://docs.oracle.com/en/cloud/saas/transportation/26c/otmol/index.html'

export default function Learning() {
  return (
    <div className="page-wrap learning-page">
      <div className="page-intro learning-intro">
        <div className="eyebrow">KNOWLEDGE CENTRE / 01</div>
        <h1>OTM Learning</h1>
        <p>Explore Oracle Transportation Management business areas and read the official documentation without leaving the Control Tower.</p>
      </div>
      <div className="learning-reader-layout">
        <aside className="module-list learning-module-list">
          <div className="list-heading">BUSINESS AREAS <span>14</span></div>
          {modules.map((module, index) => (
            <div className="module-list-item" key={module}>
              <span>{String(index + 1).padStart(2, '0')}</span>{module}
            </div>
          ))}
          <p className="module-list-note">Use Oracle's own table of contents in the reader to navigate documentation topics.</p>
        </aside>
        <section className="oracle-reader" aria-label="Oracle official documentation reader">
          <div className="oracle-reader-toolbar">
            <div className="oracle-reader-heading">
              <BookOpen size={17} />
              <div><strong>Oracle Transportation Management</strong><span>Official documentation · Release 26C</span></div>
            </div>
            <a className="reader-open-link" href={oracleDocs} target="_blank" rel="noreferrer">Open in Oracle <ExternalLink size={14}/></a>
          </div>
          <div className="oracle-iframe-wrap">
            <iframe
              className="oracle-doc-frame"
              src={oracleDocs}
              title="Oracle Transportation Management 26C official documentation"
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
            <div className="oracle-frame-fallback">
              <ShieldCheck size={17}/>
              <span>If Oracle does not allow embedded viewing, use <a href={oracleDocs} target="_blank" rel="noreferrer">Open in Oracle</a>.</span>
            </div>
          </div>
          <p className="oracle-reader-footnote">Documentation is hosted and controlled by Oracle. Availability inside this embedded reader depends on Oracle's security and framing policies.</p>
        </section>
      </div>
    </div>
  )
}
