"use client";
import { useState, useEffect, useRef } from "react";

const C = {
  bg: "#08080c", bgAlt: "#101018", card: "#14141e",
  ball: "#d4e000", ballLight: "#e8f540", ballDark: "#b8c400", ballGlow: "rgba(212,224,0,0.12)",
  court: "#e85d2c", courtLight: "#ff7a4a",
  text: "#f0f0f0", textSoft: "#9a9ab0", textDim: "#5c5c72",
  border: "#1e1e2e", borderLight: "#2a2a3e",
  white: "#fff", red: "#ff4d5a", green: "#4ade80", orange: "#ff9234",
};
const F = "'Sora',sans-serif", FB = "'IBM Plex Sans',sans-serif";

const STRIPE = {
  completo: "https://buy.stripe.com/9B66oBcbHfg4ccr3ie5os00",
  tactico: "https://buy.stripe.com/aFa7sF7Vr0la7Wb4mi5os02",
  fisico: "https://buy.stripe.com/3cIbIV2B7c3S5O39GC5os03",
};

const PLANS = [
  { id: "fisico", name: "Plan Físico", price: "49", desc: "Preparación física específica para pádel — 3 meses", color: C.courtLight, dur: "3 meses", features: ["Fuerza específica pádel", "Agilidad y velocidad", "Prevención lesiones", "Progresión mes a mes", "Calendario personalizado", "Adaptado a tus lesiones"] },
  { id: "completo", name: "Plan Completo", price: "69", oldPrice: "93", desc: "Físico + Táctico — Todo en uno — 3 meses", color: C.ball, badge: "MÁS POPULAR", dur: "3 meses", features: ["Todo del Plan Físico", "Todo del Plan Táctico", "Calendario integrado", "Distribución óptima sesiones", "Progresión coordinada 3 meses", "Máximo rendimiento en pista"], save: "Ahorras 24€" },
  { id: "tactico", name: "Plan Táctico", price: "44", desc: "Técnica y estrategia para tu posición — 3 meses", color: "#a78bfa", dur: "3 meses", features: ["Ejercicios por golpe", "Tácticas según posición", "Jugadas ganadoras tu nivel", "Trabajo de pared", "Gráficos posicionamiento", "Progresión técnica 3 meses"] },
];

