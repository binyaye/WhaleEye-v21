import MiniChart from "./MiniChart";

export default function SignalCard({ s }) {
  const risk = s.score >= 8.5 ? "HIGH" : s.score >= 7.0 ? "MED" : "LOW";
  return (
    <div style={{background:"#0f152a", padding:16, borderRadius:12, border:"1px solid #20304f"}}>
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"baseline"}}>
        <div style={{fontSize:18, fontWeight:800}}>{s.pair}</div>
        <div style={{fontSize:14, opacity:.8}}>{s.side}</div>
      </div>
      <MiniChart pair={s.pair} />
      <div style={{marginTop:6, fontSize:14}}>
        Score: <b>{s.score}</b> · Prob: <b>{Math.round(s.prob*100)}%</b> · Risk: <b>{risk}</b>
      </div>
      <div style={{marginTop:6, fontSize:13, opacity:.9}}>
        Trigger: <b>{s.trigger}</b> · SL: <b>{s.stop}</b> · TP: <b>{(s.tp||[]).join(" / ")}</b>
      </div>
      {s.tags?.length ? (
        <div style={{marginTop:8, display:"flex", gap:6, flexWrap:"wrap"}}>
          {s.tags.map((t, i)=> (
            <span key={i} style={{fontSize:12, padding:"2px 8px", background:"#122041", borderRadius:999}}>{t}</span>
          ))}
        </div>
      ) : null}
    </div>
  );
}
