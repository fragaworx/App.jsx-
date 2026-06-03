import { useState } from "react";

const initialDeals = [
  { id: 1, owner: "J. Hartwell Estate", county: "Reeves", state: "TX", type: "Mineral Rights", acres: 320, asking: 85000, offered: 72000, status: "negotiating", monthly: 1200, notes: "Heirs want quick close" },
  { id: 2, owner: "Maria Delgado", county: "Lea", state: "NM", type: "Royalty Interest", acres: 80, asking: 42000, offered: 42000, status: "closed", monthly: 680, notes: "Closed Feb 2026" },
  { id: 3, owner: "Permian Basin LLC", county: "Midland", state: "TX", type: "Override Royalty", acres: 640, asking: 210000, offered: 180000, status: "prospecting", monthly: 3100, notes: "Multiple heirs, complex title" },
  { id: 4, owner: "R. Kowalski", county: "Eddy", state: "NM", type: "Mineral Rights", acres: 160, asking: 55000, offered: 0, status: "prospecting", monthly: 0, notes: "Cold outreach sent" },
];

const statusConfig = {
  prospecting: { color: "#60a5fa", bg: "#0a1a2e", border: "#1e3a5f", label: "Prospecting" },
  negotiating: { color: "#fbbf24", bg: "#2a1e0a", border: "#7c5a0a", label: "Negotiating" },
  closed: { color: "#4ade80", bg: "#0a1e0a", border: "#166534", label: "Closed" },
  "passed-on": { color: "#6b7280", bg: "#1a1a1a", border: "#374151", label: "Passed On" },
};

const interestTypes = ["Mineral Rights", "Royalty Interest", "Override Royalty", "Working Interest", "Leasehold"];
const states = ["TX", "NM", "OK", "CO", "WY", "ND", "LA", "KS"];