function PhotoBanner({ src, height = 280, overlay = 0.6, children }) {
  return (
    <div style={{ position: "relative", width: "100%", height, overflow: "hidden" }}>
      <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }} />
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, rgba(8,8,12,${overlay}) 0%, rgba(8,8,12,${overlay + 0.15}) 100%)` }} />
      {children && <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", padding: "0 24px", textAlign: "center" }}>{children}</div>}
    </div>
  );
}

function TacticalCourt({ scenario, w = 260, h = 370 }) {
  const p = 14, cw = w - p * 2, ch = h - p * 2, cx = p, cy = p;
  const S = {
    escalonamiento: { t: "Escalonamiento en red", sub: "Cobertura óptima", pl: [{ x: .3, y: .28, c: C.ball, l: "TÚ" }, { x: .7, y: .4, c: C.courtLight, l: "COMP" }], rv: [{ x: .35, y: .82 }, { x: .65, y: .82 }], ar: [{ x1: .35, y1: .8, x2: .5, y2: .48, c: C.orange, d: true, l: "Ataque" }], zn: [{ x: .05, y: .13, w: .5, h: .33, c: C.ball, l: "Tu zona" }, { x: .45, y: .23, w: .5, h: .33, c: C.courtLight, l: "Zona comp." }], notes: ["Escalonarse = cubrir más pista", "Uno en red, otro atrás", "Hueco central desaparece"] },
    vibora: { t: "Víbora cruzada", sub: "Ataque desde drive", pl: [{ x: .72, y: .26, c: C.ball, l: "TÚ" }, { x: .28, y: .3, c: C.courtLight, l: "COMP" }], rv: [{ x: .3, y: .76 }, { x: .7, y: .76 }], ar: [{ x1: .72, y1: .28, x2: .22, y2: .86, c: C.ball, curve: true, l: "Víbora" }], zn: [], notes: ["Efecto lateral con muñeca", "Busca cristal rival", "Compañero cubre centro"] },
    globo: { t: "Defensa del globo", sub: "Recuperación táctica", pl: [{ x: .5, y: .24, c: C.ball, l: "TÚ" }, { x: .3, y: .28, c: C.courtLight, l: "COMP" }], rv: [{ x: .4, y: .78 }, { x: .65, y: .78 }], ar: [{ x1: .4, y1: .76, x2: .55, y2: .08, c: C.orange, d: true, l: "Globo" }, { x1: .5, y1: .26, x2: .58, y2: .58, c: C.ball, l: "Recuperar" }], zn: [{ x: .38, y: .48, w: .3, h: .18, c: C.green, l: "Golpeo" }], notes: ["Gira y corre al fondo", "Deja botar en pared", "Golpea y vuelve a red"] },
  };
  const s = S[scenario]; if (!s) return null;
  const px = r => cx + cw * r, py = r => cy + ch * r;
  return (
    <div style={{ textAlign: "center" }}>
      <h4 style={{ color: C.ball, fontFamily: F, fontSize: 15, fontWeight: 700, margin: "0 0 2px" }}>{s.t}</h4>
      <p style={{ color: C.textDim, fontSize: 11, margin: "0 0 6px", fontFamily: FB }}>{s.sub}</p>
      <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} style={{ borderRadius: 10, background: "#0a0a12" }}>
        <defs><marker id={`a${scenario}`} markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto"><polygon points="0 0,7 2.5,0 5" fill={C.orange}/></marker><marker id={`b${scenario}`} markerWidth="7" markerHeight="5" refX="7" refY="2.5" orient="auto"><polygon points="0 0,7 2.5,0 5" fill={C.ball}/></marker></defs>
        <rect x={cx} y={cy} width={cw} height={ch} rx="3" fill="#1a3a2a" stroke="#2d6b42" strokeWidth="1.5" opacity=".55"/>
        <line x1={cx} y1={cy+ch/2} x2={cx+cw} y2={cy+ch/2} stroke="#fff" strokeWidth="2.5" opacity=".6"/>
        <line x1={cx+cw/2} y1={cy} x2={cx+cw/2} y2={cy+ch} stroke="#2d6b42" strokeWidth=".8" opacity=".25"/>
        {s.zn.map((z,i)=><g key={i}><rect x={px(z.x)} y={py(z.y)} width={cw*z.w} height={ch*z.h} rx="5" fill={z.c} opacity=".1" stroke={z.c} strokeWidth=".8" strokeDasharray="3"/><text x={px(z.x)+cw*z.w/2} y={py(z.y)+ch*z.h/2+3} textAnchor="middle" fill={z.c} fontSize="9" opacity=".6">{z.l}</text></g>)}
        {s.ar.map((a,i)=>{
          if(a.curve){const mx=(px(a.x1)+px(a.x2))/2-35,my=(py(a.y1)+py(a.y2))/2;return<g key={i}><path d={`M${px(a.x1)},${py(a.y1)} Q${mx},${my} ${px(a.x2)},${py(a.y2)}`} fill="none" stroke={a.c} strokeWidth="2" markerEnd={`url(#b${scenario})`}/><text x={mx-8} y={my} fill={a.c} fontSize="9" fontWeight="700">{a.l}</text></g>}
          return<g key={i}><line x1={px(a.x1)} y1={py(a.y1)} x2={px(a.x2)} y2={py(a.y2)} stroke={a.c||C.orange} strokeWidth="1.8" strokeDasharray={a.d?"5,3":"none"} markerEnd={`url(#a${scenario})`}/><text x={(px(a.x1)+px(a.x2))/2+8} y={(py(a.y1)+py(a.y2))/2-5} fill={a.c||C.orange} fontSize="8" fontWeight="600">{a.l}</text></g>
        })}
        {s.pl.map((q,i)=><g key={i}><circle cx={px(q.x)} cy={py(q.y)} r="13" fill={q.c} opacity=".18"/><circle cx={px(q.x)} cy={py(q.y)} r="9" fill={q.c}/><text x={px(q.x)} y={py(q.y)+3.5} textAnchor="middle" fill={C.bg} fontSize="6.5" fontWeight="800">{q.l}</text></g>)}
        {s.rv.map((r,i)=><g key={i}><circle cx={px(r.x)} cy={py(r.y)} r="9" fill={C.red} opacity=".7"/><text x={px(r.x)} y={py(r.y)+3} textAnchor="middle" fill="#fff" fontSize="6.5" fontWeight="700">RIV</text></g>)}
      </svg>
      <div style={{marginTop:6,textAlign:"left",padding:"0 4px"}}>{s.notes.map((n,i)=><p key={i} style={{color:C.textSoft,fontSize:11,margin:"2px 0"}}><span style={{color:C.ball,marginRight:5}}>▸</span>{n}</p>)}</div>
    </div>
  );
}

const inputStyle = {
  width: "100%", background: "#101018", border: "1px solid #1e1e2e", borderRadius: 8,
  padding: "11px 13px", color: "#f0f0f0", fontSize: 14, fontFamily: "'IBM Plex Sans',sans-serif",
  outline: "none", boxSizing: "border-box",
};
const selectStyle = {
  ...inputStyle,
  appearance: "none",
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%235c5c72' viewBox='0 0 16 16'%3E%3Cpath d='M8 11L3 6h10z'/%3E%3C/svg%3E")`,
  backgroundRepeat: "no-repeat", backgroundPosition: "right 12px center",
};
const labelStyle = { display: "block", fontSize: 12, fontWeight: 600, color: "#5c5c72", marginBottom: 5, fontFamily: "'IBM Plex Sans',sans-serif" };

