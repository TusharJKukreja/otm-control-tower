'use client'
import { useParams } from 'next/navigation'
import { useList, useUpdate, useNotification } from '@refinedev/core'
import { useState } from 'react'
import StudioShell from '../../../components/studio/StudioShell'

const labels:Record<string,string>={'articles':'Blog Studio','learning-topics':'Learning Content','discussions':'Community','reports':'Community Moderation','media':'Media Library','tools':'Tools','replies':'Community Replies','users':'Members'}
export default function ResourceList(){
 const params=useParams(),resource=String(params.resource||''),label=labels[resource]
 const [busy,setBusy]=useState<string|null>(null)
 const {mutate}=useUpdate()
 const {open}=useNotification()
 const q=useList({resource,pagination:{currentPage:1,pageSize:100},sorters:[{field:'createdAt',order:'desc'}],queryOptions:{enabled:Boolean(label),retry:false}})
 const docs=q.result.data||[]
 const act=(id:string,status:string,review=false)=>{
  setBusy(id)
  mutate({resource:review?'reports':'discussions',id,values:review?{reviewStatus:status}:{status}},{
   onSuccess:()=>{q.query.refetch();open?.({type:'success',message:review?'Report updated':'Community post updated',description:review?'Moderation status saved.':`Post marked ${status}.`})},
   onError:(e)=>open?.({type:'error',message:'Action failed',description:e.message}),
   onSettled:()=>setBusy(null)
  })
 }
 return <StudioShell><div className="studio-content"><div className="studio-eyebrow">CONTENT MANAGEMENT</div><div className="studio-pagehead"><div><h1 className="studio-title">{label||'Workspace'}</h1><p className="studio-subtitle">{resource==='discussions'?'Publish, reject and moderate community posts.':resource==='reports'?'Review reported posts and close reports.':'Manage records stored in your existing Payload collections.'}</p></div>{resource==='discussions'?<a className="studio-btn secondary" href="/studio/reports">Open report queue</a>:resource==='reports'?<a className="studio-btn secondary" href="/studio/discussions">Community posts</a>:null}</div><section className="studio-panel" style={{marginTop:25}}><h2>{label||'Resource'} <span className="studio-pill">{q.result.total??docs.length}</span></h2>{!label?<div className="studio-empty">This resource is not available in Studio.</div>:q.query.isLoading?<div className="studio-empty">Loading…</div>:q.query.isError?<div className="studio-empty">Unable to load records. Verify your administrator account and API access.</div>:docs.length===0?<div className="studio-empty">No records yet.</div>:<table className="studio-table"><thead><tr><th>{resource==='reports'?'Reported post':'Title'}</th><th>{resource==='reports'?'Reason':'Updated'}</th><th>Status</th>{['discussions','reports'].includes(resource)&&<th>Actions</th>}</tr></thead><tbody>{docs.map((d:any)=><tr key={d.id}><td><b>{d.title||d.discussion?.title||d.name||d.email||d.filename||d.id}</b>{resource==='reports'&&<div className="studio-editor-help">Reporter: {d.reporter?.email||d.reporter?.name||'Member'}</div>}</td><td>{resource==='reports'?(d.reason||'—'):(d.updatedAt?new Date(d.updatedAt).toLocaleDateString():'—')}</td><td><span className="studio-pill">{d._status||d.reviewStatus||d.status||'Active'}</span></td>{resource==='discussions'&&<td><div className="studio-actions">{d.status!=='open'&&<button className="studio-action approve" disabled={busy===d.id} onClick={()=>act(d.id,'open')}>Approve & publish</button>}{d.status!=='rejected'&&<button className="studio-action reject" disabled={busy===d.id} onClick={()=>act(d.id,'rejected')}>Reject</button>}{d.status!=='hidden'&&<button className="studio-action neutral" disabled={busy===d.id} onClick={()=>act(d.id,'hidden')}>Hide</button>}</div></td>}{resource==='reports'&&<td><div className="studio-actions"><button className="studio-action approve" disabled={busy===d.id} onClick={()=>act(d.id,'reviewed',true)}>Mark reviewed</button><button className="studio-action neutral" disabled={busy===d.id} onClick={()=>act(d.id,'dismissed',true)}>Dismiss</button>{d.discussion?.id&&<a className="studio-action neutral" href="/studio/discussions">View post</a>}</div></td>}</tr>)}</tbody></table>}</section></div></StudioShell>
}
