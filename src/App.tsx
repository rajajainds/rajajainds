import { useEffect, useRef, useState, type FormEvent } from "react";
import { email, layers, projects, skills, social, techRows, web3formsKey } from "./data";
import { previews } from "./Previews";

const out = { target: "_blank", rel: "noopener noreferrer" };
const Icon = ({ d }: { d: string }) => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>;

function useEffects() {
  useEffect(() => {
    const seen = new IntersectionObserver((list) => list.forEach((e) => e.isIntersecting && e.target.classList.add("in")), { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach((el) => seen.observe(el));
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let held: HTMLElement | null = null;
    const move = (e: PointerEvent) => {
      if (calm || e.pointerType !== "mouse") return;
      document.documentElement.style.setProperty("--x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--y", `${e.clientY}px`);
      const btn = (e.target as Element).closest<HTMLElement>(".btn, .btn2");
      if (held && held !== btn) held.style.translate = "";
      held = btn;
      if (btn) {
        const r = btn.getBoundingClientRect();
        btn.style.translate = `${(e.clientX - r.x - r.width / 2) * 0.12}px ${(e.clientY - r.y - r.height / 2) * 0.25}px`;
      }
    };
    addEventListener("pointermove", move);
    return () => { seen.disconnect(); removeEventListener("pointermove", move); };
  }, []);
}

function Palette() {
  const ref = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); if (!ref.current?.open) ref.current?.showModal(); }
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, []);
  const close = () => ref.current?.close();
  return (<>
    <button className="tag" onClick={() => ref.current?.showModal()}>Search&nbsp; Ctrl K</button>
    <dialog ref={ref} aria-label="Quick menu" onClick={(e) => e.target === ref.current && close()}>
      {["work", "stack", "contact"].map((s) => <a key={s} href={`#${s}`} onClick={close}>Go to {s}</a>)}
      {projects.map((p) => <a key={p.id} href={p.url} {...out}>Open {p.name}</a>)}
      <button onClick={() => navigator.clipboard.writeText(email).then(() => setCopied(true))}>{copied ? "Email copied" : "Copy email"}</button>
      <button onClick={close}>Close</button>
    </dialog>
  </>);
}

function ContactForm() {
  const [note, setNote] = useState("");
  const [busy, setBusy] = useState(false);
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (!web3formsKey) { location.href = `mailto:${email}?subject=Portfolio message from ${encodeURIComponent(data.name)}&body=${encodeURIComponent(data.message)}`; return; }
    setBusy(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ ...data, access_key: web3formsKey, subject: "New portfolio message" }) });
      if (!(await res.json()).success) throw new Error();
      form.reset(); setNote("Message sent. Thank you!");
    } catch { setNote(`Could not send. Please email ${email}.`); }
    setBusy(false);
  }
  const field = { background: "#0A0A0A", color: "#F4F4F2" };
  return (
    <form className="card" style={{ gridColumn: "span 12" }} onSubmit={send}>
      <input className="field" style={field} name="name" aria-label="Name" placeholder="Name" required maxLength={80} />
      <input className="field" style={field} name="email" type="email" aria-label="Email" placeholder="Email" required />
      <textarea className="field" style={{ ...field, borderRadius: 18 }} name="message" aria-label="Message" placeholder="Message" rows={4} required maxLength={2000} />
      <input type="checkbox" name="botcheck" hidden tabIndex={-1} />
      <button className="btn" style={{ alignSelf: "flex-start" }} disabled={busy}>{busy ? "Sending…" : "Send message"}</button>
      <span role="status" className="mu">{note}</span>
    </form>
  );
}

export default function App() {
  useEffects();
  return (<>
    <div className="spot" />
    <div className="wrap">
      <nav className="row" style={{ gap: 24 }}>
        <img src="/favicon.svg" width="44" height="44" alt="" /><strong style={{ marginRight: "auto", font: "800 22px Archivo, sans-serif" }}>raja</strong>
        <a href="#work">Work</a><a href="#stack">Stack</a><a href="#contact">Contact</a><Palette />
      </nav>
      <header className="hero">
        <h1 aria-label="Raja Jain">{[..."RAJA JAIN"].map((c, i) => c === " " ? "\u00a0" : <span key={i} aria-hidden="true" style={{ display: "inline-block", animation: `up .7s ${i * 0.06}s both` }}>{c}</span>)}</h1>
        <div className="glow" />
        <img className="me" src="/raja-cutout.webp" alt="Raja Jain smiling, in a navy blazer" />
        <div className="side" style={{ left: 0 }}><p style={{ font: "700 28px/1.3 Archivo, sans-serif" }}>I build things you can open, not just read about.</p></div>
        <div className="side" style={{ right: 0 }}>
          <p className="mu">Full Stack Engineer with a Python backend focus.</p>
          <div className="row"><a className="btn" href="#work">See work</a></div>
          <div className="row">{social.map(([n, , d, u]) => <a key={n} className="ico" href={u} aria-label={n} title={n} {...out}><Icon d={d} /></a>)}</div>
        </div>
      </header>
      <section id="work" className="reveal">
        <h2>Open them. Try them.</h2>
        {projects.map((p, i) => {
          const Preview = previews[p.id];
          return (
            <article className="g reveal" key={p.id} style={{ marginBottom: 56, gap: 28 }}>
              <div className="win" style={{ gridColumn: "span 7", order: i % 2 ? 2 : 0 }}>
                <div className="bar"><i /><i /><i /><span>{p.url.slice(8)}</span></div>
                <div className="screen" aria-hidden="true"><Preview /></div>
              </div>
              <div style={{ gridColumn: "span 5", order: 1, alignSelf: "center", display: "grid", gap: 16 }}>
                <span className="live"><b />live</span><h3>{p.name}</h3><p className="mu">{p.text}</p>
                <div className="row">{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                <div className="row"><a className="btn" href={p.url} {...out}>Open full site</a><a className="btn2" href={p.repo} {...out}>GitHub</a></div>
              </div>
            </article>
          );
        })}
      </section>
      <section id="stack" className="reveal">
        <h2>What I work with</h2>
        <div className="path"><div className="wire"><b /></div>{layers.map(([t, d]) => <div className="node" key={t}><h4>{t}</h4><span className="mu">{d}</span></div>)}</div>
        <div className="g">{skills.map(([t, d, u]) => <div className="card" key={t} style={{ gridColumn: "span 4" }}><h4>{t}</h4><p className="mu">{d}</p><span className="tag" style={{ marginTop: "auto", alignSelf: "flex-start" }}>{u}</span></div>)}</div>
        {techRows.map(([label, items], row) => (
          <div key={label} style={{ marginTop: 28 }}>
            <p className="live mu">{label}</p>
            <div className={row === 1 ? "mq rev" : "mq"}>
              <div style={{ animationDuration: `${items.length * 6}s` }}>
                {[0, 1, 2, 3].map((copy) => items.map((t) => <span key={copy + t} className="tag" aria-hidden={copy > 0}>{t}</span>))}
              </div>
            </div>
          </div>
        ))}
      </section>
      <section id="contact" className="reveal">
        <h2>Let’s talk.</h2>
        <div className="g">
          {social.map(([n, text, d, u]) => <a key={n} className="card soc" style={{ gridColumn: "span 3" }} href={u} {...out}><span className="ico"><Icon d={d} /></span><h4>{n}</h4><span className="mu">{text}</span></a>)}
          <ContactForm />
        </div>
      </section>
    </div>
  </>);
}
