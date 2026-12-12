'use client'

import { useState } from 'react'
import { LogIn, Plus, X, Send, UserPlus, LockKeyhole } from 'lucide-react'

const categories = ['Order Management','Shipment Management','Contract & Rate Management','Automation Agents','Integrations','Technical & SQL','Cloud & Migration','General OTM']

export default function CommunityComposer() {
  const [open, setOpen] = useState(false)
  const [mode, setMode] = useState<'login'|'signup'>('login')
  const [user, setUser] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState(categories[0])
  const [body, setBody] = useState('')
  const [authenticated, setAuthenticated] = useState(false)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')

  async function authenticate(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true); setMessage('')
    try {
      if (mode === 'signup') {
        const created = await fetch('/api/users', { method:'POST', headers:{'Content-Type':'application/json'}, credentials:'same-origin', body:JSON.stringify({ email, password, name, role:'member' }) })
        if (!created.ok) { const data=await created.json().catch(()=>({})); throw new Error(data.errors?.[0]?.message || data.message || 'Could not create your account.') }
      }
      const response = await fetch('/api/users/login', { method:'POST', headers:{'Content-Type':'application/json'}, credentials:'same-origin', body:JSON.stringify({ email, password }) })
      const data = await response.json()
      if (!response.ok || !data.token) throw new Error(data.errors?.[0]?.message || data.message || 'Sign-in failed.')
      setAuthenticated(true); setUser(data.user?.name || data.user?.email || email); setMessage('You are signed in. Write your discussion below.')
    } catch (err) { setMessage(err instanceof Error ? err.message : 'Something went wrong.') }
    finally { setBusy(false) }
  }

  async function submitPost(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true); setMessage('')
    const lexicalBody = { root: { type:'root', version:1, direction:'ltr', format:'', indent:0, children: body.split('\n').filter(Boolean).map(line=>({ type:'paragraph', version:1, direction:'ltr', format:'', indent:0, textFormat:0, textStyle:'', children:[{ type:'text', version:1, text:line, detail:0, format:0, mode:'normal', style:'' }] })) } }
    try {
      const response = await fetch('/api/discussions', { method:'POST', headers:{'Content-Type':'application/json'}, credentials:'same-origin', body:JSON.stringify({ title, category, body:lexicalBody, author:user, status:'pending' }) })
      const data = await response.json()
      if (!response.ok) throw new Error(data.errors?.[0]?.message || data.message || 'Could not submit your discussion.')
      setMessage('Your discussion has been submitted for moderator review. It will appear after approval.')
      setTitle(''); setBody('')
    } catch (err) { setMessage(err instanceof Error ? err.message : 'Something went wrong.') }
    finally { setBusy(false) }
  }

  return <>
    <button className="community-new-post" onClick={()=>{setOpen(true);setMessage('')}}><Plus size={16}/> New Discussion</button>
    {open && <div className="community-modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setOpen(false)}}>
      <section className="community-modal" role="dialog" aria-modal="true" aria-labelledby="community-modal-title">
        <div className="community-modal-head"><div><span className="eyebrow">COMMUNITY EXCHANGE</span><h2 id="community-modal-title">{authenticated?'Start a discussion':'Join the conversation'}</h2></div><button className="community-modal-close" onClick={()=>setOpen(false)} aria-label="Close"><X size={19}/></button></div>
        {!authenticated ? <form onSubmit={authenticate} className="community-form">
          <div className="community-auth-switch"><button type="button" className={mode==='login'?'active':''} onClick={()=>setMode('login')}><LogIn size={14}/> Sign in</button><button type="button" className={mode==='signup'?'active':''} onClick={()=>setMode('signup')}><UserPlus size={14}/> Create account</button></div>
          {mode==='signup' && <label>Your name<input required value={name} onChange={e=>setName(e.target.value)} placeholder="Your display name"/></label>}
          <label>Email address<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label>
          <label>Password<input required type="password" minLength={8} value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 8 characters"/></label>
          <button className="primary-button community-submit" disabled={busy}>{busy?'Please wait…':mode==='login'?'Sign in':'Create account'} <LogIn size={15}/></button>
        </form> : <form onSubmit={submitPost} className="community-form">
          <div className="community-signed-in"><LockKeyhole size={14}/> Posting as {user}</div>
          <label>Discussion title<input required maxLength={160} value={title} onChange={e=>setTitle(e.target.value)} placeholder="What would you like to discuss?"/></label>
          <label>Topic<select value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
          <label>Details<textarea required minLength={10} rows={7} value={body} onChange={e=>setBody(e.target.value)} placeholder="Describe the scenario, what you tried, and what help you need…"/></label>
          <p className="community-form-hint">Posts are reviewed by a moderator before they become public. Do not include passwords, credentials or confidential customer information.</p>
          <button className="primary-button community-submit" disabled={busy||!title.trim()||!body.trim()}>{busy?'Submitting…':'Submit for review'} <Send size={15}/></button>
        </form>}
        {message && <p className="community-form-message" role="status">{message}</p>}
      </section>
    </div>}
  </>
}
