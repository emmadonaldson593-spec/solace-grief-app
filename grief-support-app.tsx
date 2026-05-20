import { useState, useEffect, useRef } from "react";

// ─── Design Tokens ────────────────────────────────────────────────────────────
// Aesthetic: "Candlelit Sanctuary" — warm ivory + deep forest + soft blush
// Fonts: Cormorant Garamond (display, elegance) + DM Sans (body, approachable)
// Feel: a private reading room with low warm light, velvet, pressed botanicals

const C = {
  ivoryLight:  "#FAF7F2",
  ivory:       "#F5F0E8",
  ivoryDeep:   "#EDE5D8",
  parchment:   "#E8DFD0",
  forest:      "#2D4A35",
  forestMid:   "#3D6147",
  forestSoft:  "#5A7D62",
  forestLight: "#8AAF92",
  forestPale:  "#C4D9C8",
  forestGhost: "#EAF2EB",
  blush:       "#E8C4BC",
  blushSoft:   "#F5E8E4",
  gold:        "#C4974A",
  goldSoft:    "#E8D4A8",
  goldPale:    "#F5EDD8",
  slate:       "#5A6B5C",
  slateLight:  "#8A9E8C",
  fog:         "#B8CAB8",
  shadow:      "rgba(45,74,53,0.08)",
  shadowDeep:  "rgba(45,74,53,0.16)",
};

// ─── Data ─────────────────────────────────────────────────────────────────────
const quotes = [
  { text: "Grief is the price we pay for love.", author: "Queen Elizabeth II" },
  { text: "What we have once enjoyed we can never lose. All that we love deeply becomes a part of us.", author: "Helen Keller" },
  { text: "The pain passes, but the beauty remains.", author: "Pierre-Auguste Renoir" },
  { text: "Grief is not a disorder, a disease or a sign of weakness. It is an emotional, physical and spiritual necessity.", author: "Doug Manning" },
  { text: "You don't get over it, you get through it.", author: "Unknown" },
  { text: "There is no grief like the grief that does not speak.", author: "Henry Wadsworth Longfellow" },
  { text: "Tears are the silent language of grief.", author: "Voltaire" },
  { text: "Although the world is full of suffering, it is also full of the overcoming of it.", author: "Helen Keller" },
  { text: "Even the darkest night will end and the sun will rise.", author: "Victor Hugo" },
  { text: "Healing doesn't mean the damage never existed. It means the damage no longer controls your life.", author: "Unknown" },
  { text: "Be gentle with yourself. You are a child of the universe, no less than the trees and the stars.", author: "Max Ehrmann" },
  { text: "The wound is the place where the Light enters you.", author: "Rumi" },
  { text: "You are allowed to be both a masterpiece and a work in progress.", author: "Sophia Bush" },
  { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "Give sorrow words; the grief that does not speak whispers the o'erfraught heart and bids it break.", author: "Shakespeare" },
];

const selfCarePrompts = [
  { icon: "💧", title: "Drink Water",     tip: "Grief is physically exhausting. One gentle glass at a time." },
  { icon: "🌿", title: "Step Outside",    tip: "Two minutes of fresh air can ease the heaviness in your chest." },
  { icon: "🛁", title: "Gentle Hygiene",  tip: "A warm shower is an act of compassion toward yourself." },
  { icon: "🍵", title: "Eat Something",   tip: "Your body needs tending even when your heart doesn't want to." },
  { icon: "🛏️", title: "Rest",            tip: "Lying down is not giving up. It is restoration." },
  { icon: "📞", title: "Reach Out",       tip: "One message to someone who cares. You don't have to explain." },
  { icon: "✍️", title: "Journal",         tip: "Three words about right now. No sentences needed." },
  { icon: "🎵", title: "Listen to Music", tip: "Let a song hold you for a few minutes." },
];

const BREATHING_PHASES = [
  { label: "Breathe In",  duration: 4, color: "#8AAF92", glow: "rgba(138,175,146,0.3)" },
  { label: "Hold",        duration: 4, color: "#C4974A", glow: "rgba(196,151,74,0.25)" },
  { label: "Breathe Out", duration: 6, color: "#7A9EB8", glow: "rgba(122,158,184,0.3)" },
  { label: "Hold",        duration: 2, color: "#B89AB8", glow: "rgba(184,154,184,0.25)" },
];

const AVATAR_COLORS = ["#5A7D62","#7A94A8","#A87878","#A89050","#7878A8","#6A8A78","#8A7068","#6A7880"];
const AVATAR_NAMES  = ["Willow","River","Sage","Dawn","Reed","Fern","Ash","Iris","Vale","Lark","Cove","Rain"];
function randomFrom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

// ─── Shared UI primitives ─────────────────────────────────────────────────────
const Divider = () => (
  <div style={{ display:"flex", alignItems:"center", gap:"0.75rem", margin:"1.5rem 0" }}>
    <div style={{ flex:1, height:1, background:`linear-gradient(to right, transparent, ${C.parchment})` }}/>
    <div style={{ width:5, height:5, borderRadius:"50%", background:C.gold, opacity:0.6 }}/>
    <div style={{ flex:1, height:1, background:`linear-gradient(to left, transparent, ${C.parchment})` }}/>
  </div>
);

const SectionIntro = ({ children }) => (
  <p style={{ fontFamily:"'DM Sans',sans-serif", color:C.slateLight, fontSize:"0.88rem", lineHeight:1.75, marginBottom:"1.5rem", fontStyle:"italic" }}>
    {children}
  </p>
);

