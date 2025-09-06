import { useState } from "react";
import axios from "axios";

export default function SizeTool({ api }) {
  const [eq, setEq] = useState(2000);
  const [entry, setEntry] = useState(27500);
  const [stop, setStop] = useState(27000);
  const [out, setOut] = useState(null);

  const go = async()=>{
    const r = await axios.post(`${api}/api/position-size`, {account_equity: Number(eq), entry: Number(entry), stop: Number(stop)});
    setOut(r.data);
  };

  return (
    <div style={{background:"#0b1328", padding:16, borderRadius:12, border:"1px solid #1a2947"}}>
      <div style={{fontWeight:800, marginBottom:8}}>Position Size</div>
      <div style={{display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8}}>
        <input value={eq} onChange={e=>setEq(e.target.value)} placeholder="Equity" />
        <input value={entry} onChange={e=>setEntry(e.target.value)} placeholder="Entry" />
        <input value={stop} onChange={e=>setStop(e.target.value)} placeholder="Stop" />
      </div>
      <button onClick={go} style={{marginTop:8, padding:"8px 12px", borderRadius:8, background:"#1f4b99", color:"#fff", border:"none"}}>Calculate</button>
      {out && <pre style={{marginTop:8, background:"#0f172a", padding:10, borderRadius:8}}>{JSON.stringify(out, null, 2)}</pre>}
    </div>
  );
}
