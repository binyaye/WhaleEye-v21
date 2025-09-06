import { useEffect, useRef } from "react";

function pseudoPrice(seed=1, n=60){
  let x = 100 + (seed % 50);
  const out = [];
  for(let i=0;i<n;i++){
    const drift = (i/200);
    const noise = (Math.sin((seed+i)/7) + Math.cos((seed+i)/11)) * 0.4;
    x = x + drift + noise;
    out.push(x);
  }
  return out;
}

export default function MiniChart({ pair }){
  const ref = useRef(null);
  useEffect(()=>{
    const cvs = ref.current;
    if(!cvs) return;
    const ctx = cvs.getContext("2d");
    const w = cvs.width, h=cvs.height;
    ctx.clearRect(0,0,w,h);
    const seed = pair.split("").reduce((a,c)=>a+c.charCodeAt(0),0);
    const data = pseudoPrice(seed, 60);
    const min = Math.min(...data), max = Math.max(...data);
    const scaleX = w/(data.length-1), scaleY = (h-6)/(max-min || 1);
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = "#8ab4f8";
    ctx.beginPath();
    data.forEach((v,i)=>{
      const x=i*scaleX, y=h-3-(v-min)*scaleY;
      if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
    });
    ctx.stroke();
  }, [pair]);

  return <canvas ref={ref} width={180} height={50} style={{width:180, height:50}} />;
}
