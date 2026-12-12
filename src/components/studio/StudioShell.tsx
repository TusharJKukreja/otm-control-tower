'use client'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { LayoutDashboard, BookOpen, FileText, MessagesSquare, Users, Image, Wrench, LogOut, ShieldCheck, Flag } from 'lucide-react'
const links=[['Overview','/studio',LayoutDashboard],['Interview Q&A','/studio/questions',MessagesSquare],['Blog Studio','/studio/articles',FileText],['Learning Content','/studio/learning-topics',BookOpen],['Community','/studio/discussions',Users],['Report Queue','/studio/reports',Flag],['Media Library','/studio/media',Image],['Tools','/studio/tools',Wrench]] as const
export default function StudioShell({children}:{children:React.ReactNode}){
 const path=usePathname(),router=useRouter(),[ready,setReady]=useState(false),[email,setEmail]=useState('')
 useEffect(()=>{let live=true;const token=localStorage.getItem('otm-studio-token');if(!token){router.replace('/studio/login');return}
 fetch('/api/users/me',{headers:{Authorization:'JWT '+token},credentials:'include'}).then(async r=>{if(!r.ok)throw new Error('auth');const d=await r.json();if(d.user?.role!=='admin')throw new Error('Administrator access required');if(live){setEmail(d.user?.email||'Administrator');setReady(true)}}).catch(()=>{localStorage.removeItem('otm-studio-token');router.replace('/studio/login')})
 return()=>{live=false}},[router])
 if(!ready)return <div className="studio" style={{display:'grid',placeItems:'center'}}>Loading secure workspace…</div>
 return <div className="studio"><aside className="studio-sidebar"><Link href="/" className="studio-brand" style={{color:'inherit',textDecoration:'none'}}><span className="studio-brandmark">OT</span><span><b>OTM CONTROL TOWER</b><small>ADMIN STUDIO</small></span></Link><div><div className="studio-nav-label">WORKSPACE</div><nav className="studio-nav">{links.map(([label,href,Icon])=><Link key={href} href={href} className={path===href||(href!=='/studio'&&path.startsWith(href))?'active':''}><Icon size={16}/>{label}</Link>)}</nav></div><div className="studio-sidebar-foot"><ShieldCheck size={14}/> Secure content workspace<br/>Payload CMS · Neon PostgreSQL</div></aside><main className="studio-main"><header className="studio-topbar"><span>Studio / <b style={{color:'#233a3d'}}>{links.find(x=>x[1]===(path==='/studio' ? '/studio' : '/studio/'+path.split('/')[2]))?.[0]||'Workspace'}</b></span><div style={{display:'flex',alignItems:'center',gap:12}}><span>{email}</span><button className="studio-user" title="Sign out" onClick={()=>{localStorage.removeItem('otm-studio-token');router.replace('/studio/login')}}><LogOut size={14}/></button></div></header>{children}</main></div>
}
