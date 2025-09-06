export default function SettingsBar({ api, setApi }) {
  return (
    <div style={{display:"flex", gap:8, alignItems:"center", background:"#0b1328", padding:10, borderRadius:12, border:"1px solid #1a2947"}}>
      <span style={{opacity:.8}}>API:</span>
      <input
        value={api}
        onChange={e=>setApi(e.target.value)}
        placeholder="http://localhost:8000"
        style={{flex:1, background:"#0f152a", color:"#e6edf3", border:"1px solid #1a2947", borderRadius:8, padding:"8px 10px"}}
      />
    </div>
  );
}