// ─── Breathing ────────────────────────────────────────────────────────────────
function BreathingExercise() {
  const [active,    setActive]    = useState(false);
  const [phase,     setPhase]     = useState(0);
  const [countdown, setCountdown] = useState(BREATHING_PHASES[0].duration);
  const [cycles,    setCycles]    = useState(0);
  const intervalRef = useRef(null);
  const phaseRef    = useRef(0);
  const countRef    = useRef(BREATHING_PHASES[0].duration);

  useEffect(() => {
    if (active) {
      intervalRef.current = setInterval(() => {
        countRef.current -= 1;
        setCountdown(countRef.current);
        if (countRef.current <= 0) {
          const next = (phaseRef.current + 1) % BREATHING_PHASES.length;
          if (next === 0) setCycles(c => c + 1);
          phaseRef.current = next;
          countRef.current = BREATHING_PHASES[next].duration;
          setPhase(next);
          setCountdown(countRef.current);
        }
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [active]);

  const stop = () => {
    setActive(false); clearInterval(intervalRef.current);
    phaseRef.current = 0; countRef.current = BREATHING_PHASES[0].duration;
    setPhase(0); setCountdown(BREATHING_PHASES[0].duration);
  };

  const current  = BREATHING_PHASES[phase];
  const progress = 1 - countdown / current.duration;
  const r = 84;

  return (
    <div style={{ textAlign:"center", padding:"1.5rem 0.5rem 1rem" }}>
      <SectionIntro>
        Breathing is the simplest act of coming back to yourself.<br/>
        Let this gentle rhythm anchor you to right now.
      </SectionIntro>

      {/* Breathing circle */}
      <div style={{ position:"relative", width:220, height:220, margin:"0 auto 2.5rem" }}>
        {/* Outer glow ring */}
        <div style={{
          position:"absolute", inset:-12, borderRadius:"50%",
          background: active ? `radial-gradient(circle, ${current.glow} 0%, transparent 70%)` : "transparent",
          transition:"background 1.5s ease",
        }}/>
        {/* SVG ring */}
        <svg width="220" height="220" style={{ position:"absolute", inset:0, transform:"rotate(-90deg)" }}>
          <circle cx="110" cy="110" r={r} fill="none" stroke={C.ivoryDeep} strokeWidth="3"/>
          <circle cx="110" cy="110" r={r} fill="none"
            stroke={active ? current.color : C.fog}
            strokeWidth="3"
            strokeDasharray={`${2*Math.PI*r}`}
            strokeDashoffset={`${2*Math.PI*r*(1-progress)}`}
            style={{ transition:"stroke-dashoffset 0.95s linear, stroke 0.8s ease" }}
            strokeLinecap="round"
          />
        </svg>
        {/* Inner pulsing orb */}
        <div style={{
          position:"absolute", top:"50%", left:"50%",
          transform:"translate(-50%,-50%)",
          width:  active ? (phase===0?"135px":phase===2?"105px":"122px") : "115px",
          height: active ? (phase===0?"135px":phase===2?"105px":"122px") : "115px",
          borderRadius:"50%",
          background: active
            ? `radial-gradient(circle at 40% 35%, ${current.color}55 0%, ${current.color}18 60%, transparent 100%)`
            : `radial-gradient(circle at 40% 35%, ${C.ivoryDeep}88 0%, ${C.ivory}22 100%)`,
          boxShadow: active ? `0 0 40px ${current.glow}` : "none",
          transition:"all 1s ease",
          display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:"0.2rem",
        }}>
          <span style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"0.95rem", color: active ? current.color : C.slate, fontWeight:500, letterSpacing:"0.05em", transition:"color 0.8s ease" }}>
            {active ? current.label : "Ready"}
          </span>
          <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"2.2rem", color: active ? C.forest : C.fog, fontWeight:300, lineHeight:1, transition:"color 0.8s ease" }}>
            {countdown}
          </span>
        </div>
      </div>

      {cycles > 0 && (
        <p style={{ fontFamily:"'Cormorant Garamond',serif", color:C.gold, fontSize:"0.95rem", fontStyle:"italic", marginBottom:"1rem", letterSpacing:"0.04em" }}>
          {cycles} breath cycle{cycles>1?"s":""} complete
        </p>
      )}

      <div style={{ display:"flex", justifyContent:"center", gap:"1rem" }}>
        {!active ? (
          <button onClick={() => setActive(true)} style={{
            background:`linear-gradient(135deg, ${C.forest}, ${C.forestMid})`,
            color:C.ivory, border:"none", borderRadius:"60px",
            padding:"0.9rem 3rem", fontFamily:"'Cormorant Garamond',serif",
            fontSize:"1.1rem", fontWeight:600, cursor:"pointer", letterSpacing:"0.08em",
            boxShadow:`0 6px 28px ${C.shadowDeep}, 0 2px 8px ${C.shadow}`,
            transition:"all 0.3s ease",
          }}>Begin</button>
        ) : (
          <button onClick={stop} style={{
            background:"transparent", color:C.slateLight,
            border:`1.5px solid ${C.forestPale}`, borderRadius:"60px",
            padding:"0.9rem 3rem", fontFamily:"'Cormorant Garamond',serif",
            fontSize:"1.1rem", cursor:"pointer", letterSpacing:"0.05em",
            transition:"all 0.3s ease",
          }}>Pause</button>
        )}
      </div>

      <Divider/>
      <p style={{ fontFamily:"'DM Sans',sans-serif", color:C.fog, fontSize:"0.75rem", letterSpacing:"0.12em" }}>
        4 IN · 4 HOLD · 6 OUT · 2 HOLD
      </p>
    </div>
  );
}

