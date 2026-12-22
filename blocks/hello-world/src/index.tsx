import '@notionhq/custom-blocks/nds.css'
import '@notionhq/custom-blocks/scrollbars.css'
import { NotionCustomBlock } from '@notionhq/custom-blocks/react'
import React, { useMemo, useState } from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'

type Vendor = { name: string; category: string; contact: string; status: 'Active'|'Reviewing'|'Applied'|'Blocked'; initials: string; color: string }
type Invoice = { id:string; vendor:string; amount:number; due:string; status:'Due'|'Pending' }
const initialVendors:Vendor[] = [
 {name:'Northstar Creative',category:'Marketing',contact:'Maya Chen',status:'Active',initials:'NC',color:'lavender'},
 {name:'Meridian Logistics',category:'Logistics',contact:'Daniel Brooks',status:'Active',initials:'ML',color:'sky'},
 {name:'Atlas Technologies',category:'Software',contact:'Priya Shah',status:'Reviewing',initials:'AT',color:'peach'},
 {name:'Evergreen Supply Co.',category:'Operations',contact:'Jordan Lee',status:'Reviewing',initials:'ES',color:'mint'},
 {name:'Summit Consulting',category:'Professional services',contact:'Alex Rivera',status:'Applied',initials:'SC',color:'sand'},
 {name:'Horizon Partners',category:'Professional services',contact:'Sophie Martin',status:'Blocked',initials:'HP',color:'rose'},
]
const invoices:Invoice[] = [
 {id:'INV-2026-084',vendor:'Northstar Creative',amount:320000,due:'Dec 05, 2026',status:'Due'},
 {id:'INV-2026-081',vendor:'Meridian Logistics',amount:220000,due:'Dec 12, 2026',status:'Due'},
 {id:'INV-2026-076',vendor:'Atlas Technologies',amount:385050,due:'Dec 18, 2026',status:'Pending'},
]
const money=(n:number)=>'$'+n.toLocaleString('en-US')
const iconPaths:Record<string,React.ReactNode>={
 dashboard:<><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
 vendors:<><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-4h6v4M9 9h.01M15 9h.01M9 13h.01M15 13h.01"/></>,
 invoices:<><path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7"/></>,
 documents:<><path d="M4 5.5c3-1.5 5.5-1.2 8 .5 2.5-1.7 5-2 8-.5v13c-3-1.5-5.5-1.2-8 .5-2.5-1.7-5-2-8-.5zM12 6v13"/></>,
 search:<><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
 plus:<path d="M12 5v14M5 12h14"/>,
 arrow:<path d="M5 12h14M14 7l5 5-5 5"/>,
 clock:<><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
 check:<path d="m5 12 4 4L19 6"/>,
 close:<path d="M6 6l12 12M18 6 6 18"/>,
}
function Icon({name,size=18}:{name:string,size?:number}){return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{iconPaths[name]}</svg>}
const statusTheme:Record<string,string>={Active:'green',Reviewing:'yellow',Applied:'blue',Blocked:'red',Due:'orange',Pending:'gray'}
function Tag({label}:{label:string}){return <span className="tag" data-theme={statusTheme[label]||'gray'}>{label}</span>}
function App(){
 const [view,setView]=useState('Dashboard'); const [query,setQuery]=useState(''); const [vendors,setVendors]=useState(initialVendors); const [showAdd,setShowAdd]=useState(false); const [newName,setNewName]=useState(''); const [newCategory,setNewCategory]=useState(''); const [range,setRange]=useState('Last 7 days')
 const matched=useMemo(()=>vendors.filter(v=>`${v.name} ${v.category} ${v.contact} ${v.status}`.toLowerCase().includes(query.toLowerCase())),[vendors,query])
 const matchedInvoices=invoices.filter(i=>`${i.vendor} ${i.id} ${i.status}`.toLowerCase().includes(query.toLowerCase()))
 const counts={Active:vendors.filter(v=>v.status==='Active').length,Reviewing:vendors.filter(v=>v.status==='Reviewing').length,Applied:vendors.filter(v=>v.status==='Applied').length,Blocked:vendors.filter(v=>v.status==='Blocked').length}
 const nav=['Dashboard','Vendors','Invoices','Documents']
 const pageIcon:Record<string,string>={Dashboard:'📋',Vendors:'🏢',Invoices:'🧾',Documents:'📚'}
 function addVendor(e:React.FormEvent){e.preventDefault(); if(!newName.trim()) return; setVendors([...vendors,{name:newName.trim(),category:newCategory.trim()||'Uncategorized',contact:'—',status:'Applied',initials:newName.trim().split(/\s+/).slice(0,2).map(s=>s[0].toUpperCase()).join(''),color:'sky'}]);setNewName('');setNewCategory('');setQuery('');setShowAdd(false);setView('Vendors')}
 const pct=(n:number)=>n/vendors.length*100
 const a=pct(counts.Active), b=a+pct(counts.Reviewing), c=b+pct(counts.Applied)
 const linePts=range==='Last 7 days'?'0,130 80,118 160,125 240,94 320,103 400,64 480,18':'0,140 80,128 160,105 240,116 320,78 400,87 480,24'
 return <div className="shell">
  <aside className="sidebar"><div className="workspace"><span className="ws-icon">B</span><span className="ws-name">BlueChip</span></div><div className="nav-label">Vendor portal</div><nav aria-label="Main navigation">{nav.map(n=><button key={n} className={'nav-item '+(view===n?'active':'')} onClick={()=>{setView(n);setQuery('')}}><Icon name={n.toLowerCase()} size={16}/><span>{n}</span>{n==='Vendors'&&<span className="nav-count">{vendors.length}</span>}</button>)}</nav><div className="sidebar-bottom"><div className="avatar">KT</div><div><div className="who">Kevin Tran</div><div className="muted-sm">Workspace admin</div></div></div></aside>
  <main className="main"><header className="topbar"><div className="breadcrumb">BlueChip <span>/</span> <b>{view}</b></div><div className="top-actions"><label className="search"><Icon name="search" size={14}/><input aria-label="Search vendors and invoices" placeholder="Search vendors…" value={query} onChange={e=>setQuery(e.target.value)}/></label><button className="btn primary" onClick={()=>setShowAdd(true)}><Icon name="plus" size={14}/> Add vendor</button></div></header>
  <div className="content"><div className="page-icon" aria-hidden="true">{pageIcon[view]}</div><h1 className="page-title">{view==='Dashboard'?'Vendor overview':view}</h1><p className="page-desc">{view==='Dashboard'?'Everything you need to keep your partnerships moving.':view==='Vendors'?'Manage your vendor relationships in one place.':view==='Invoices'?'Track invoices and upcoming payments.':'Keep important vendor documents organized.'}</p>
  {view==='Dashboard' && <><section className="stats" aria-label="Key metrics"><Stat title="Total vendors" value={String(vendors.length)} note="Across all categories"/><Stat title="Pending approvals" value={String(counts.Reviewing)} note="Require your attention"/><Stat title="Open invoices" value={money(925050)} note="3 invoices outstanding"/><Stat title="Payment due" value={money(540000)} note="2 upcoming payments" intent="danger"/></section>
  <section className="chart-grid"><div className="section"><div className="section-head"><h2>Vendors by status</h2><button className="btn ghost" onClick={()=>setView('Vendors')}>View all <Icon name="arrow" size={12}/></button></div><div className="status-body"><div className="donut" style={{background:`conic-gradient(var(--green-60) 0 ${a}%, var(--yellow-60) ${a}% ${b}%, var(--blue-60) ${b}% ${c}%, var(--red-60) ${c}% 100%)`}}><div><strong>{vendors.length}</strong><span>vendors</span></div></div><div className="legend">{(['Active','Reviewing','Applied','Blocked'] as const).map(label=><div key={label} className="legend-row"><Tag label={label}/><span className="legend-count">{counts[label]}</span></div>)}</div></div></div>
  <div className="section"><div className="section-head"><h2>Invoice activity</h2><select className="select" aria-label="Invoice activity period" value={range} onChange={e=>setRange(e.target.value)}><option>Last 7 days</option><option>Last 30 days</option></select></div><div className="chart"><div className="chart-labels"><span>$400k</span><span>$300k</span><span>$200k</span><span>$100k</span><span>$0</span></div><div className="chart-plot"><svg viewBox="0 0 480 150" preserveAspectRatio="none" role="img" aria-label={`Invoice activity for ${range}`}>{[0,37.5,75,112.5,149].map(y=><line key={y} x1="0" x2="480" y1={y} y2={y} className="gridline"/>)}<polygon points={`${linePts} 480,150 0,150`} className="area"/><polyline points={linePts} className="line"/></svg><div className="x-labels">{(range==='Last 7 days'?['Nov 25','Nov 26','Nov 27','Nov 28','Nov 29','Nov 30','Dec 1']:['Nov 1','Nov 6','Nov 11','Nov 16','Nov 21','Nov 26','Dec 1']).map(d=><span key={d}>{d}</span>)}</div></div></div></div></section>
  <section className="section"><div className="section-head"><h2>Recent vendors</h2><button className="btn ghost" onClick={()=>setView('Vendors')}>View all vendors <Icon name="arrow" size={12}/></button></div><VendorTable vendors={matched.slice(0,4)}/></section></>}
  {view==='Vendors'&&<section className="section"><div className="section-head"><h2>All vendors <span className="count">{matched.length}</span></h2></div><VendorTable vendors={matched}/></section>}
  {view==='Invoices'&&<section className="section"><div className="section-head"><h2>Open invoices <span className="count">{matchedInvoices.length}</span></h2></div><div className="table-wrap"><table><thead><tr><th>Invoice</th><th>Vendor</th><th className="num">Amount</th><th>Due date</th><th>Status</th></tr></thead><tbody>{matchedInvoices.map(i=><tr key={i.id}><td className="mono">{i.id}</td><td>{i.vendor}</td><td className="num">{money(i.amount)}</td><td className="muted">{i.due}</td><td><Tag label={i.status}/></td></tr>)}</tbody></table>{!matchedInvoices.length&&<p className="empty">No invoices match your search.</p>}</div></section>}
  {view==='Documents'&&<section className="empty-state"><div className="empty-icon"><Icon name="documents" size={22}/></div><h2>Your documents, in one place</h2><p>Contracts, tax forms, and vendor agreements will appear here.</p></section>}
  </div></main>
  {showAdd&&<div className="overlay" onClick={()=>setShowAdd(false)}><form className="modal" onSubmit={addVendor} onClick={e=>e.stopPropagation()}><div className="modal-header"><div><h2>Add a vendor</h2><p>Start a new vendor relationship.</p></div><button type="button" className="icon-button" aria-label="Close" onClick={()=>setShowAdd(false)}><Icon name="close" size={16}/></button></div><label className="prop"><span>Vendor name</span><input autoFocus required value={newName} onChange={e=>setNewName(e.target.value)} placeholder="e.g. Acme Studio"/></label><label className="prop"><span>Category</span><input value={newCategory} onChange={e=>setNewCategory(e.target.value)} placeholder="e.g. Design"/></label><div className="modal-actions"><button className="btn ghost" type="button" onClick={()=>setShowAdd(false)}>Cancel</button><button className="btn primary" type="submit">Add vendor</button></div></form></div>}
 </div>
}
function Stat({title,value,note,intent}:{title:string;value:string;note:string;intent?:string}){return <article className={'stat'+(intent?' intent intent--'+intent:'')}><div className="stat-title">{title}</div><div className="stat-value">{value}</div><div className="stat-note">{note}</div></article>}
function VendorTable({vendors}:{vendors:Vendor[]}){return <div className="table-wrap"><table><thead><tr><th>Vendor</th><th>Category</th><th>Contact</th><th>Status</th></tr></thead><tbody>{vendors.map(v=><tr key={v.name}><td><div className="vendor-cell"><div className="avatar">{v.initials}</div><span className="vendor-name">{v.name}</span></div></td><td className="muted">{v.category}</td><td className="muted">{v.contact}</td><td><Tag label={v.status}/></td></tr>)}</tbody></table>{!vendors.length&&<p className="empty">No vendors match your search.</p>}</div>}
const root=document.getElementById('root'); if(!root) throw new Error('Missing root')
ReactDOM.createRoot(root).render(<NotionCustomBlock><App/></NotionCustomBlock>)
