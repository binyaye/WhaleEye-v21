import { useEffect, useState } from "react";
import axios from "axios";

export default function TradePanel({ api }) {
  const [trades, setTrades] = useState([]);
  const [pair, setPair] = useState("BTC/USDT");
  const [side, setSide] = useState("LONG");
  const [qty, setQty] = useState(0.01);
  const [entry, setEntry] = useState(27500);
  const [stop, setStop] = useState(27000);
  const [tps, setTps] = useState("28000, 28500, 29000");
  const [note, setNote] = useState("");

  const pull = async()=>{
    try{
      const r = await axios.get(`${api}/api/paper/trades`);
      setTrades(r.data.trades || []);
    }catch(e){}
  };
  useEffect(()=>{ pull(); const id=setInterval(pull, 5000); return ()=>clearInterval(id)}, [api]);

  const exec = async()=>{
    const req = {
      pair, side, qty: Number(qty), entry: Number(entry), stop: Number(stop),
      tps: tps.split(",").map(x=>Number(x.trim())).filter(Boolean),
      notes: note, mode: "MARKET"
    };
    await axios.post(`${api}/api/paper/execute`, req);
    pull();
  };

  return (
    <div style={{background:"#0b1328", padding:16, borderRadius:12, border:"1px solid #1a2947"}}>
      <div style={{fontWeight:800, marginBottom:8}}>Paper Trading</div>
      <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:8}}>
        <input value={pair} onChange={e=>setPair(e.target.value)} placeholder="Pair (e.g., BTC/USDT)" />
        <select value={side} onChange={e=>setSide(e.target.value)}>
          <option>LONG</option><option>SHORT</option>
        </select>
        <input type="number" value={qty} onChange={e=>setQty(e.target.value)} placeholder="Qty" />
        <input type="number" value={entry} onChange={e=>setEntry(e.target.value)} placeholder="Entry" />
        <input type="number" value={stop} onChange={e=>setStop(e.target.value)} placeholder="Stop" />
        <input value={tps} onChange={e=>setTps(e.target.value)} placeholder="TPs comma sep" />
      </div>
      <textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="Notes" style={{marginTop:8, width:"100%"}} />
      <div style={{marginTop:8}}>
        <button onClick={exec} style={{padding:"8px 12px", borderRadius:8, background:"#1f4b99", color:"#fff", border:"none"}}>Execute (Paper)</button>
      </div>
      <div style={{marginTop:12}}>
        <div style={{fontWeight:700, marginBottom:6}}>Recent Trades</div>
        <div style={{display:"grid", gap:6}}>
          {trades.map((t)=> (
            <div key={t.id} style={{padding:10, border:"1px solid #1a2947", borderRadius:8}}>
              <div style={{display:"flex", justifyContent:"space-between"}}>
                <b>{t.pair}</b><span>{t.side}</span>
              </div>
              <div style={{fontSize:12, opacity:.85}}>Qty {t.qty} · Entry {t.entry} · SL {t.stop} · TP {t.tps.join(" / ")}</div>
              <div style={{fontSize:12, opacity:.8}}>Status: {t.status} {t.pnl ? `· PnL ${t.pnl}`: ""}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