// ─── Quotes ───────────────────────────────────────────────────────────────────
function QuotesSection() {
  const [idx,       setIdx]       = useState(() => Math.floor(Math.random()*quotes.length));
  const [fading,    setFading]    = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResp,    setAiResp]    = useState(null);
  const [aiOpen,    setAiOpen]    = useState(false);

  const changeQuote = dir => {
    setFading(true);
    setTimeout(() => { setIdx(i => (i+dir+quotes.length)%quotes.length); setFading(false); }, 350);
  };

  const askSupport = async () => {
    setAiLoading(true); setAiOpen(true); setAiResp(null);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({
          model:"claude-sonnet-4-20250514", max_tokens:800,
          system:`You are a gentle, compassionate grief support companion. Speak with warmth, care, and quiet wisdom. Never minimize pain. Offer real, grounded comfort in 3-4 sentences. Never start with 'I'.`,
          messages:[{ role:"user", content:`I'm grieving. The quote I'm reading: "${quotes[idx].text}" — ${quotes[idx].author}. Please offer me a gentle, personal word of support.` }]
        })
      });
      const data = await res.json();
      setAiResp(data.content?.map(b=>b.text||"").join("")||"Take a slow breath. You are not alone.");
    } catch { setAiResp("Take a slow breath. You are not alone in this moment."); }
    setAiLoading(false);
  };

  return (
    <div style={{ padding:"1rem 0.5rem" }}>
      <SectionIntro>Words that have carried others through the dark. May one of these find you where you are.</SectionIntro>

      {/* Quote card */}
      <div style={{
        position:"relative", borderRadius:"20px", overflow:"hidden",
        background:`linear-gradient(145deg, ${C.goldPale}, ${C.ivoryLight})`,
        border:`1px solid ${C.goldSoft}`,
        padding:"2.5rem 2rem 2rem",
        marginBottom:"1.5rem",
        opacity: fading ? 0 : 1,
        transition:"opacity 0.35s ease",
        boxShadow:`0 4px 24px ${C.shadow}`,
      }}>
        {/* Decorative corner */}
        <div style={{ position:"absolute", top:0, right:0, width:80, height:80, background:`radial-gradient(circle at top right, ${C.goldSoft}66, transparent 65%)` }}/>
        <div style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"4.5rem", color:C.gold, lineHeight:0.6, marginBottom:"1.25rem", opacity:0.6 }}>"</div>
        <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.25rem", color:C.forest, lineHeight:1.75, fontStyle:"italic", margin:"0 0 1.25rem", fontWeight:500 }}>
          {quotes[idx].text}
        </p>
        <div style={{ display:"flex", alignItems:"center", gap:"0.6rem" }}>
          <div style={{ width:28, height:1, background:C.gold, opacity:0.5 }}/>
          <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.78rem", color:C.gold, margin:0, letterSpacing:"0.1em", textTransform:"uppercase" }}>
            {quotes[idx].author}
          </p>
        </div>
      </div>

      {/* Nav */}
      <div style={{ display:"flex", gap:"0.75rem", marginBottom:"1.25rem" }}>
        {[["← Previous", -1],["Next →", 1]].map(([label, dir]) => (
          <button key={label} onClick={() => changeQuote(dir)} style={{
            flex:1, background:"white", border:`1.5px solid ${C.forestPale}`,
            borderRadius:"12px", padding:"0.8rem", fontFamily:"'DM Sans',sans-serif",
            fontSize:"0.85rem", color:C.forestSoft, cursor:"pointer",
            transition:"all 0.2s ease",
            boxShadow:`0 2px 8px ${C.shadow}`,
          }}>{label}</button>
        ))}
      </div>

      {/* AI support button */}
      <button onClick={askSupport} style={{
        width:"100%",
        background:`linear-gradient(135deg, ${C.forest}, ${C.forestMid})`,
        color:C.ivory, border:"none", borderRadius:"14px", padding:"1rem 1.5rem",
        fontFamily:"'Cormorant Garamond',serif", fontSize:"1.05rem", fontWeight:600,
        cursor:"pointer", letterSpacing:"0.06em",
        boxShadow:`0 6px 24px ${C.shadowDeep}`,
        display:"flex", alignItems:"center", justifyContent:"center", gap:"0.6rem",
      }}>
        <span style={{ fontSize:"0.9rem" }}>✦</span> Receive a word of comfort
      </button>

      {/* AI response */}
      {aiOpen && (
        <div style={{
          marginTop:"1.25rem",
          background:`linear-gradient(145deg, ${C.forestGhost}, ${C.ivoryLight})`,
          border:`1px solid ${C.forestPale}`,
          borderRadius:"16px", padding:"1.5rem",
          animation:"slideUp 0.45s ease",
        }}>
          <div style={{ display:"flex", alignItems:"center", gap:"0.5rem", marginBottom:"0.75rem" }}>
            <div style={{ width:6, height:6, borderRadius:"50%", background:C.forestLight }}/>
            <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.7rem", color:C.forestLight, letterSpacing:"0.1em", textTransform:"uppercase" }}>
              A gentle word
            </span>
          </div>
          {aiLoading ? (
            <div style={{ display:"flex", gap:"5px", alignItems:"center", padding:"0.5rem 0" }}>
              {[0,1,2].map(i=>(
                <div key={i} style={{ width:7, height:7, borderRadius:"50%", background:C.forestLight, animation:`breathDot 1.4s ${i*0.2}s infinite ease-in-out` }}/>
              ))}
            </div>
          ) : (
            <p style={{ fontFamily:"'Cormorant Garamond',serif", color:C.forest, fontSize:"1.08rem", lineHeight:1.8, margin:0, fontStyle:"italic" }}>{aiResp}</p>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Self Care ────────────────────────────────────────────────────────────────
function SelfCareSection() {
  const [checked, setChecked] = useState({});
  const toggle = i => setChecked(p => ({ ...p, [i]:!p[i] }));
  const count = Object.values(checked).filter(Boolean).length;

  return (
    <div style={{ padding:"1rem 0.5rem" }}>
      <SectionIntro>
        On the hardest days, small acts of tending are profound. Tick what you've managed today — there is no right amount.
      </SectionIntro>

      {count > 0 && (
        <div style={{
          background:`linear-gradient(135deg, ${C.forestGhost}, ${C.ivoryLight})`,
          border:`1px solid ${C.forestPale}`, borderRadius:"14px",
          padding:"1rem 1.25rem", marginBottom:"1.5rem",
          display:"flex", alignItems:"center", gap:"0.75rem",
          animation:"slideUp 0.3s ease",
        }}>
          <span style={{ fontSize:"1.1rem" }}>🌱</span>
          <p style={{ fontFamily:"'Cormorant Garamond',serif", color:C.forest, fontSize:"1rem", margin:0, fontStyle:"italic" }}>
            You have tended to yourself {count} time{count>1?"s":""} today. That is enough.
          </p>
        </div>
      )}

      <div style={{ display:"flex", flexDirection:"column", gap:"0.65rem" }}>
        {selfCarePrompts.map((item, i) => (
          <div key={i} onClick={() => toggle(i)} style={{
            display:"flex", alignItems:"center", gap:"1rem",
            padding:"1rem 1.25rem",
            background: checked[i]
              ? `linear-gradient(135deg, ${C.forestGhost}, ${C.ivoryLight})`
              : "white",
            border: `1.5px solid ${checked[i] ? C.forestPale : C.ivoryDeep}`,
            borderRadius:"14px", cursor:"pointer",
            transition:"all 0.25s ease",
            boxShadow: checked[i] ? "none" : `0 2px 8px ${C.shadow}`,
          }}>
            <span style={{ fontSize:"1.35rem", flexShrink:0, opacity: checked[i] ? 0.5 : 1, transition:"opacity 0.3s" }}>{item.icon}</span>
            <div style={{ flex:1 }}>
              <p style={{
                fontFamily:"'DM Sans',sans-serif", fontSize:"0.92rem", fontWeight:500,
                color: checked[i] ? C.fog : C.forest,
                margin:"0 0 0.15rem",
                textDecoration: checked[i] ? "line-through" : "none",
                transition:"all 0.3s",
              }}>{item.title}</p>
              <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.78rem", color:C.slateLight, margin:0, lineHeight:1.5 }}>{item.tip}</p>
            </div>
            <div style={{
              width:22, height:22, borderRadius:"50%", flexShrink:0,
              border:`2px solid ${checked[i] ? C.forestMid : C.forestPale}`,
              background: checked[i] ? C.forestMid : "transparent",
              display:"flex", alignItems:"center", justifyContent:"center",
              transition:"all 0.25s ease",
            }}>
              {checked[i] && <span style={{ color:"white", fontSize:"0.72rem", fontWeight:700 }}>✓</span>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Release ──────────────────────────────────────────────────────────────────
function ReleaseSection() {
  const [text,      setText]     = useState("");
  const [stage,     setStage]    = useState("write");
  const [released,  setReleased] = useState([]);
  const [particles, setParticles]= useState([]);

  const handleRelease = () => {
    if (!text.trim()) return;
    setStage("releasing");
    setParticles(Array.from({length:24}, (_,i) => ({
      id:i, x:15+Math.random()*70, delay:Math.random()*1.6,
      size:3+Math.random()*9, hue:150+Math.random()*80, opacity:0.5+Math.random()*0.4,
    })));
    setTimeout(() => {
      setReleased(prev => [{
        id:Date.now(),
        preview: text.trim().slice(0,58)+(text.trim().length>58?"…":""),
        date: new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}),
        time: new Date().toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"}),
      }, ...prev]);
      setText(""); setParticles([]); setStage("released");
    }, 3400);
  };

  return (
    <div style={{ padding:"1rem 0.5rem" }}>
      <SectionIntro>
        Write what is living inside you — fears, love, anger, the unsaid. Then release it. It does not need to be perfect. It just needs to leave you.
      </SectionIntro>

      {/* Write */}
      {stage === "write" && (
        <div style={{ animation:"slideUp 0.4s ease" }}>
          <div style={{ position:"relative", marginBottom:"1.25rem" }}>
            {/* Paper texture */}
            <div style={{ position:"absolute", inset:0, borderRadius:"18px", background:`linear-gradient(175deg, #FFFEFC, ${C.ivory})`, border:`1px solid ${C.parchment}`, boxShadow:`0 4px 20px ${C.shadow}, inset 0 1px 0 rgba(255,255,255,0.9)`, pointerEvents:"none" }}/>
            {/* Ruled lines */}
            <div style={{ position:"absolute", top:0, left:0, right:0, bottom:0, borderRadius:"18px", backgroundImage:`repeating-linear-gradient(transparent, transparent 31px, ${C.ivoryDeep} 31px, ${C.ivoryDeep} 32px)`, backgroundPosition:"0 50px", opacity:0.5, pointerEvents:"none" }}/>
            {/* Red margin line */}
            <div style={{ position:"absolute", top:0, bottom:0, left:"3rem", width:"1px", background:C.blush, opacity:0.4, borderRadius:"1px", pointerEvents:"none" }}/>
            <textarea value={text} onChange={e=>setText(e.target.value)} placeholder="What needs to leave you today…"
              style={{ position:"relative", width:"100%", minHeight:230, padding:"1.5rem 1.5rem 1.5rem 3.75rem", background:"transparent", border:"none", outline:"none", fontFamily:"'Cormorant Garamond',serif", fontSize:"1.05rem", color:C.forest, lineHeight:"32px", resize:"vertical", zIndex:1 }}
            />
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:"0.75rem" }}>
            <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.68rem", color:C.fog, letterSpacing:"0.06em" }}>{text.length}</span>
            <button onClick={handleRelease} disabled={!text.trim()} style={{
              flex:1,
              background: text.trim()
                ? `linear-gradient(135deg, #6A8EB8, #4A6A9A)`
                : C.ivoryDeep,
              color: text.trim() ? "white" : C.fog,
              border:"none", borderRadius:"14px", padding:"1rem",
              fontFamily:"'Cormorant Garamond',serif", fontSize:"1.05rem", fontWeight:600,
              cursor: text.trim() ? "pointer" : "not-allowed",
              letterSpacing:"0.06em",
              boxShadow: text.trim() ? "0 6px 24px rgba(106,142,184,0.35)" : "none",
              transition:"all 0.3s ease",
            }}>
              🕊 Release to the Universe
            </button>
          </div>
        </div>
      )}

      {/* Releasing animation */}
      {stage === "releasing" && (
        <div style={{ position:"relative", minHeight:300, borderRadius:"22px", overflow:"hidden", background:"linear-gradient(180deg,#080c14 0%,#0e1828 50%,#0a1824 100%)", display:"flex", alignItems:"center", justifyContent:"center" }}>
          {/* Stars */}
          {Array.from({length:45}).map((_,i) => (
            <div key={i} style={{ position:"absolute", width:i%6===0?2.5:1, height:i%6===0?2.5:1, background:i%8===0?"#FFE8B4":"white", borderRadius:"50%", top:`${(i*11+3)%100}%`, left:`${(i*17+9)%100}%`, opacity:0.1+(i%7)*0.12, animation:`twinkle ${1+i%4*0.5}s ${i%5*0.3}s infinite ease-in-out alternate` }}/>
          ))}
          {/* Particles */}
          {particles.map(p=>(
            <div key={p.id} style={{ position:"absolute", bottom:"15%", left:`${p.x}%`, width:p.size, height:p.size, borderRadius:"50%", background:`hsla(${p.hue},55%,72%,${p.opacity})`, animation:`riseUp 3.4s ${p.delay}s ease-out forwards`, filter:"blur(0.5px)" }}/>
          ))}
          {/* Content */}
          <div style={{ zIndex:2, textAlign:"center", padding:"2rem" }}>
            <div style={{ fontSize:"3.5rem", marginBottom:"1.25rem", display:"inline-block", animation:"floatDove 3.4s ease-out forwards" }}>🕊</div>
            <p style={{ fontFamily:"'Cormorant Garamond',serif", color:"#C4D4F2", fontSize:"1.2rem", fontStyle:"italic", lineHeight:1.8, margin:0 }}>
              Your words are rising gently<br/>
              <span style={{ fontSize:"0.88rem", color:"#607090", letterSpacing:"0.06em" }}>to be received by the universe</span>
            </p>
          </div>
        </div>
      )}

      {/* Released */}
      {stage === "released" && (
        <div style={{ animation:"slideUp 0.5s ease" }}>
          <div style={{ background:`linear-gradient(145deg, #EEF2FF, #E8EDFE)`, border:"1px solid #C4D0F0", borderRadius:"20px", padding:"2.25rem 2rem", textAlign:"center", marginBottom:"1.5rem", boxShadow:`0 4px 20px rgba(100,130,200,0.1)` }}>
            <div style={{ fontSize:"2.8rem", marginBottom:"0.75rem" }}>✨</div>
            <h3 style={{ fontFamily:"'Cormorant Garamond',serif", color:"#3A4E80", fontSize:"1.4rem", fontWeight:500, margin:"0 0 0.5rem" }}>Released.</h3>
            <p style={{ fontFamily:"'DM Sans',sans-serif", color:"#7A8EB8", fontSize:"0.85rem", lineHeight:1.7, margin:0, fontStyle:"italic" }}>
              Those words no longer need to live inside you alone.<br/>The universe has received them.
            </p>
          </div>
          <button onClick={() => setStage("write")} style={{ width:"100%", background:"white", border:`1.5px solid ${C.forestPale}`, borderRadius:"12px", padding:"0.9rem", fontFamily:"'DM Sans',sans-serif", fontSize:"0.9rem", color:C.forestSoft, cursor:"pointer", marginBottom:"1.5rem", transition:"all 0.2s ease" }}>
            + Write something else
          </button>
          {released.length > 0 && (
            <>
              <Divider/>
              <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.65rem", color:C.fog, letterSpacing:"0.12em", textTransform:"uppercase", marginBottom:"0.75rem" }}>Released</p>
              <div style={{ display:"flex", flexDirection:"column", gap:"0.5rem" }}>
                {released.map(r=>(
                  <div key={r.id} style={{ display:"flex", alignItems:"center", gap:"0.75rem", padding:"0.85rem 1rem", background:C.ivoryLight, border:`1px solid ${C.ivoryDeep}`, borderRadius:"12px" }}>
                    <span style={{ fontSize:"0.9rem", opacity:0.6 }}>🕊</span>
                    <p style={{ flex:1, fontFamily:"'Cormorant Garamond',serif", fontSize:"0.88rem", color:C.slateLight, fontStyle:"italic", margin:0, overflow:"hidden", whiteSpace:"nowrap", textOverflow:"ellipsis" }}>{r.preview}</p>
                    <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.62rem", color:C.fog, margin:0, textAlign:"right", lineHeight:1.5, flexShrink:0 }}>{r.date}<br/>{r.time}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Community Room ───────────────────────────────────────────────────────────
function CommunitySection() {
  const [messages,     setMessages]    = useState([]);
  const [input,        setInput]       = useState("");
  const [nickname,     setNickname]    = useState(null);
  const [avatarColor,  setAvatarColor] = useState(C.forestMid);
  const [nameInput,    setNameInput]   = useState("");
  const [loading,      setLoading]     = useState(false);
  const [saving,       setSaving]      = useState(false);
  const [lastPoll,     setLastPoll]    = useState(null);
  const endRef  = useRef(null);
  const pollRef = useRef(null);

  useEffect(() => {
    (async () => {
      try {
        const r = await window.storage.get("community:nickname");
        if (r) { const d=JSON.parse(r.value); setNickname(d.name); setAvatarColor(d.color); }
      } catch {}
      loadMessages();
    })();
    return () => clearInterval(pollRef.current);
  }, []);

  useEffect(() => {
    if (!nickname) return;
    pollRef.current = setInterval(loadMessages, 10000);
    return () => clearInterval(pollRef.current);
  }, [nickname]);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior:"smooth" }); }, [messages]);

  const loadMessages = async () => {
    setLoading(true);
    try {
      const r = await window.storage.get("community:messages", true);
      if (r) { setMessages(JSON.parse(r.value)); setLastPoll(new Date()); }
    } catch {}
    setLoading(false);
  };

  const saveMessages = async msgs => {
    const trimmed = msgs.slice(-120);
    await window.storage.set("community:messages", JSON.stringify(trimmed), true);
  };

  const joinCommunity = async () => {
    const name  = nameInput.trim() || randomFrom(AVATAR_NAMES);
    const color = randomFrom(AVATAR_COLORS);
    try { await window.storage.set("community:nickname", JSON.stringify({name,color})); } catch {}
    setNickname(name); setAvatarColor(color); setNameInput("");
    const joinMsg = { id:Date.now(), author:name, color, text:`${name} has gently entered the room`, time:new Date().toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"}), system:true };
    try {
      const r = await window.storage.get("community:messages", true);
      const existing = r ? JSON.parse(r.value) : [];
      const updated  = [...existing, joinMsg];
      await saveMessages(updated); setMessages(updated);
    } catch {}
  };

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || saving) return;
    setSaving(true); setInput("");
    const newMsg = { id:Date.now(), author:nickname, color:avatarColor, text, time:new Date().toLocaleTimeString("en-GB",{hour:"2-digit",minute:"2-digit"}), system:false };
    try {
      const r = await window.storage.get("community:messages", true);
      const existing = r ? JSON.parse(r.value) : [];
      const updated  = [...existing, newMsg];
      await saveMessages(updated); setMessages(updated);
    } catch { setMessages(prev => [...prev, newMsg]); }
    setSaving(false);
  };

  // Join screen
  if (!nickname) return (
    <div style={{ padding:"1rem 0.5rem", animation:"slideUp 0.4s ease" }}>
      {/* Decorative header */}
      <div style={{ textAlign:"center", marginBottom:"2rem" }}>
        <div style={{ width:60, height:60, borderRadius:"50%", background:`linear-gradient(135deg,${C.forestGhost},${C.ivoryDeep})`, border:`1.5px solid ${C.forestPale}`, margin:"0 auto 1rem", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1.75rem", boxShadow:`0 4px 16px ${C.shadow}` }}>🫂</div>
        <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"1.6rem", fontWeight:500, color:C.forest, margin:"0 0 0.5rem" }}>The Gathering Room</h3>
        <p style={{ fontFamily:"'DM Sans',sans-serif", color:C.slateLight, fontSize:"0.85rem", lineHeight:1.75, maxWidth:320, margin:"0 auto" }}>
          A quiet, shared space for those who are grieving. Everyone here understands the weight you carry.
        </p>
      </div>

      <div style={{ background:`linear-gradient(145deg,${C.forestGhost},${C.ivoryLight})`, border:`1px solid ${C.forestPale}`, borderRadius:"18px", padding:"1.75rem", marginBottom:"1.25rem", boxShadow:`0 4px 16px ${C.shadow}` }}>
        <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"0.98rem", color:C.forestSoft, lineHeight:1.7, fontStyle:"italic", margin:"0 0 1.25rem" }}>
          Choose a name for this space. It can be a feeling, a word, anything. No real names needed here.
        </p>
        <input value={nameInput} onChange={e=>setNameInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&joinCommunity()} placeholder="Your name here… or leave blank"
          style={{ width:"100%", border:`1.5px solid ${C.forestPale}`, borderRadius:"12px", padding:"0.9rem 1.1rem", fontFamily:"'Cormorant Garamond',serif", fontSize:"1rem", color:C.forest, background:"white", outline:"none", marginBottom:"1rem", boxSizing:"border-box" }}
        />
        <button onClick={joinCommunity} style={{ width:"100%", background:`linear-gradient(135deg,${C.forest},${C.forestMid})`, color:C.ivory, border:"none", borderRadius:"12px", padding:"1rem", fontFamily:"'Cormorant Garamond',serif", fontSize:"1.05rem", fontWeight:600, cursor:"pointer", letterSpacing:"0.06em", boxShadow:`0 6px 24px ${C.shadowDeep}` }}>
          Enter the Room
        </button>
      </div>

      <div style={{ background:C.ivoryLight, border:`1px solid ${C.ivoryDeep}`, borderRadius:"14px", padding:"1rem 1.25rem" }}>
        <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.78rem", color:C.fog, lineHeight:1.65, margin:0 }}>
          🕊 This is an anonymous, gentle space. Messages are shared with all visitors. Please be kind — everyone here is carrying something heavy.
        </p>
      </div>
    </div>
  );

  // Chat screen
  return (
    <div style={{ display:"flex", flexDirection:"column", padding:"0.25rem 0" }}>
      {/* Room bar */}
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"1rem", padding:"0.75rem 1rem", background:`linear-gradient(135deg,${C.forestGhost},${C.ivoryLight})`, borderRadius:"14px", border:`1px solid ${C.forestPale}` }}>
        <div style={{ display:"flex", alignItems:"center", gap:"0.6rem" }}>
          <div style={{ width:8, height:8, borderRadius:"50%", background:C.forestLight, boxShadow:`0 0 8px ${C.forestLight}`, animation:"pulse 2.5s infinite ease-in-out" }}/>
          <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.65rem", color:C.forestSoft, letterSpacing:"0.1em", textTransform:"uppercase" }}>The Gathering Room</span>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:"0.5rem" }}>
          <div style={{ width:30, height:30, borderRadius:"50%", background:avatarColor, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"0.62rem", color:"white", fontFamily:"'DM Sans',sans-serif", fontWeight:700, boxShadow:`0 2px 8px ${C.shadow}` }}>
            {nickname.slice(0,2).toUpperCase()}
          </div>
          <span style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"0.92rem", color:C.forest, fontStyle:"italic" }}>{nickname}</span>
        </div>
      </div>

      {/* Messages */}
      <div style={{ overflowY:"auto", minHeight:260, maxHeight:340, display:"flex", flexDirection:"column", gap:"0.65rem", padding:"0.25rem 0" }}>
        {loading && messages.length===0 && (
          <div style={{ textAlign:"center", padding:"3rem 1rem" }}>
            <div style={{ display:"flex", gap:"5px", justifyContent:"center", marginBottom:"0.75rem" }}>
              {[0,1,2].map(i=><div key={i} style={{ width:6, height:6, borderRadius:"50%", background:C.forestPale, animation:`breathDot 1.4s ${i*0.2}s infinite ease-in-out` }}/>)}
            </div>
            <p style={{ fontFamily:"'Cormorant Garamond',serif", color:C.fog, fontSize:"0.95rem", fontStyle:"italic" }}>Finding the room…</p>
          </div>
        )}
        {!loading && messages.length===0 && (
          <div style={{ textAlign:"center", padding:"3rem 1rem" }}>
            <div style={{ fontSize:"2rem", marginBottom:"0.75rem", opacity:0.5 }}>🌿</div>
            <p style={{ fontFamily:"'Cormorant Garamond',serif", color:C.fog, fontSize:"1rem", fontStyle:"italic", lineHeight:1.7 }}>
              The room is quiet right now.<br/>Be the first to leave a light on for others.
            </p>
          </div>
        )}

        {messages.map(msg => msg.system ? (
          <div key={msg.id} style={{ textAlign:"center", padding:"0.3rem 0" }}>
            <span style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"0.8rem", color:C.fog, fontStyle:"italic" }}>{msg.text}</span>
          </div>
        ) : (
          <div key={msg.id} style={{ display:"flex", flexDirection: msg.author===nickname?"row-reverse":"row", gap:"0.6rem", alignSelf: msg.author===nickname?"flex-end":"flex-start", maxWidth:"90%" }}>
            {/* Avatar */}
            <div style={{ width:32, height:32, borderRadius:"50%", background:msg.color, flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"0.62rem", color:"white", fontFamily:"'DM Sans',sans-serif", fontWeight:700, marginTop:"2px", boxShadow:`0 2px 6px ${C.shadow}` }}>
              {msg.author.slice(0,2).toUpperCase()}
            </div>
            {/* Bubble */}
            <div style={{ display:"flex", flexDirection:"column", gap:"0.2rem", alignItems: msg.author===nickname?"flex-end":"flex-start" }}>
              <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.62rem", color:C.fog, letterSpacing:"0.04em" }}>
                {msg.author} · {msg.time}
              </span>
              <div style={{
                background: msg.author===nickname
                  ? `linear-gradient(135deg,${C.forest},${C.forestMid})`
                  : `linear-gradient(145deg,${C.goldPale},${C.ivoryLight})`,
                color: msg.author===nickname ? C.ivory : C.forest,
                borderRadius: msg.author===nickname ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                padding:"0.8rem 1rem",
                fontFamily:"'Cormorant Garamond',serif", fontSize:"0.98rem", lineHeight:1.65,
                border: msg.author!==nickname ? `1px solid ${C.goldSoft}` : "none",
                boxShadow:`0 2px 10px ${C.shadow}`,
              }}>{msg.text}</div>
            </div>
          </div>
        ))}
        <div ref={endRef}/>
      </div>

      {/* Input area */}
      <div style={{ marginTop:"0.75rem" }}>
        {lastPoll && (
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"0.6rem" }}>
            <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.7rem", color:C.fog, fontStyle:"italic" }}>
              {messages.filter(m=>!m.system).length} message{messages.filter(m=>!m.system).length!==1?"s":""}
            </span>
            <button onClick={loadMessages} style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.65rem", color:C.forestSoft, background:"none", border:`1px solid ${C.forestPale}`, borderRadius:"20px", padding:"0.25rem 0.75rem", cursor:"pointer", letterSpacing:"0.06em" }}>
              ↻ refresh
            </button>
          </div>
        )}
        <div style={{ display:"flex", gap:"0.65rem", alignItems:"flex-end" }}>
          <textarea value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendMessage();}}} placeholder="Share something with the room…" rows={2}
            style={{ flex:1, border:`1.5px solid ${C.forestPale}`, borderRadius:"14px", padding:"0.8rem 1rem", fontFamily:"'Cormorant Garamond',serif", fontSize:"0.98rem", color:C.forest, background:C.ivoryLight, outline:"none", resize:"none", lineHeight:1.55, boxSizing:"border-box" }}
          />
          <button onClick={sendMessage} disabled={saving||!input.trim()} style={{ background:(saving||!input.trim())?C.forestPale:`linear-gradient(135deg,${C.forest},${C.forestMid})`, color:C.ivory, border:"none", borderRadius:"12px", width:44, height:44, cursor:(saving||!input.trim())?"not-allowed":"pointer", fontSize:"1.1rem", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, boxShadow:(saving||!input.trim())?"none":`0 4px 14px ${C.shadowDeep}`, transition:"all 0.2s" }}>→</button>
        </div>
        <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.7rem", color:C.fog, marginTop:"0.5rem", fontStyle:"italic", textAlign:"center" }}>
          Be gentle. Everyone here is carrying something.
        </p>
      </div>
    </div>
  );
}

