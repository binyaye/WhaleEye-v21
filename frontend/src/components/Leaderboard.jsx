export default function Leaderboard({ signals=[] }) {
  const top = [...signals].sort((a,b)=> (b.score - a.score) || (b.prob - a.prob)).slice(0,5);
  return (
    <div style={{background:"#0b1328", padding:16, borderRadius:12, border:"1px solid #1a2947"}}>
      <div style={{fontWeight:800, marginBottom:8}}>Top Picks</div>
      {top.map((s,i)=> (
        <div key={i} style={{display:"grid", gridTemplateColumns:"1fr auto auto", gap:8, padding:"6px 0", borderBottom:"1px dashed #1a2947"}}>
          <span>{s.pair}</span>
          <span>{s.side}</span>
          <span>{s.score} / {Math.round(s.prob*100)}%</span>
        </div>
      ))}
    </div>
  );
}