function Btn({ children, primary, onClick, disabled, full, style: s2 }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{
      background: primary ? "#d4e000" : "transparent",
      border: primary ? "none" : "1px solid #2a2a3e",
      borderRadius: 10, color: primary ? "#08080c" : "#9a9ab0",
      padding: "12px 24px", cursor: disabled ? "not-allowed" : "pointer",
      fontSize: 14, fontFamily: "'Sora',sans-serif", fontWeight: 700,
      width: full ? "100%" : "auto", opacity: disabled ? .4 : 1,
      boxShadow: primary && !disabled ? "0 0 28px rgba(212,224,0,0.12)" : "none",
      transition: "all .2s", ...s2,
    }}>{children}</button>
  );
}

export default function App() {
  const [pg, setPg] = useState("landing");
  const [fd, setFd] = useState({});
  const [step, setStep] = useState(0);
  const [selPlan, setSelPlan] = useState("completo");
  const ref = useRef(null);

  useEffect(() => {
    const l = document.createElement("link");
    l.href = "https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=IBM+Plex+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap";
    l.rel = "stylesheet"; document.head.appendChild(l);
    const s = document.createElement("style");
    s.textContent = `@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}} * { box-sizing: border-box; }`;
    document.head.appendChild(s);
  }, []);

  const go = p => { setPg(p); setTimeout(() => ref.current?.scrollIntoView({ behavior: "smooth" }), 50); };
  const upd = (k, v) => setFd(p => ({ ...p, [k]: v }));

  const handleCheckout = () => {
    const url = STRIPE[selPlan];
    if (url) {
      // Store form data in localStorage so we can retrieve later
      try { localStorage.setItem("fp_form", JSON.stringify(fd)); } catch(e) {}
      window.open(url, "_blank");
    }
  };

  // Form state and navigation

  return (
    <div ref={ref} style={{ minHeight: "100vh", background: C.bg, color: C.text, fontFamily: FB }}>
      {/* NAV */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(8,8,12,.92)", backdropFilter: "blur(20px)", borderBottom: `1px solid ${C.border}`, padding: "10px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }} onClick={() => go("landing")}>
          <img src="/logo.png" alt="Fitness Pádel" style={{ height: 36, width: 36, objectFit: "contain" }} />
          <span style={{ fontFamily: F, fontWeight: 800, fontSize: 17, color: C.white, letterSpacing: "-.5px" }}>Fitness Pádel</span>
        </div>
        <div style={{ display: "flex", gap: 6 }}>
          <button onClick={() => go("tactics")} style={{ background: "transparent", border: `1px solid ${C.border}`, borderRadius: 7, color: C.textSoft, padding: "5px 12px", cursor: "pointer", fontSize: 12, fontFamily: F, fontWeight: 600 }}>Tácticas</button>
          <button onClick={() => go("pricing")} style={{ background: C.ball, border: "none", borderRadius: 7, color: C.bg, padding: "5px 14px", cursor: "pointer", fontSize: 12, fontFamily: F, fontWeight: 700 }}>Ver planes</button>
        </div>
      </nav>

      {/* ===== LANDING ===== */}
      {pg === "landing" && <div>
        {/* Hero with ball photo */}
        <div style={{ position: "relative", minHeight: 480, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
          <img src="/img-ball.jpg" alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 40%" }} />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,rgba(8,8,12,0.7) 0%,rgba(8,8,12,0.85) 60%,rgba(8,8,12,1) 100%)" }} />
          <div style={{ position: "relative", textAlign: "center", padding: "60px 20px 40px", maxWidth: 660 }}>
            <img src="/logo.png" alt="Fitness Pádel" style={{ height: 80, margin: "0 auto 20px", display: "block" }} />
            <h1 style={{ fontFamily: F, fontSize: "clamp(32px,7vw,50px)", fontWeight: 800, lineHeight: 1.05, margin: "0 0 16px", letterSpacing: "-2px", color: C.white }}>
              Tu entrenamiento de pádel<br /><span style={{ color: C.ball }}>hecho a medida</span>
            </h1>
            <p style={{ fontSize: 16, color: C.textSoft, lineHeight: 1.65, margin: "0 auto 24px", maxWidth: 480 }}>
              Nuestro equipo de especialistas diseña tu plan <strong style={{ color: C.ball }}>físico + táctico de 3 meses</strong> adaptado a tu nivel, posición y objetivos.
            </p>
            <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
              <Btn primary onClick={() => go("pricing")}>Ver planes desde 44€</Btn>
              <Btn onClick={() => go("tactics")}>Tácticas gratis</Btn>
            </div>
            <p style={{ fontSize: 12, color: C.textDim, marginTop: 10 }}>Pago único · 3 meses de plan · Sin suscripción</p>
          </div>
        </div>

        {/* Stats */}
        <section style={{ padding: "30px 20px 40px", maxWidth: 600, margin: "0 auto" }}>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            {[{ n: "350+", l: "planes creados" }, { n: "4.8/5", l: "valoración" }, { n: "3 meses", l: "por plan" }].map((s, i) => (
              <div key={i} style={{ textAlign: "center", minWidth: 90 }}>
                <div style={{ fontFamily: F, fontSize: 26, fontWeight: 800, color: C.ball }}>{s.n}</div>
                <div style={{ fontSize: 11, color: C.textDim }}>{s.l}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Features */}
        <section style={{ padding: "0 20px 20px", maxWidth: 850, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 12 }}>
            {[
              { t: "Ultra-personalizado", d: "Nivel, posición, cuerpo, lesiones. Todo cuenta.", icon: "🎯" },
              { t: "Físico + Táctico", d: "Preparación física y técnica en pista.", icon: "💪" },
              { t: "Plan de 3 meses", d: "Progresión mes a mes: adaptación, desarrollo, intensificación.", icon: "📅" },
              { t: "Prevención lesiones", d: "Hombro, codo, rodilla — adaptado.", icon: "🛡️" },
              { t: "Por especialistas", d: "Más de 10 años en pádel y preparación física.", icon: "👥" },
              { t: "Pago único", d: "Sin suscripciones. Tu plan para siempre.", icon: "⚡" },
            ].map((f, i) => (
              <div key={i} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 20 }}>
                <div style={{ fontSize: 24, marginBottom: 10 }}>{f.icon}</div>
                <h3 style={{ fontFamily: F, fontWeight: 700, fontSize: 14, margin: "0 0 5px", color: C.white }}>{f.t}</h3>
                <p style={{ fontSize: 13, color: C.textSoft, lineHeight: 1.5, margin: 0 }}>{f.d}</p>
              </div>
            ))}
          </div>
        </section>

        <PhotoBanner src="/img-action.jpg" height={220} overlay={0.55}>
          <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 24, color: C.white, margin: 0 }}>3 meses para transformar tu juego</h2>
          <p style={{ color: C.ball, fontSize: 14, margin: "6px 0 0", fontWeight: 600 }}>Mes 1: Adaptación · Mes 2: Desarrollo · Mes 3: Intensificación</p>
        </PhotoBanner>

        {/* How it works */}
        <section style={{ padding: "40px 20px 40px", maxWidth: 600, margin: "0 auto" }}>
          <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 28, textAlign: "center", marginBottom: 32, color: C.white, letterSpacing: "-1px" }}>Cómo funciona</h2>
          {[
            { n: "01", t: "Elige tu plan", d: "Físico (49€), Táctico (44€) o Completo (69€). Todos de 3 meses." },
            { n: "02", t: "Cuéntanos sobre ti", d: "Formulario completo: perfil físico, nivel, posición, lesiones, objetivos." },
            { n: "03", t: "Paga de forma segura", d: "Pago único con Stripe. Tarjeta, Apple Pay o Google Pay." },
            { n: "04", t: "Recibe tu plan en 24-48h", d: "Nuestro equipo diseña tu plan personalizado de 3 meses." },
          ].map((s, i) => (
            <div key={i} style={{ display: "flex", gap: 16, marginBottom: 26 }}>
              <div style={{ minWidth: 44, height: 44, borderRadius: "50%", background: i === 0 ? C.ball : C.ballGlow, border: `2px solid ${C.ball}${i === 0 ? "" : "30"}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: F, fontWeight: 800, fontSize: 15, color: i === 0 ? C.bg : C.ball }}>{s.n}</div>
              <div><h3 style={{ fontFamily: F, fontWeight: 700, fontSize: 15, margin: "0 0 3px", color: C.white }}>{s.t}</h3><p style={{ fontSize: 13, color: C.textSoft, lineHeight: 1.5, margin: 0 }}>{s.d}</p></div>
            </div>
          ))}
        </section>

        <PhotoBanner src="/img-racket.jpg" height={200} overlay={0.5}>
          <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 22, color: C.white, margin: 0 }}>Tu pala, tu posición, tu plan de 3 meses</h2>
        </PhotoBanner>

        {/* Comparison */}
        <section style={{ padding: "40px 20px 40px", maxWidth: 620, margin: "0 auto" }}>
          <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 22, textAlign: "center", marginBottom: 24, color: C.white }}>¿Por qué Fitness Pádel?</h2>
          <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, overflow: "hidden" }}>
            {[
              { item: "Clase particular (1h)", price: "30–50€", note: "Solo técnica, sin físico", you: false },
              { item: "Entrenador online (mes)", price: "35–120€/mes", note: "Genérico, no pádel", you: false },
              { item: "Academia pádel (mes)", price: "80–200€/mes", note: "Horarios fijos", you: false },
              { item: "Fitness Pádel — Plan Completo", price: "69€ · 3 meses", note: "Físico + Táctico personalizado", you: true },
            ].map((r, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", borderBottom: i < 3 ? `1px solid ${C.border}` : "none", background: r.you ? `${C.ball}0d` : "transparent" }}>
                <div>
                  <div style={{ fontSize: 13, fontWeight: r.you ? 700 : 500, color: r.you ? C.ball : C.text, fontFamily: r.you ? F : FB }}>{r.item}</div>
                  <div style={{ fontSize: 11, color: C.textDim }}>{r.note}</div>
                </div>
                <div style={{ fontFamily: F, fontWeight: 700, fontSize: 14, color: r.you ? C.ball : C.textSoft, whiteSpace: "nowrap" }}>{r.price}</div>
              </div>
            ))}
          </div>
        </section>

        <PhotoBanner src="/img-feet.jpg" height={240} overlay={0.6}>
          <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 26, color: C.white, margin: "0 0 16px", letterSpacing: "-1px" }}>¿Listo para subir de nivel?</h2>
          <Btn primary onClick={() => go("pricing")} style={{ fontSize: 16, padding: "14px 36px" }}>Ver planes y precios</Btn>
        </PhotoBanner>
      </div>}

      {/* ===== PRICING ===== */}
      {pg === "pricing" && <section style={{ padding: "40px 16px 60px", maxWidth: 900, margin: "0 auto" }}>
        <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 28, textAlign: "center", marginBottom: 6, color: C.white, letterSpacing: "-1px" }}>Elige tu plan de 3 meses</h2>
        <p style={{ textAlign: "center", color: C.textSoft, fontSize: 14, marginBottom: 32 }}>Pago único · Sin suscripción · Por especialistas</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 16, alignItems: "start" }}>
          {PLANS.map(pl => { const sel = selPlan === pl.id, feat = pl.id === "completo"; return (
            <div key={pl.id} onClick={() => setSelPlan(pl.id)} style={{ background: C.card, border: `2px solid ${sel ? pl.color : C.border}`, borderRadius: 16, padding: 24, cursor: "pointer", boxShadow: feat ? `0 0 50px ${pl.color}10` : "none", transform: feat ? "scale(1.03)" : "none", transition: "all .25s", position: "relative", order: pl.id === "completo" ? -1 : pl.id === "fisico" ? 0 : 1 }}>
              {pl.badge && <div style={{ position: "absolute", top: -10, left: "50%", transform: "translateX(-50%)", background: pl.color, color: C.bg, fontSize: 10, fontWeight: 800, fontFamily: F, padding: "3px 14px", borderRadius: 10 }}>{pl.badge}</div>}
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12, marginTop: pl.badge ? 6 : 0 }}>
                <div style={{ width: 12, height: 12, borderRadius: "50%", background: sel ? pl.color : C.border, boxShadow: sel ? `0 0 10px ${pl.color}80` : "none", transition: "all .2s" }} />
                <h3 style={{ fontFamily: F, fontWeight: 700, fontSize: 17, margin: 0, color: C.white }}>{pl.name}</h3>
              </div>
              <p style={{ fontSize: 12, color: C.textSoft, marginBottom: 14 }}>{pl.desc}</p>
              <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginBottom: 4 }}>
                <span style={{ fontFamily: F, fontSize: 40, fontWeight: 800, color: C.white }}>{pl.price}€</span>
                {pl.oldPrice && <span style={{ fontSize: 15, color: C.textDim, textDecoration: "line-through" }}>{pl.oldPrice}€</span>}
              </div>
              <div style={{ fontSize: 12, color: pl.color, fontWeight: 600, marginBottom: 6 }}>3 meses de plan completo</div>
              {pl.save && <div style={{ display: "inline-block", background: `${pl.color}15`, border: `1px solid ${pl.color}30`, borderRadius: 6, padding: "2px 8px", fontSize: 11, color: pl.color, fontWeight: 700, marginBottom: 10 }}>{pl.save}</div>}
              <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 14, marginTop: 8 }}>
                {pl.features.map((f, i) => <div key={i} style={{ display: "flex", gap: 7, marginBottom: 7 }}><span style={{ color: pl.color, fontSize: 13 }}>✓</span><span style={{ fontSize: 12, color: C.textSoft }}>{f}</span></div>)}
              </div>
            </div>
          ); })}
        </div>
        <div style={{ textAlign: "center", marginTop: 28 }}>
          <Btn primary onClick={() => { setStep(0); go("form"); }} style={{ fontSize: 16, padding: "14px 40px" }}>
            Continuar con {PLANS.find(p => p.id === selPlan)?.name} — {PLANS.find(p => p.id === selPlan)?.price}€
          </Btn>
          <p style={{ fontSize: 11, color: C.textDim, marginTop: 8 }}>Pago seguro con Stripe · Plan en 24-48h</p>
        </div>
      </section>}

      {/* ===== TACTICS ===== */}
      {pg === "tactics" && <div>
        <PhotoBanner src="/img-indoor.jpg" height={180} overlay={0.65}>
          <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 28, color: C.white, margin: 0 }}>Tácticas de pádel</h2>
          <p style={{ color: C.ball, fontSize: 13, margin: "4px 0 0" }}>Gráficos por nuestros especialistas</p>
        </PhotoBanner>
        <section style={{ padding: "30px 20px 60px", maxWidth: 880, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 16 }}>
            {["escalonamiento", "vibora", "globo"].map(s => <div key={s} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 14, padding: 16 }}><TacticalCourt scenario={s} /></div>)}
          </div>
          <div style={{ textAlign: "center", marginTop: 32 }}>
            <p style={{ color: C.textSoft, fontSize: 13, marginBottom: 14 }}>¿Quieres un plan táctico completo de 3 meses para tu posición?</p>
            <Btn primary onClick={() => go("pricing")}>Ver planes personalizados</Btn>
          </div>
        </section>
      </div>}

      {/* ===== FORM — 4 STEPS ===== */}
      {pg === "form" && <section style={{ padding: "36px 20px 60px", maxWidth: 500, margin: "0 auto" }}>
        {/* Progress bar */}
        <div style={{ display: "flex", gap: 5, marginBottom: 8 }}>
          {[0, 1, 2, 3].map(i => <div key={i} style={{ flex: 1, height: 3, borderRadius: 2, background: i <= step ? C.ball : C.border, transition: "background .3s" }} />)}
        </div>
        <p style={{ fontSize: 11, color: C.textDim, marginBottom: 24, textAlign: "center" }}>Paso {step + 1} de 4 · {PLANS.find(p => p.id === selPlan)?.name} — {PLANS.find(p => p.id === selPlan)?.price}€</p>

        {/* Step 1: Perfil Físico */}
        {step === 0 && <>
          <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 22, margin: "0 0 3px", color: C.white }}>Tu perfil físico</h2>
          <p style={{ color: C.textSoft, fontSize: 13, marginBottom: 22 }}>Para adaptar el plan a tu cuerpo</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div>
              <label style={labelStyle}>Sexo</label>
              <select value={fd.sexo || ""} onChange={e => setFd(p => ({...p, sexo: e.target.value}))} style={{...selectStyle, color: fd.sexo ? "#f0f0f0" : "#5c5c72"}}>
                <option value="" disabled>Selecciona...</option>
                {[{ v: "hombre", l: "Hombre" }, { v: "mujer", l: "Mujer" }].map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Edad</label>
              <input type="number" placeholder="28" value={fd.edad || ""} onChange={e => setFd(p => ({...p, edad: e.target.value}))} style={inputStyle} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <div>
              <label style={labelStyle}>Peso (kg)</label>
              <input type="number" placeholder="75" value={fd.peso || ""} onChange={e => setFd(p => ({...p, peso: e.target.value}))} style={inputStyle} />
            </div>
              <div>
              <label style={labelStyle}>Altura (cm)</label>
              <input type="number" placeholder="178" value={fd.altura || ""} onChange={e => setFd(p => ({...p, altura: e.target.value}))} style={inputStyle} />
            </div>
            </div>
            <div>
              <label style={labelStyle}>Tipo de cuerpo</label>
              <select value={fd.tipoCuerpo || ""} onChange={e => setFd(p => ({...p, tipoCuerpo: e.target.value}))} style={{...selectStyle, color: fd.tipoCuerpo ? "#f0f0f0" : "#5c5c72"}}>
                <option value="" disabled>Selecciona...</option>
                {[
              { v: "ectomorfo", l: "Ectomorfo — Delgado, cuesta ganar masa" },
              { v: "mesomorfo", l: "Mesomorfo — Atlético, musculatura natural" },
              { v: "endomorfo", l: "Endomorfo — Robusto, tendencia a acumular" },
            ].map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
              </select>
            </div>
          </div>
        </>}

        {/* Step 2: Nivel de Pádel */}
        {step === 1 && <>
          <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 22, margin: "0 0 3px", color: C.white }}>Tu nivel de pádel</h2>
          <p style={{ color: C.textSoft, fontSize: 13, marginBottom: 22 }}>Adaptamos la complejidad a tu experiencia</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div>
              <label style={labelStyle}>Nivel Playtomic (1.0 – 8.0)</label>
              <input type="number" placeholder="3.5" value={fd.nivel || ""} onChange={e => setFd(p => ({...p, nivel: e.target.value}))} style={inputStyle} step="0.5" />
            </div>
            <div>
              <label style={labelStyle}>Posición en pista</label>
              <select value={fd.posicion || ""} onChange={e => setFd(p => ({...p, posicion: e.target.value}))} style={{...selectStyle, color: fd.posicion ? "#f0f0f0" : "#5c5c72"}}>
                <option value="" disabled>Selecciona...</option>
                {[
              { v: "drive", l: "Drive (derecha)" },
              { v: "reves", l: "Revés (izquierda)" },
              { v: "ambas", l: "Ambas / Sin preferencia" },
            ].map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Años jugando pádel</label>
              <select value={fd.experiencia || ""} onChange={e => setFd(p => ({...p, experiencia: e.target.value}))} style={{...selectStyle, color: fd.experiencia ? "#f0f0f0" : "#5c5c72"}}>
                <option value="" disabled>Selecciona...</option>
                {[
              { v: "menos1", l: "Menos de 1 año" },
              { v: "1a3", l: "1-3 años" },
              { v: "3a5", l: "3-5 años" },
              { v: "mas5", l: "Más de 5 años" },
            ].map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Frecuencia de juego actual</label>
              <select value={fd.frecuencia || ""} onChange={e => setFd(p => ({...p, frecuencia: e.target.value}))} style={{...selectStyle, color: fd.frecuencia ? "#f0f0f0" : "#5c5c72"}}>
                <option value="" disabled>Selecciona...</option>
                {[
              { v: "1", l: "1 vez por semana" },
              { v: "2", l: "2 veces por semana" },
              { v: "3", l: "3 veces por semana" },
              { v: "4plus", l: "4 o más veces por semana" },
            ].map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Golpe que más quieres mejorar</label>
              <select value={fd.golpeMejorar || ""} onChange={e => setFd(p => ({...p, golpeMejorar: e.target.value}))} style={{...selectStyle, color: fd.golpeMejorar ? "#f0f0f0" : "#5c5c72"}}>
                <option value="" disabled>Selecciona...</option>
                {[
              { v: "bandeja", l: "Bandeja" },
              { v: "vibora", l: "Víbora" },
              { v: "volea", l: "Volea" },
              { v: "smash", l: "Smash / Remate" },
              { v: "saque", l: "Saque" },
              { v: "pared", l: "Juego de pared" },
              { v: "todos", l: "Todos en general" },
            ].map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
              </select>
            </div>
          </div>
        </>}

        {/* Step 3: Salud */}
        {step === 2 && <>
          <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 22, margin: "0 0 3px", color: C.white }}>Condición física y salud</h2>
          <p style={{ color: C.textSoft, fontSize: 13, marginBottom: 22 }}>Para un plan seguro y adaptado</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div>
              <label style={labelStyle}>Nivel de fitness fuera de pista</label>
              <select value={fd.nivelFitness || ""} onChange={e => setFd(p => ({...p, nivelFitness: e.target.value}))} style={{...selectStyle, color: fd.nivelFitness ? "#f0f0f0" : "#5c5c72"}}>
                <option value="" disabled>Selecciona...</option>
                {[
              { v: "nada", l: "No entreno fuera de la pista" },
              { v: "poco", l: "1-2 veces/semana (gimnasio o cardio)" },
              { v: "regular", l: "3+ veces/semana" },
            ].map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>¿Dónde puedes entrenar?</label>
              <select value={fd.lugar || ""} onChange={e => setFd(p => ({...p, lugar: e.target.value}))} style={{...selectStyle, color: fd.lugar ? "#f0f0f0" : "#5c5c72"}}>
                <option value="" disabled>Selecciona...</option>
                {[
              { v: "casa", l: "Solo en casa / aire libre" },
              { v: "gym", l: "Tengo acceso a gimnasio" },
              { v: "club", l: "En el club de pádel" },
              { v: "todo", l: "Cualquier sitio" },
            ].map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Lesiones o dolores actuales (vacío si no tienes)</label>
              <input type="text" placeholder="Ej: dolor hombro derecho, rodilla operada..." value={fd.lesiones || ""} onChange={e => setFd(p => ({...p, lesiones: e.target.value}))} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>¿Alguna enfermedad o condición relevante?</label>
              <select value={fd.condicion || ""} onChange={e => setFd(p => ({...p, condicion: e.target.value}))} style={{...selectStyle, color: fd.condicion ? "#f0f0f0" : "#5c5c72"}}>
                <option value="" disabled>Selecciona...</option>
                {[
              { v: "ninguna", l: "Ninguna" },
              { v: "asma", l: "Asma" },
              { v: "diabetes", l: "Diabetes" },
              { v: "hipertension", l: "Hipertensión" },
              { v: "otra", l: "Otra (indicar en observaciones)" },
            ].map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>¿Cirugía o lesión grave en los últimos 2 años?</label>
              <select value={fd.cirugia || ""} onChange={e => setFd(p => ({...p, cirugia: e.target.value}))} style={{...selectStyle, color: fd.cirugia ? "#f0f0f0" : "#5c5c72"}}>
                <option value="" disabled>Selecciona...</option>
                {[
              { v: "no", l: "No" },
              { v: "si", l: "Sí (indicar en observaciones)" },
            ].map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
              </select>
            </div>
          </div>
        </>}

        {/* Step 4: Objetivos */}
        {step === 3 && <>
          <h2 style={{ fontFamily: F, fontWeight: 800, fontSize: 22, margin: "0 0 3px", color: C.white }}>Objetivos y disponibilidad</h2>
          <p style={{ color: C.textSoft, fontSize: 13, marginBottom: 22 }}>Para diseñar tu plan de 3 meses</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <div>
              <label style={labelStyle}>Objetivo principal</label>
              <select value={fd.objetivo || ""} onChange={e => setFd(p => ({...p, objetivo: e.target.value}))} style={{...selectStyle, color: fd.objetivo ? "#f0f0f0" : "#5c5c72"}}>
                <option value="" disabled>Selecciona...</option>
                {[
              { v: "subir", l: "Subir de nivel en pádel" },
              { v: "competir", l: "Prepararme para competir" },
              { v: "fitness", l: "Mejorar mi forma física" },
              { v: "perder", l: "Perder peso y ganar agilidad" },
              { v: "diversion", l: "Divertirme y jugar mejor" },
            ].map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Días disponibles por semana para entrenar</label>
              <select value={fd.diasSemana || ""} onChange={e => setFd(p => ({...p, diasSemana: e.target.value}))} style={{...selectStyle, color: fd.diasSemana ? "#f0f0f0" : "#5c5c72"}}>
                <option value="" disabled>Selecciona...</option>
                {[
              { v: "2", l: "2 días" },
              { v: "3", l: "3 días" },
              { v: "4", l: "4 días" },
              { v: "5", l: "5 días" },
            ].map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Minutos por sesión</label>
              <select value={fd.minutos || ""} onChange={e => setFd(p => ({...p, minutos: e.target.value}))} style={{...selectStyle, color: fd.minutos ? "#f0f0f0" : "#5c5c72"}}>
                <option value="" disabled>Selecciona...</option>
                {[
              { v: "30", l: "30 minutos" },
              { v: "45", l: "45 minutos" },
              { v: "60", l: "60 minutos" },
              { v: "90", l: "90 minutos" },
            ].map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Email (para enviarte el plan)</label>
              <input type="email" placeholder="tu@email.com" value={fd.email || ""} onChange={e => setFd(p => ({...p, email: e.target.value}))} style={inputStyle} />
            </div>
            <div>
              <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: C.textDim, marginBottom: 5, fontFamily: FB }}>¿Algo más que quieras que tengamos en cuenta? (opcional)</label>
              <textarea
                placeholder="Cualquier detalle que nos ayude a personalizar tu plan..."
                value={fd.observaciones || ""}
                onChange={e => setFd(prev => ({ ...prev, observaciones: e.target.value }))}
                rows={3}
                style={{
                  width: "100%", background: C.bgAlt, border: `1px solid ${C.border}`, borderRadius: 8,
                  padding: "11px 13px", color: C.text, fontSize: 14, fontFamily: FB, outline: "none",
                  boxSizing: "border-box", resize: "vertical",
                }}
              />
            </div>
          </div>

          {/* Profile summary */}
          {fd.email && <div style={{ background: C.card, border: `1px solid ${C.ball}25`, borderRadius: 12, padding: 16, marginTop: 20 }}>
            <h4 style={{ fontFamily: F, fontWeight: 700, fontSize: 13, color: C.ball, margin: "0 0 8px" }}>Resumen de tu perfil</h4>
            <p style={{ fontSize: 12, color: C.textSoft, lineHeight: 1.6, margin: 0 }}>
              {fd.sexo === "hombre" ? "Hombre" : "Mujer"}, {fd.edad} años, {fd.peso}kg, {fd.altura}cm
              {fd.tipoCuerpo && ` · ${fd.tipoCuerpo}`}<br />
              Nivel {fd.nivel} · {fd.posicion === "drive" ? "Drive" : fd.posicion === "reves" ? "Revés" : "Ambas posiciones"}
              {fd.experiencia && ` · ${fd.experiencia === "menos1" ? "<1 año" : fd.experiencia === "1a3" ? "1-3 años" : fd.experiencia === "3a5" ? "3-5 años" : "5+ años"}`}<br />
              {fd.lesiones && `Lesiones: ${fd.lesiones} · `}
              Objetivo: {fd.objetivo} · {fd.diasSemana} días/semana · {fd.minutos} min/sesión
            </p>
          </div>}
        </>}

        {/* Navigation */}
        <div style={{ display: "flex", gap: 10, marginTop: 28 }}>
          {step > 0 && <Btn onClick={() => setStep(step - 1)} style={{ flex: 1 }}>Atrás</Btn>}
          {step < 3 ? (
            <Btn primary full onClick={() => setStep(step + 1)}
              disabled={step === 0 ? !fd.edad : step === 1 ? !fd.nivel || !fd.posicion : step === 2 ? !fd.nivelFitness : false}
              style={{ flex: 2 }}>Siguiente</Btn>
          ) : (
            <Btn primary full onClick={handleCheckout}
              disabled={!fd.objetivo || !fd.diasSemana || !fd.email}
              style={{ flex: 2 }}>
              Pagar {PLANS.find(p => p.id === selPlan)?.price}€ — Ir a checkout
            </Btn>
          )}
        </div>
        <p style={{ fontSize: 10, color: C.textDim, textAlign: "center", marginTop: 12 }}>
          {step < 3 ? `Paso ${step + 1} de 4` : "Pago seguro con Stripe · Recibirás tu plan en 24-48h"}
        </p>
      </section>}

      {/* Footer */}
      <footer style={{ borderTop: `1px solid ${C.border}`, padding: "24px 20px", textAlign: "center" }}>
        <img src="/logo.png" alt="Fitness Pádel" style={{ height: 40, margin: "0 auto 8px", display: "block" }} />
        <p style={{ fontSize: 12, color: C.textDim, margin: "0 0 4px" }}>© 2026 Fitness Pádel · Entrenamiento personalizado por especialistas</p>
        <p style={{ fontSize: 11, color: C.textDim, margin: 0 }}>info@fitness-padel.com · www.fitness-padel.com</p>
      </footer>
    </div>
  );
}