export default function MineralTracker() {
  const [deals, setDeals] = useState(initialDeals);
  const [tab, setTab] = useState("pipeline");
  const [selected, setSelected] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [filterStatus, setFilterStatus] = useState("all");
  const [newDeal, setNewDeal] = useState({ owner:"", county:"", state:"TX", type:"Mineral Rights", acres:"", asking:"", offered:"", status:"prospecting", monthly:"", notes:"" });

  const totalMonthly = deals.filter(d=>d.status==="closed").reduce((s,d)=>s+d.monthly,0);
  const totalClosed = deals.filter(d=>d.status==="closed").length;
  const totalAcres = deals.filter(d=>d.status==="closed").reduce((s,d)=>s+d.acres,0);
  const active = deals.filter(d=>d.status==="negotiating").length;
  const filtered = filterStatus==="all" ? deals : deals.filter(d=>d.status===filterStatus);

  const addDeal = () => {
    if (!newDeal.owner || !newDeal.county) return;
    setDeals([...deals, { id:Date.now(), ...newDeal, acres:Number(newDeal.acres)||0, asking:Number(newDeal.asking)||0, offered:Number(newDeal.offered)||0, monthly:Number(newDeal.monthly)||0 }]);
    setNewDeal({ owner:"", county:"", state:"TX", type:"Mineral Rights", acres:"", asking:"", offered:"", status:"prospecting", monthly:"", notes:"" });
    setShowAdd(false);
  };

  const fmt = (n) => n>=1000 ? `$${(n/1000).toFixed(0)}K` : `$${n}`;

  return (
    <div style={{minHeight:"100vh",background:"#08090f",color:"#e0e8ff",fontFamily:"Georgia,serif",maxWidth:480,margin:"0 auto"}}>
      <div style={{background:"linear-gradient(180deg,#0d0f1f,#08090f)",borderBottom:"1px solid #1a1e3a",padding:"20px 20px 16px"}}>
        <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:4}}>
          <div style={{width:44,height:44,background:"linear-gradient(135deg,#1e3a8a,#3b82f6)",borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22}}>⛽</div>
          <div>
            <div style={{fontSize:20,fontWeight:"bold",color:"#f0f4ff"}}>YMC Royalty</div>
            <div style={{fontSize:11,color:"#60a5fa",letterSpacing:"0.15em",textTransform:"uppercase"}}>Mineral Rights Tracker</div>
          </div>
        </div>
      </div>

      <div style={{display:"flex",background:"#0d0f1f",borderBottom:"1px solid #1a1e3a"}}>
        {["pipeline","portfolio"].map(t=>(
          <button key={t} onClick={()=>setTab(t)} style={{padding:"12px 16px",fontSize:12,letterSpacing:"0.08em",textTransform:"uppercase",border:"none",background:"none",color:tab===t?"#60a5fa":"#3a4a6a",borderBottom:tab===t?"2px solid #3b82f6":"2px solid transparent",cursor:"pointer",fontFamily:"Georgia,serif"}}>
            {t==="pipeline"?"📋 Pipeline":"📈 Portfolio"}
          </button>
        ))}
      </div>

      <div style={{padding:16}}>
        {tab==="pipeline" && <>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:20}}>
            <div style={{background:"#0d0f1f",border:"1px solid #60a5fa33",borderRadius:10,padding:"14px 12px"}}>
              <div style={{fontSize:22,fontWeight:"bold",color:"#60a5fa"}}>{deals.length}</div>
              <div style={{fontSize:10,color:"#4a5a7a",marginTop:4,letterSpacing:"0.1em",textTransform:"uppercase"}}>Total Deals</div>
            </div>
            <div style={{background:"#0d0f1f",border:"1px solid #fbbf2433",borderRadius:10,padding:"14px 12px"}}>
              <div style={{fontSize:22,fontWeight:"bold",color:"#fbbf24"}}>{active}</div>
              <div style={{fontSize:10,color:"#4a5a7a",marginTop:4,letterSpacing:"0.1em",textTransform:"uppercase"}}>Negotiating</div>
            </div>
          </div>

          <div style={{display:"flex",gap:8,marginBottom:14,overflowX:"auto",paddingBottom:4}}>
            {["all","prospecting","negotiating","closed","passed-on"].map(f=>(
              <button key={f} onClick={()=>setFilterStatus(f)} style={{padding:"6px 12px",borderRadius:20,border:`1px solid ${filterStatus===f?"#3b82f6":"#1a1e3a"}`,background:filterStatus===f?"#1e3a8a33":"transparent",color:filterStatus===f?"#60a5fa":"#4a5a7a",fontSize:11,cursor:"pointer",whiteSpace:"nowrap"}}>
                {f==="all"?"All":statusConfig[f]?.label}
              </button>
            ))}
          </div>

          <div style={{fontSize:11,letterSpacing:"0.2em",textTransform:"uppercase",color:"#60a5fa",marginBottom:12}}>Deals</div>
          {filtered.map(d=>(
            <div key={d.id} onClick={()=>setSelected(d)} style={{background:statusConfig[d.status].bg,border:`1px solid ${statusConfig[d.status].border}`,borderRadius:10,padding:14,marginBottom:10,cursor:"pointer"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
                <div style={{fontSize:15,fontWeight:"bold",color:"#e0e8ff"}}>{d.owner}</div>
                <span style={{fontSize:10,padding:"3px 8px",borderRadius:20,color:statusConfig[d.status].color,border:`1px solid ${statusConfig[d.status].border}`}}>{statusConfig[d.status].label}</span>
              </div>
              <div style={{fontSize:12,color:"#6a7a9a",marginBottom:6}}>{d.county} Co., {d.state} · {d.type} · {d.acres} acres</div>
              <div style={{display:"flex",gap:14}}>
                <div><div style={{fontSize:10,color:"#4a5a7a",marginBottom:1}}>Asking</div><span style={{color:"#f87171",fontSize:13}}>{fmt(d.asking)}</span></div>
                {d.offered>0 && <div><div style={{fontSize:10,color:"#4a5a7a",marginBottom:1}}>Offered</div><span style={{color:"#60a5fa",fontSize:13}}>{fmt(d.offered)}</span></div>}
                {d.monthly>0 && <div><div style={{fontSize:10,color:"#4a5a7a",marginBottom:1}}>Monthly</div><span style={{color:"#4ade80",fontSize:13}}>{fmt(d.monthly)}/mo</span></div>}
              </div>
            </div>
          ))}
          <button onClick={()=>setShowAdd(true)} style={{width:"100%",padding:13,background:"transparent",border:"1px dashed #1a2a5a",borderRadius:10,color:"#3b82f6",fontSize:13,cursor:"pointer",marginTop:4}}>+ Add Deal</button>
        </>}

        {tab==="portfolio" && <>
          <div style={{fontSize:11,letterSpacing:"0.2em",textTransform:"uppercase",color:"#60a5fa",marginBottom:12}}>Closed Portfolio</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:20}}>
            <div style={{background:"#0d0f1f",border:"1px solid #4ade8033",borderRadius:10,padding:"14px 12px"}}>
              <div style={{fontSize:22,fontWeight:"bold",color:"#4ade80"}}>{totalClosed}</div>
              <div style={{fontSize:10,color:"#4a5a7a",marginTop:4,letterSpacing:"0.1em",textTransform:"uppercase"}}>Acquisitions</div>
            </div>
            <div style={{background:"#0d0f1f",border:"1px solid #4ade8033",borderRadius:10,padding:"14px 12px"}}>
              <div style={{fontSize:22,fontWeight:"bold",color:"#4ade80"}}>{fmt(totalMonthly)}</div>
              <div style={{fontSize:10,color:"#4a5a7a",marginTop:4,letterSpacing:"0.1em",textTransform:"uppercase"}}>Monthly Income</div>
            </div>
            <div style={{background:"#0d0f1f",border:"1px solid #a78bfa33",borderRadius:10,padding:"14px 12px",gridColumn:"span 2"}}>
              <div style={{fontSize:22,fontWeight:"bold",color:"#a78bfa"}}>{totalAcres.toLocaleString()}</div>
              <div style={{fontSize:10,color:"#4a5a7a",marginTop:4,letterSpacing:"0.1em",textTransform:"uppercase"}}>Total Acres</div>
            </div>
          </div>
          {deals.filter(d=>d.status==="closed").map(d=>(
            <div key={d.id} onClick={()=>setSelected(d)} style={{background:statusConfig[d.status].bg,border:`1px solid ${statusConfig[d.status].border}`,borderRadius:10,padding:14,marginBottom:10,cursor:"pointer"}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                <div style={{fontSize:15,fontWeight:"bold",color:"#e0e8ff"}}>{d.owner}</div>
                <span style={{fontSize:10,padding:"3px 8px",borderRadius:20,color:statusConfig[d.status].color,border:`1px solid ${statusConfig[d.status].border}`}}>{statusConfig[d.status].label}</span>
              </div>
              <div style={{fontSize:12,color:"#6a7a9a",marginBottom:6}}>{d.county} Co., {d.state} · {d.acres} acres</div>
              <div style={{display:"flex",gap:14}}>
                <div><div style={{fontSize:10,color:"#4a5a7a",marginBottom:1}}>Paid</div><span style={{color:"#60a5fa",fontSize:13}}>{fmt(d.offered)}</span></div>
                <div><div style={{fontSize:10,color:"#4a5a7a",marginBottom:1}}>Monthly</div><span style={{color:"#4ade80",fontSize:13}}>{fmt(d.monthly)}/mo</span></div>
              </div>
            </div>
          ))}
        </>}
      </div>

      {selected && (
        <div onClick={()=>setSelected(null)} style={{position:"fixed",inset:0,background:"#000000dd",display:"flex",alignItems:"flex-end",zIndex:100}}>
          <div onClick={e=>e.stopPropagation()} style={{background:"#0d0f1f",border:"1px solid #1a2a5a",borderRadius:"16px 16px 0 0",padding:20,width:"100%",maxWidth:480,margin:"0 auto"}}>
            <div style={{fontSize:18,fontWeight:"bold",color:"#f0f4ff",marginBottom:4}}>{selected.owner}</div>
            <div style={{fontSize:12,color:"#4a5a7a",marginBottom:16}}>{selected.county} County, {selected.state} · {selected.type}</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:16}}>
              <div style={{background:"#08090f",border:"1px solid #1a1e3a",borderRadius:8,padding:"12px 10px"}}><div style={{fontSize:18,fontWeight:"bold",color:"#60a5fa"}}>{selected.acres}</div><div style={{fontSize:10,color:"#4a5a7a",marginTop:2,textTransform:"uppercase"}}>Acres</div></div>
              <div style={{background:"#08090f",border:"1px solid #1a1e3a",borderRadius:8,padding:"12px 10px"}}><div style={{fontSize:18,fontWeight:"bold",color:statusConfig[selected.status].color}}>{statusConfig[selected.status].label}</div><div style={{fontSize:10,color:"#4a5a7a",marginTop:2,textTransform:"uppercase"}}>Status</div></div>
              <div style={{background:"#08090f",border:"1px solid #1a1e3a",borderRadius:8,padding:"12px 10px"}}><div style={{fontSize:18,fontWeight:"bold",color:"#f87171"}}>{fmt(selected.asking)}</div><div style={{fontSize:10,color:"#4a5a7a",marginTop:2,textTransform:"uppercase"}}>Asking</div></div>
              <div style={{background:"#08090f",border:"1px solid #1a1e3a",borderRadius:8,padding:"12px 10px"}}><div style={{fontSize:18,fontWeight:"bold",color:"#60a5fa"}}>{selected.offered>0?fmt(selected.offered):"—"}</div><div style={{fontSize:10,color:"#4a5a7a",marginTop:2,textTransform:"uppercase"}}>Offered</div></div>
            </div>
            {selected.notes && <div style={{background:"#08090f",border:"1px solid #1a1e3a",borderRadius:8,padding:12,marginBottom:16,fontSize:13,color:"#8a9aba"}}>📝 {selected.notes}</div>}
            <button onClick={()=>setSelected(null)} style={{width:"100%",padding:12,background:"transparent",border:"1px solid #1a2a5a",borderRadius:8,color:"#4a5a7a",fontSize:14,cursor:"pointer"}}>Close</button>
          </div>
        </div>
      )}

      {showAdd && (
        <div style={{position:"fixed",inset:0,background:"#000000cc",display:"flex",alignItems:"flex-end",zIndex:100}}>
          <div style={{background:"#0d0f1f",border:"1px solid #1a2a5a",borderRadius:"16px 16px 0 0",padding:20,width:"100%",maxWidth:480,margin:"0 auto",maxHeight:"85vh",overflowY:"auto"}}>
            <div style={{fontSize:16,fontWeight:"bold",color:"#f0f4ff",marginBottom:16}}>New Deal</div>
            <input placeholder="Owner Name" value={newDeal.owner} onChange={e=>setNewDeal({...newDeal,owner:e.target.value})} style={{width:"100%",background:"#08090f",border:"1px solid #1a2a5a",borderRadius:8,padding:"10px 12px",color:"#e0e8ff",fontSize:14,marginBottom:14,boxSizing:"border-box",fontFamily:"Georgia,serif"}} />
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              <input placeholder="County" value={newDeal.county} onChange={e=>setNewDeal({...newDeal,county:e.target.value})} style={{width:"100%",background:"#08090f",border:"1px solid #1a2a5a",borderRadius:8,padding:"10px 12px",color:"#e0e8ff",fontSize:14,marginBottom:14,boxSizing:"border-box",fontFamily:"Georgia,serif"}} />
              <select value={newDeal.state} onChange={e=>setNewDeal({...newDeal,state:e.target.value})} style={{width:"100%",background:"#08090f",border:"1px solid #1a2a5a",borderRadius:8,padding:"10px 12px",color:"#e0e8ff",fontSize:14,marginBottom:14,boxSizing:"border-box"}}>
                {states.map(st=><option key={st}>{st}</option>)}
              </select>
            </div>
            <select value={newDeal.type} onChange={e=>setNewDeal({...newDeal,type:e.target.value})} style={{width:"100%",background:"#08090f",border:"1px solid #1a2a5a",borderRadius:8,padding:"10px 12px",color:"#e0e8ff",fontSize:14,marginBottom:14,boxSizing:"border-box"}}>
              {interestTypes.map(t=><option key={t}>{t}</option>)}
            </select>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              <input type="number" placeholder="Acres" value={newDeal.acres} onChange={e=>setNewDeal({...newDeal,acres:e.target.value})} style={{width:"100%",background:"#08090f",border:"1px solid #1a2a5a",borderRadius:8,padding:"10px 12px",color:"#e0e8ff",fontSize:14,marginBottom:14,boxSizing:"border-box"}} />
              <select value={newDeal.status} onChange={e=>setNewDeal({...newDeal,status:e.target.value})} style={{width:"100%",background:"#08090f",border:"1px solid #1a2a5a",borderRadius:8,padding:"10px 12px",color:"#e0e8ff",fontSize:14,marginBottom:14,boxSizing:"border-box"}}>
                {Object.entries(statusConfig).map(([k,v])=><option key={k} value={k}>{v.label}</option>)}
              </select>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              <input type="number" placeholder="Asking $" value={newDeal.asking} onChange={e=>setNewDeal({...newDeal,asking:e.target.value})} style={{width:"100%",background:"#08090f",border:"1px solid #1a2a5a",borderRadius:8,padding:"10px 12px",color:"#e0e8ff",fontSize:14,marginBottom:14,boxSizing:"border-box"}} />
              <input type="number" placeholder="Offered $" value={newDeal.offered} onChange={e=>setNewDeal({...newDeal,offered:e.target.value})} style={{width:"100%",background:"#08090f",border:"1px solid #1a2a5a",borderRadius:8,padding:"10px 12px",color:"#e0e8ff",fontSize:14,marginBottom:14,boxSizing:"border-box"}} />
            </div>
            <input placeholder="Notes" value={newDeal.notes} onChange={e=>setNewDeal({...newDeal,notes:e.target.value})} style={{width:"100%",background:"#08090f",border:"1px solid #1a2a5a",borderRadius:8,padding:"10px 12px",color:"#e0e8ff",fontSize:14,marginBottom:14,boxSizing:"border-box",fontFamily:"Georgia,serif"}} />
            <div style={{display:"flex",gap:10}}>
              <button onClick={()=>setShowAdd(false)} style={{flex:1,padding:12,background:"transparent",border:"1px solid #1a2a5a",borderRadius:8,color:"#4a5a7a",fontSize:14,cursor:"pointer"}}>Cancel</button>
              <button onClick={addDeal} style={{flex:1,padding:12,background:"linear-gradient(135deg,#1e3a8a,#2563eb)",border:"none",borderRadius:8,color:"#f0f4ff",fontSize:14,cursor:"pointer",fontWeight:"bold"}}>Add Deal</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