// ─── Solace Chat ──────────────────────────────────────────────────────────────
function TalkSection() {
  const [messages, setMessages] = useState([]);
  const [input,    setInput]    = useState("");
  const [loading,  setLoading]  = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior:"smooth" }); }, [messages, loading]);

  const send = async () => {
    const text = input.trim();
    if (!text||loading) return;
    const next = [...messages, {role:"user",content:text}];
    setMessages(next); setInput(""); setLoading(true);
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({
          model:"claude-sonnet-4-20250514", max_tokens:1000,
          system:`You are a deeply compassionate grief support companion named Solace. You listen with your whole heart. You never rush healing, never minimize pain, and never offer hollow platitudes. You speak gently, warmly, and with real human presence. Keep responses to 3-5 sentences — present, warm, and never clinical.`,
          messages: next.map(m=>({role:m.role,content:m.content}))
        })
      });
      const data = await res.json();
      setMessages(prev=>[...prev,{role:"assistant",content:data.content?.map(b=>b.text||"").join("")||"I am here with you."}]);
    } catch { setMessages(prev=>[...prev,{role:"assistant",content:"I am here with you. You are not alone."}]); }
    setLoading(false);
  };

  return (
    <div style={{ display:"flex", flexDirection:"column" }}>
      <SectionIntro>Solace is here to listen — without judgment, without rushing. Say whatever needs to be said.</SectionIntro>
      <div style={{ overflowY:"auto", minHeight:230, maxHeight:340, display:"flex", flexDirection:"column", gap:"0.75rem", padding:"0.25rem 0" }}>
        {messages.length===0 && (
          <div style={{ fontFamily:"'Cormorant Garamond',serif", color:C.fog, fontSize:"1.05rem", fontStyle:"italic", textAlign:"center", padding:"2.5rem 1rem", lineHeight:1.7 }}>
            You can begin wherever you are…
          </div>
        )}
        {messages.map((m,i)=>(
          <div key={i} style={{
            alignSelf: m.role==="user"?"flex-end":"flex-start", maxWidth:"88%",
            background: m.role==="user"
              ? `linear-gradient(135deg,${C.forest},${C.forestMid})`
              : `linear-gradient(145deg,${C.goldPale},${C.ivoryLight})`,
            color: m.role==="user" ? C.ivory : C.forest,
            borderRadius: m.role==="user"?"18px 18px 4px 18px":"18px 18px 18px 4px",
            padding:"0.9rem 1.15rem",
            fontFamily:"'Cormorant Garamond',serif", fontSize:"1rem", lineHeight:1.7,
            border: m.role==="assistant" ? `1px solid ${C.goldSoft}` : "none",
            boxShadow:`0 2px 12px ${C.shadow}`,
          }}>{m.content}</div>
        ))}
        {loading && (
          <div style={{ alignSelf:"flex-start", background:`linear-gradient(145deg,${C.goldPale},${C.ivoryLight})`, borderRadius:"18px 18px 18px 4px", padding:"0.9rem 1.15rem", border:`1px solid ${C.goldSoft}`, display:"flex", gap:"5px", alignItems:"center" }}>
            {[0,1,2].map(i=><div key={i} style={{ width:7, height:7, borderRadius:"50%", background:C.forestLight, animation:`breathDot 1.4s ${i*0.22}s infinite ease-in-out` }}/>)}
          </div>
        )}
        <div ref={endRef}/>
      </div>
      <div style={{ display:"flex", gap:"0.75rem", marginTop:"1rem" }}>
        <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Tell me how you are feeling…"
          style={{ flex:1, border:`1.5px solid ${C.forestPale}`, borderRadius:"50px", padding:"0.85rem 1.3rem", fontFamily:"'Cormorant Garamond',serif", fontSize:"0.98rem", color:C.forest, background:C.ivoryLight, outline:"none", boxSizing:"border-box" }}
        />
        <button onClick={send} style={{ background:loading?C.forestPale:`linear-gradient(135deg,${C.forest},${C.forestMid})`, color:C.ivory, border:"none", borderRadius:"50%", width:46, height:46, cursor:loading?"not-allowed":"pointer", fontSize:"1.1rem", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, boxShadow:loading?"none":`0 4px 16px ${C.shadowDeep}`, transition:"all 0.2s" }}>→</button>
      </div>
    </div>
  );
}

