import React, { useEffect, useState } from "react";
import axios from "axios";
import SignalCard from "./components/SignalCard";
import Leaderboard from "./components/Leaderboard";
import SettingsBar from "./components/SettingsBar";
import MarketList from "./components/MarketList";
import TradePanel from "./components/TradePanel";
import SizeTool from "./components/SizeTool";

export default function App() {
  const [api, setApi] = useState(process.env.REACT_APP_API_URL || "http://localhost:8000");
  const [health, setHealth] = useState(null);
  const [signals, setSignals] = useState([]);
  const [error, setError] = useState(null);

  const pull = async () => {
    try {
      const h = await axios.get(`${api}/health`);
      setHealth(h.data);
      const s = await axios.get(`${api}/api/signals`);
      setSignals(s.data.signals || []);
      setError(null);
    } catch (e) {
      setError(e.message);
    }
  };

  useEffect(()=> { pull(); const id=setInterval(pull, 8000); return ()=>clearInterval(id); }, [api]);

  return (
    <div style={{maxWidth:1220, width:"100%", padding:24}}>
      <div style={{display:"grid", gridTemplateColumns:"1fr 380px", gap:16}}>
        <div>
          <h1>🐋 WhaleEye v20.3</h1>
          <SettingsBar api={api} setApi={setApi} />
          {error && <p style={{color:"#f87171"}}>Error: {error}</p>}
          {health && <pre style={{background:"#0f172a", padding:12, borderRadius:8}}>{JSON.stringify(health, null, 2)}</pre>}
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))", gap:12, marginTop:12}}>
            {signals.map((s,i)=> <SignalCard key={i} s={s} />)}
          </div>
        </div>
        <div style={{display:"grid", gap:16}}>
          <Leaderboard signals={signals} />
          <MarketList api={api} />
          <SizeTool api={api} />
          <TradePanel api={api} />
        </div>
      </div>
    </div>
  );
}
