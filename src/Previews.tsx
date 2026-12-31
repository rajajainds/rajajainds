import { useEffect, useState } from "react";

function useTick(ms: number) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setN(99);
    const t = setInterval(() => setN((v) => v + 1), ms);
    return () => clearInterval(t);
  }, [ms]);
  return n;
}

function Hook() {
  const step = useTick(900) % 7;
  return (<>
    <div className="row">{["Language", "Vibe", "Artists", "Energy"].map((s, i) => <span key={s} className={i <= step ? "tag on" : "tag"}>{s}</span>)}</div>
    <div className="row" style={{ justifyContent: "space-around" }}><div className="disc"><b /></div><div className="disc"><b /></div></div>
    <p className="mu">{step < 4 ? "Building tonight’s set…" : "Crossfading into the next hook"}</p>
    <div style={{ height: 6, background: "#2A2A2F" }}><div style={{ height: 6, width: step < 4 ? "10%" : "90%", background: "#6E8BFF", transition: "width 1.6s" }} /></div>
  </>);
}

function Chat() {
  const n = useTick(1100) % 6;
  return (<>
    {["Hey, are you there?", "नमस्ते! Just got online 👋", "Great, my messages were waiting"].slice(0, n).map((m, i) => (
      <span key={m} className={i === 1 ? "msg on" : "msg"} style={{ alignSelf: i === 1 ? "flex-end" : "flex-start", animation: "pop .4s" }}>{m}</span>
    ))}
    <span className="mu">{n < 3 ? "typing…" : "✓ saved, then delivered"}</span>
  </>);
}

const balls = ["1", "4", "0", "W", "2", "6"];
function Pitch() {
  const t = useTick(1000);
  const seen = balls.slice(0, t % 8);
  const runs = seen.reduce((sum, b) => sum + (Number(b) || 0), 120);
  return (<>
    <span className="mu">Sample over</span>
    <strong style={{ font: "900 56px/1 Archivo, sans-serif" }}>{runs} / {seen.includes("W") ? 3 : 2}</strong>
    <div className="row" style={{ minHeight: 42 }}>{seen.map((b, i) => <span key={i} className={b === "4" || b === "6" ? "ball on" : "ball"} style={{ animation: "pop .4s" }}>{b}</span>)}</div>
    <div className="row">{["Predict", "Table", "Chat", "Ask"].map((s, i) => <span key={s} className={Math.floor(t / 3) % 4 === i ? "tag on" : "tag"}>{s}</span>)}</div>
  </>);
}

export const previews: Record<string, () => React.JSX.Element> = { hook: Hook, chat: Chat, pitch: Pitch };
