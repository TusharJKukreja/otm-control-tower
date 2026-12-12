'use client'
import Link from 'next/link'
import { useList } from '@refinedev/core'
import StudioShell from '../../components/studio/StudioShell'
const cards=[['Interview Q&A','questions','/studio/questions'],['Articles','articles','/studio/articles'],['Learning topics','learning-topics','/studio/learning-topics'],['Discussions','discussions','/studio/discussions']]
export default function StudioHome(){
 return <StudioShell><div className="studio-content"><div className="studio-eyebrow">CONTROL TOWER / OVERVIEW</div><h1 className="studio-title">Good to see you.</h1><p className="studio-subtitle">Your publishing and community workspace at a glance.</p><div className="studio-stats">{cards.map(([label,resource,href])=><Stat key={resource} label={label} resource={resource} href={href}/>)}</div><section className="studio-panel"><h2>Content workspace</h2><p className="studio-subtitle">Manage the knowledge and conversations published across OTM Control Tower.</p><div style={{display:'flex',gap:10,flexWrap:'wrap',marginTop:20}}>{cards.map(([label,,href])=><Link className="studio-btn secondary" href={href} key={href}>{label} →</Link>)}</div></section></div></StudioShell>
}
function Stat({label,resource,href}:{label:string;resource:string;href:string}){const q=useList({resource,pagination:{currentPage:1,pageSize:1},queryOptions:{retry:false}});return <Link href={href} className="studio-stat" style={{textDecoration:'none',color:'inherit'}}><span>{label}</span><strong>{q.query.isLoading?'—':q.query.isError?'!':q.result.total??q.result.data?.length??0}</strong><span>Manage content →</span></Link>}