// ─── Tabs ─────────────────────────────────────────────────────────────────────
const tabs = [
  { id:"breathe",   label:"Breathe",  icon:"🌿" },
  { id:"quotes",    label:"Quotes",   icon:"✦"  },
  { id:"care",      label:"Care",     icon:"🌸"  },
  { id:"release",   label:"Release",  icon:"🕊"  },
  { id:"community", label:"Room",     icon:"🫂"  },
  { id:"talk",      label:"Solace",   icon:"💬"  },
];

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function SolaceApp() {
  const [activeTab, setActiveTab] = useState("breathe");

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300;1,400&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }

        body {
          background: #F0EBE1;
          background-image:
            radial-gradient(ellipse 80% 60% at 20% 10%, rgba(138,175,146,0.12) 0%, transparent 50%),
            radial-gradient(ellipse 60% 50% at 85% 80%, rgba(196,151,74,0.08) 0%, transparent 50%);
          min-height: 100vh;
        }

        @keyframes slideUp   { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:none} }
        @keyframes fadeIn    { from{opacity:0} to{opacity:1} }
        @keyframes twinkle   { from{opacity:0.1;transform:scale(0.7)} to{opacity:0.9;transform:scale(1.2)} }
        @keyframes riseUp    { 0%{transform:translateY(0) scale(1);opacity:var(--op,0.7)} 100%{transform:translateY(-300px) scale(0.05);opacity:0} }
        @keyframes floatDove { 0%{transform:translateY(0) scale(1);opacity:1} 60%{transform:translateY(-24px) scale(1.15);opacity:1} 100%{transform:translateY(-65px) scale(0.75);opacity:0.05} }
        @keyframes pulse     { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.4;transform:scale(0.75)} }
        @keyframes breathDot { 0%,80%,100%{transform:scale(0.55);opacity:0.3} 40%{transform:scale(1.1);opacity:1} }
        @keyframes shimmer   { 0%{background-position:200% center} 100%{background-position:-200% center} }

        ::-webkit-scrollbar { width:3px; }
        ::-webkit-scrollbar-track { background:transparent; }
        ::-webkit-scrollbar-thumb { background:${C.forestPale}; border-radius:4px; }

        input::placeholder  { color:${C.fog}; font-style:italic; }
        textarea::placeholder { color:${C.fog}; font-style:italic; }

        button:hover { opacity:0.88; }
      `}</style>

      <div style={{ minHeight:"100vh", display:"flex", flexDirection:"column", alignItems:"center", padding:"2rem 1rem 6rem", fontFamily:"'DM Sans',sans-serif" }}>

        {/* ── Hero Header ── */}
        <div style={{ width:"100%", maxWidth:500, marginBottom:"2.5rem", textAlign:"center", animation:"slideUp 0.7s ease" }}>

          {/* Candle glow orb */}
          <div style={{ position:"relative", display:"inline-block", marginBottom:"1.25rem" }}>
            <div style={{ width:72, height:72, borderRadius:"50%", background:`linear-gradient(145deg,${C.goldPale},${C.ivoryDeep})`, border:`1px solid ${C.goldSoft}`, margin:"0 auto", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"2rem", boxShadow:`0 8px 32px rgba(196,151,74,0.25), 0 2px 8px ${C.shadow}` }}>
              🕯
            </div>
            <div style={{ position:"absolute", inset:-8, borderRadius:"50%", background:"radial-gradient(circle, rgba(196,151,74,0.15) 0%, transparent 70%)", pointerEvents:"none" }}/>
          </div>

          <h1 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:"3rem", fontWeight:500, color:C.forest, lineHeight:1.1, marginBottom:"0.4rem", letterSpacing:"0.04em" }}>
            Solace
          </h1>
          <p style={{ fontFamily:"'Cormorant Garamond',serif", color:C.gold, fontSize:"1rem", fontStyle:"italic", marginBottom:"0.25rem", letterSpacing:"0.06em" }}>
            A sanctuary for grief
          </p>
          <p style={{ fontFamily:"'DM Sans',sans-serif", color:C.slateLight, fontSize:"0.82rem", lineHeight:1.6 }}>
            You are safe here. Take all the time you need.
          </p>
        </div>

        {/* ── Main Card ── */}
        <div style={{
          width:"100%", maxWidth:500,
          background:"rgba(255,253,248,0.92)",
          backdropFilter:"blur(20px)",
          borderRadius:"28px",
          boxShadow:`0 20px 60px ${C.shadowDeep}, 0 4px 16px ${C.shadow}, inset 0 1px 0 rgba(255,255,255,0.9)`,
          border:`1px solid rgba(255,255,255,0.7)`,
          overflow:"hidden",
          animation:"slideUp 0.8s ease",
        }}>

          {/* Top border accent */}
          <div style={{ height:3, background:`linear-gradient(90deg, transparent, ${C.gold}88, ${C.forestLight}88, ${C.gold}88, transparent)` }}/>

          {/* Tab navigation */}
          <div style={{ display:"grid", gridTemplateColumns:"repeat(6,1fr)", background:`rgba(${C.ivoryLight},0.5)`, borderBottom:`1px solid ${C.ivoryDeep}` }}>
            {tabs.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
                background: activeTab===tab.id ? "rgba(255,253,248,0.95)" : "transparent",
                border:"none",
                borderBottom: activeTab===tab.id ? `2px solid ${C.gold}` : "2px solid transparent",
                padding:"0.85rem 0.1rem 0.7rem",
                cursor:"pointer", transition:"all 0.25s ease",
                display:"flex", flexDirection:"column", alignItems:"center", gap:"0.25rem",
                boxShadow: activeTab===tab.id ? `0 2px 0 ${C.gold}22` : "none",
              }}>
                <span style={{ fontSize:"0.88rem", lineHeight:1, filter: activeTab===tab.id ? "none" : "grayscale(0.3) opacity(0.7)" }}>
                  {tab.icon}
                </span>
                <span style={{
                  fontFamily:"'DM Sans',sans-serif", fontSize:"0.48rem", letterSpacing:"0.08em",
                  textTransform:"uppercase",
                  color: activeTab===tab.id ? C.forest : C.fog,
                  fontWeight: activeTab===tab.id ? 600 : 400,
                  transition:"color 0.25s",
                }}>
                  {tab.label}
                </span>
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div style={{ padding:"1.75rem 1.5rem 2rem" }}>
            {activeTab==="breathe"   && <BreathingExercise key="b"/>}
            {activeTab==="quotes"    && <QuotesSection     key="q"/>}
            {activeTab==="care"      && <SelfCareSection   key="c"/>}
            {activeTab==="release"   && <ReleaseSection    key="r"/>}
            {activeTab==="community" && <CommunitySection  key="com"/>}
            {activeTab==="talk"      && <TalkSection       key="t"/>}
          </div>

          {/* Bottom border accent */}
          <div style={{ height:2, background:`linear-gradient(90deg, transparent, ${C.forestPale}66, transparent)` }}/>
        </div>

        {/* ── Footer ── */}
        <div style={{ maxWidth:500, marginTop:"2.5rem", textAlign:"center", animation:"slideUp 1s ease" }}>
          <div style={{ display:"flex", alignItems:"center", gap:"0.75rem", justifyContent:"center", marginBottom:"0.75rem" }}>
            <div style={{ flex:1, height:1, background:`linear-gradient(to right, transparent, ${C.forestPale})` }}/>
            <span style={{ fontFamily:"'Cormorant Garamond',serif", color:C.gold, fontSize:"0.85rem", fontStyle:"italic" }}>a gentle reminder</span>
            <div style={{ flex:1, height:1, background:`linear-gradient(to left, transparent, ${C.forestPale})` }}/>
          </div>
          <p style={{ fontFamily:"'DM Sans',sans-serif", fontSize:"0.78rem", color:C.fog, lineHeight:1.7 }}>
            If you are struggling, please reach out to a grief counsellor<br/>or someone you trust. You do not have to carry this alone.
          </p>
        </div>

      </div>
    </>
  );
}
