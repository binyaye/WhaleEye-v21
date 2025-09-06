import { useEffect, useState } from "react";
import axios from "axios";

export default function MarketList({ api }) {
  const [rows, setRows] = useState([]);
  useEffect(()=>{
    axios.get(`${api}/api/exchanges`).then(r=> setRows(r.data.markets || []));
  }, [api]);
  return (
    <div style={{background:"#0b1328", padding:16, borderRadius:12, border:"1px solid #1a2947"}}>
      <div style={{fontWeight:800, marginBottom:8}}>Markets</div>
      <div style={{display:"grid", gap:6, maxHeight:300, overflow:"auto"}}>
        {rows.map((r,i)=> (
          <div key={i} style={{display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8, fontSize:13}}>
            <span>{r.exchange}</span>
            <span>{r.symbol}</span>
            <span>{r.type}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
