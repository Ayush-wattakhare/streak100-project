import { useState, useEffect, useRef } from "react";

const FONT = "https://fonts.googleapis.com/css2?family=Syne:wght@600;700;800&family=DM+Sans:wght@400;500;600&display=swap";

const P = {
  bg:"#070710", card:"#0f0f1c", card2:"#151525", border:"#1e1e32",
  text:"#f0f0f8", sub:"#9090b0", dim:"#252538",
  orange:"#FF6B35", purple:"#7C6EFF", teal:"#00D4AA",
  gold:"#F7B731", pink:"#FF3B8B", green:"#22d17a", red:"#ff4d6d",
};

const GS = `
  *{box-sizing:border-box;margin:0;padding:0}
  body{background:${P.bg};font-family:'DM Sans',sans-serif;color:${P.text};overflow-x:hidden}
  input,textarea{outline:none;font-family:'DM Sans',sans-serif}
  button{cursor:pointer;font-family:'DM Sans',sans-serif}
  ::-webkit-scrollbar{width:3px;height:3px}
  ::-webkit-scrollbar-track{background:${P.bg}}
  ::-webkit-scrollbar-thumb{background:${P.dim};border-radius:4px}
  @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
  @keyframes spin{to{transform:rotate(360deg)}}
  @keyframes pulse{0%,100%{opacity:1}50%{opacity:.35}}
  @keyframes slideUp{from{transform:translateY(100%);opacity:0}to{transform:translateY(0);opacity:1}}
  @keyframes pop{0%{transform:scale(.88);opacity:0}100%{transform:scale(1);opacity:1}}
  @keyframes livePulse{0%,100%{box-shadow:0 0 8px ${P.red}80}50%{box-shadow:0 0 24px ${P.red}cc}}
  .fu{animation:fadeUp .36s cubic-bezier(.2,0,.2,1) both}
  .fu1{animation-delay:.05s}.fu2{animation-delay:.1s}.fu3{animation-delay:.15s}.fu4{animation-delay:.2s}
  
  /* Responsive Utilities */
  @media (max-width: 768px) {
    body { font-size: 14px; }
    .hide-mobile { display: none !important; }
    .mobile-full { width: 100% !important; }
    .mobile-stack { flex-direction: column !important; }
    .mobile-p-sm { padding: 12px !important; }
    .mobile-text-sm { font-size: 12px !important; }
  }
  @media (min-width: 769px) {
    .hide-desktop { display: none !important; }
  }
`;

/* ── ICONS ─────────────────────────────────────────────────── */
const Ic = ({ n, s = 18, c = "currentColor" }) => {
  const paths = {
    home:    <><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></>,
    fire:    <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>,
    map:     <><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></>,
    users:   <><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></>,
    user:    <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
    msg:     <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>,
    plus:    <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,
    bell:    <><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></>,
    pin:     <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></>,
    x:       <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>,
    send:    <><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></>,
    search:  <><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>,
    heart:   <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>,
    reply:   <><polyline points="9 17 4 12 9 7"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/></>,
    back:    <><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></>,
    lock:    <><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></>,
    mail:    <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></>,
    eye:     <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>,
    zap:     <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>,
    star:    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>,
    clock:   <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
    phone:   <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.09 6.09l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>,
    settings:<><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></>,
    mic:     <><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></>,
    globe:   <><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></>,
    calendar:<><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>,
    edit:    <><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></>,
    adduser: <><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></>,
    stop:    <rect x="3" y="3" width="18" height="18" rx="2"/>,
    play:    <polygon points="5 3 19 12 5 21 5 3"/>,
  };
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" stroke={c} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" fill="none">
      {paths[n]}
    </svg>
  );
};

/* ── HELPERS ────────────────────────────────────────────────── */
const pct = (v, t = 100) => Math.min(100, Math.round((v / t) * 100));
const avColor = t => { const c = [P.orange, P.purple, P.teal, P.gold, P.pink, P.green, "#38bdf8", "#a78bfa"]; return c[(t?.charCodeAt(0) || 0) % c.length]; };
const fmtLive = ms => { if (ms <= 0) return "00:00:00"; const s = Math.floor(ms / 1000), m = Math.floor(s / 60), h = Math.floor(m / 60); return `${String(h).padStart(2,"0")}:${String(m%60).padStart(2,"0")}:${String(s%60).padStart(2,"0")}`; };
const fmtCountdown = d => { const ms = d - Date.now(); if (ms <= 0) return "Started"; const h = Math.floor(ms / 3600000), m = Math.floor((ms % 3600000) / 60000); return h > 24 ? `${Math.floor(h/24)}d left` : `${h}h ${m}m`; };

/* ── DATA ───────────────────────────────────────────────────── */
const ME = {
  name:"Arjun Sharma", username:"arjun_s", avatar:"AS", email:"arjun@example.com",
  streak:47, level:7, xp:2340, xpNext:3000, badges:9,
  completedChallenges:3, friends:12, joinedDate:"Jan 2025",
  badgeList:[
    {name:"Week Warrior", icon:"⚡", desc:"7-day streak",  color:P.gold},
    {name:"Month Master", icon:"🌙", desc:"30-day streak", color:P.purple},
    {name:"Bronze",       icon:"🥉", desc:"10 check-ins",  color:"#cd7f32"},
    {name:"Silver",       icon:"🥈", desc:"30 check-ins",  color:"#a0a0c0"},
    {name:"GPS Pro",      icon:"📡", desc:"Fitness verified", color:P.teal},
    {name:"Social 🦋",   icon:"🦋", desc:"10+ friends",   color:P.pink},
  ],
};
const DEMO = { ...ME, name:"Demo User", username:"demo", isDemo:true, avatar:"DU" };

const mkChallenges = () => [
  {
    id:"c1", title:"Morning Run 5K", emoji:"🏃", category:"Fitness", color:P.orange,
    mode:"competitive", desc:"Run 5km every morning. GPS verified check-in required.",
    participants:1284, myProgress:47, streak:47, duration:100,
    isJoined:true, isCreator:false, requiresLocation:true, visibility:"public",
    checkedInToday:false, reminderTime:"06:30", startMode:"now",
    scheduledStart:null, liveStarted:true, liveStartTime:Date.now()-3600000*2,
    deadline:new Date(Date.now()+3600000*2),
    leaderboard:[
      {name:"Priya M.", avatar:"PM", progress:82, streak:82, badges:4},
      {name:"Rahul K.", avatar:"RK", progress:79, streak:79, badges:3},
      {name:"Arjun S.", avatar:"AS", progress:47, streak:47, badges:5, isMe:true},
      {name:"Sneha P.", avatar:"SP", progress:45, streak:45, badges:3},
      {name:"Dev B.",   avatar:"DB", progress:39, streak:37, badges:2},
    ],
    groupChat:[
      {id:"gc1", user:"Priya M.", avatar:"PM", text:"Hit a new PB today — 5.2km in 28 min! 🔥", time:"2h ago", likes:8, liked:false, replies:[
        {id:"r1", user:"Arjun S.", avatar:"AS", text:"That's insane! I'm still at 5K exactly 😅", time:"1h ago", likes:2, liked:false},
      ]},
      {id:"gc2", user:"Dev B.",   avatar:"DB", text:"Missed yesterday due to rain 😭 Streak reset!", time:"5h ago", likes:3, liked:true,  replies:[]},
      {id:"gc3", user:"Sneha P.", avatar:"SP", text:"Anyone running at 6AM tomorrow? Virtual group run! 🏃‍♀️", time:"8h ago", likes:11, liked:false, replies:[]},
    ],
  },
  {
    id:"c2", title:"Daily Meditation", emoji:"🧘", category:"Wellness", color:P.purple,
    mode:"solo", desc:"15 minutes of mindfulness every day. Track your mental clarity.",
    participants:3471, myProgress:28, streak:28, duration:60,
    isJoined:true, isCreator:true, requiresLocation:false, visibility:"public",
    checkedInToday:true, reminderTime:"07:00", startMode:"now",
    scheduledStart:null, liveStarted:false, liveStartTime:null,
    deadline:new Date(Date.now()+3600000*18),
    leaderboard:[], groupChat:[
      {id:"gc4", user:"Sneha P.", avatar:"SP", text:"Wim Hof breathing before meditation is a game changer! 🧠", time:"1d ago", likes:14, liked:false, replies:[]},
    ],
  },
  {
    id:"c3", title:"Code Every Day", emoji:"💻", category:"Learning", color:P.teal,
    mode:"competitive", desc:"Build something every day. Push to GitHub. Ship it.",
    participants:892, myProgress:0, streak:0, duration:100,
    isJoined:false, isCreator:false, requiresLocation:false, visibility:"public",
    checkedInToday:false, reminderTime:"09:00", startMode:"scheduled",
    scheduledStart:new Date(Date.now()+3600000*5), liveStarted:false, liveStartTime:null,
    deadline:new Date(Date.now()+3600000*23),
    leaderboard:[
      {name:"Aisha B.", avatar:"AB", progress:64, streak:64, badges:4},
      {name:"Tom R.",   avatar:"TR", progress:61, streak:61, badges:3},
    ],
    groupChat:[],
  },
  {
    id:"c4", title:"Read 30 Min Daily", emoji:"📚", category:"Learning", color:P.gold,
    mode:"solo", desc:"30 minutes of reading — any book, any genre.",
    participants:2109, myProgress:0, streak:0, duration:30,
    isJoined:false, isCreator:false, requiresLocation:false, visibility:"public",
    checkedInToday:false, reminderTime:"20:00", startMode:"now",
    scheduledStart:null, liveStarted:false, liveStartTime:null,
    deadline:new Date(Date.now()+3600000*47),
    leaderboard:[], groupChat:[],
  },
  {
    id:"c5", title:"Cold Shower Challenge", emoji:"🚿", category:"Wellness", color:"#38bdf8",
    mode:"competitive", desc:"End every shower cold for 100 days. Builds resilience.",
    participants:567, myProgress:0, streak:0, duration:100,
    isJoined:false, isCreator:false, requiresLocation:false, visibility:"public",
    checkedInToday:false, reminderTime:"08:00", startMode:"now",
    scheduledStart:null, liveStarted:false, liveStartTime:null,
    deadline:new Date(Date.now()+3600000*0.4),
    leaderboard:[], groupChat:[],
  },
];

const mkFriends = () => [
  {id:"f1", name:"Priya Mehta",  username:"priya_m", avatar:"PM", online:true,  streak:82, mutual:2},
  {id:"f2", name:"Rahul Kumar",  username:"rahul_k", avatar:"RK", online:false, streak:61, mutual:1},
  {id:"f3", name:"Sneha Patil",  username:"sneha_p", avatar:"SP", online:true,  streak:39, mutual:3},
  {id:"f4", name:"Dev Bansal",   username:"dev_b",   avatar:"DB", online:false, streak:24, mutual:1},
  {id:"f5", name:"Kavya Nair",   username:"kavya_n", avatar:"KN", online:true,  streak:15, mutual:0},
];

const mkDMs = () => ({
  f1:[
    {id:"m1", from:"f1", text:"Did you see Priya hit 82 days? 🤯",  time:"10:32 AM", read:true},
    {id:"m2", from:"me", text:"I know!! Still at 47 lmao 😅",        time:"10:34 AM", read:true},
    {id:"m3", from:"f1", text:"Weekend group run? You free? 🏃",     time:"10:35 AM", read:false},
  ],
  f2:[
    {id:"m4", from:"me", text:"Hey bro, streak going well?",         time:"Yesterday", read:true},
    {id:"m5", from:"f2", text:"Tough week but not missed a day! 💪", time:"Yesterday", read:true},
  ],
  f3:[{id:"m6", from:"f3", text:"Thanks for the meditation tips! 🙏", time:"2d ago", read:true}],
});

const SEARCH_POOL = [
  {id:"s1", name:"Kavya Singh", username:"kavya_s", avatar:"KS", streak:44},
  {id:"s2", name:"Rohan Das",   username:"rohan_d", avatar:"RD", streak:20},
  {id:"s3", name:"Meera Joshi", username:"meera_j", avatar:"MJ", streak:67},
];

const AI_TIPS = {
  Fitness:     ["Increase distance by 10% each week — the golden progressive overload rule.", "Lay your shoes by the bed. Visual cues cut friction by 40%.", "80% easy runs, 20% intense. Prevents burnout and injury."],
  Wellness:    ["Anchor your habit to brushing teeth — same trigger, every day.", "4-7-8 breathing primes your nervous system in under 2 minutes.", "Track mood before & after to prove the practice is working."],
  Learning:    ["Pomodoro: 25 min deep work, 5 min break. Optimal for retention.", "Build in public — social accountability doubles completion rates.", "Review yesterday's work for 5 min before starting new material."],
  Creativity:  ["One constraint per session creates more than total freedom.", "Morning pages unlock creative blocks before logic brain wakes up."],
  Productivity:["Weekly Sunday review: what worked, what didn't, #1 priority.", "Time-block your challenge like a non-negotiable meeting."],
};

/* ── ATOMS ──────────────────────────────────────────────────── */
const Av = ({ t, s = 40, online, hl }) => {
  const c = avColor(t);
  return (
    <div style={{ position:"relative", flexShrink:0 }}>
      <div style={{ width:s, height:s, borderRadius:"50%", background:`${c}22`, border:`2px solid ${hl ? c : c+"55"}`, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:s*0.34, color:c }}>
        {t}
      </div>
      {online !== undefined && (
        <div style={{ position:"absolute", bottom:1, right:1, width:10, height:10, borderRadius:"50%", background:online ? P.green : P.dim, border:`2px solid ${P.bg}` }}/>
      )}
    </div>
  );
};

const Ring = ({ val, total = 100, s = 76, stroke = 6, color = P.orange }) => {
  const r = (s - stroke) / 2, circ = 2 * Math.PI * r, off = circ - (val / total) * circ;
  return (
    <svg width={s} height={s} style={{ transform:"rotate(-90deg)", flexShrink:0 }}>
      <circle cx={s/2} cy={s/2} r={r} fill="none" stroke={`${color}25`} strokeWidth={stroke}/>
      <circle cx={s/2} cy={s/2} r={r} fill="none" stroke={color} strokeWidth={stroke} strokeDasharray={circ} strokeDashoffset={off} strokeLinecap="round" style={{ transition:"stroke-dashoffset .9s cubic-bezier(.4,0,.2,1)" }}/>
    </svg>
  );
};

const Card = ({ children, style: sx = {}, glow, onClick }) => (
  <div onClick={onClick} style={{ background:P.card, border:`1px solid ${glow ? glow+"55" : P.border}`, borderRadius:18, cursor:onClick ? "pointer" : "default", boxShadow:glow ? `0 0 24px ${glow}22` : "none", transition:"border-color .2s", ...sx }}>
    {children}
  </div>
);

const Badge = ({ children, color = P.orange, bg }) => (
  <span style={{ background:bg || `${color}20`, border:`1px solid ${color}44`, borderRadius:7, padding:"3px 9px", fontSize:11, color, fontWeight:600, whiteSpace:"nowrap", display:"inline-flex", alignItems:"center", gap:3 }}>
    {children}
  </span>
);

const Btn = ({ label, onClick, color = P.orange, outline, disabled, icon, small, full }) => (
  <button onClick={onClick} disabled={disabled} style={{ background:outline ? `${color}18` : color, border:`1px solid ${outline ? color+"55" : color}`, borderRadius:12, padding:small ? "8px 14px" : "11px 20px", color:outline ? color : "#000", fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:small ? 12 : 14, display:"inline-flex", alignItems:"center", gap:6, opacity:disabled ? 0.4 : 1, transition:"all .15s", width:full ? "100%" : undefined, justifyContent:full ? "center" : undefined }}>
    {icon && <Ic n={icon} s={small ? 13 : 15} c={outline ? color : "#000"}/>}{label}
  </button>
);

const Inp = ({ placeholder, value, onChange, icon, type = "text", multiline, label }) => (
  <div>
    {label && <div style={{ color:P.sub, fontSize:11, fontWeight:600, textTransform:"uppercase", letterSpacing:".07em", marginBottom:7 }}>{label}</div>}
    <div style={{ position:"relative" }}>
      {icon && <div style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:P.sub, pointerEvents:"none" }}><Ic n={icon} s={15}/></div>}
      {multiline
        ? <textarea placeholder={placeholder} value={value} onChange={onChange} rows={3} style={{ width:"100%", background:P.card2, border:`1px solid ${P.border}`, borderRadius:12, padding:"11px 13px", color:P.text, fontSize:14, resize:"vertical" }}/>
        : <input type={type} placeholder={placeholder} value={value} onChange={onChange} style={{ width:"100%", background:P.card2, border:`1px solid ${P.border}`, borderRadius:12, padding:"11px 13px", paddingLeft:icon ? "38px" : "13px", color:P.text, fontSize:14 }}/>
      }
    </div>
  </div>
);

const Toast = ({ msg, onDone }) => {
  useEffect(() => { const t = setTimeout(onDone, 2600); return () => clearTimeout(t); }, []);
  return (
    <div style={{ position:"fixed", bottom:90, left:"50%", transform:"translateX(-50%)", background:P.orange, color:"#000", borderRadius:14, padding:"11px 22px", fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:14, zIndex:999, boxShadow:`0 8px 28px ${P.orange}55`, animation:"slideUp .3s", whiteSpace:"nowrap" }}>
      {msg}
    </div>
  );
};

/* ══════════════════════════════════════════════════════════
   AUTH
══════════════════════════════════════════════════════════ */
function AuthPage({ onLogin }) {
  const [tab, setTab] = useState("login");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [uname, setUname] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const go = async () => {
    setErr("");
    setLoading(true);

    try {
      if (tab === "login") {
        // Demo account check
        if (email === "demo" || email === "demo@example.com") { 
          onLogin(DEMO); 
          setLoading(false);
          return; 
        }

        // Validation
        if (!email || !pass) { 
          setErr("Please fill all fields"); 
          setLoading(false);
          return; 
        }

        // Call login API
        const { authAPI } = await import('./api.js');
        const data = await authAPI.login(email, pass);
        
        // Success - login user
        onLogin({
          id: data.user.id,
          name: data.user.username,
          username: data.user.username,
          email: data.user.email,
          level: data.user.level || 1,
          xp: data.user.xp || 0,
          xpNext: 3000,
          avatar: data.user.username.substring(0, 2).toUpperCase(),
          streak: data.user.streak || 0,
          badges: 0,
          completedChallenges: 0,
          friends: 0,
          joinedDate: new Date(data.user.created_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
          badgeList: [],
        });
      } else {
        // Register validation
        if (uname.length < 3) { 
          setErr("Username needs 3+ characters"); 
          setLoading(false);
          return; 
        }
        if (!/\S+@\S+/.test(email)) { 
          setErr("Invalid email address"); 
          setLoading(false);
          return; 
        }
        if (pass.length < 6) { 
          setErr("Password needs 6+ characters"); 
          setLoading(false);
          return; 
        }

        // Call register API
        const { authAPI } = await import('./api.js');
        const data = await authAPI.register(uname, email, pass);
        
        // Success - switch to login tab
        setTab("login");
        setErr("");
        setEmail(email);
        setPass("");
        setUname("");
        setLoading(false);
        
        // Show success message
        alert("Account created successfully! Please login.");
        return;
      }
    } catch (error) {
      console.error('Auth error:', error);
      setErr(error.message || "Authentication failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight:"100vh", background:P.bg, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:24, position:"relative", overflow:"hidden" }}>
      <style>{`@import url('${FONT}');${GS}`}</style>
      <div style={{ position:"fixed", top:"10%", left:"50%", transform:"translateX(-50%)", width:600, height:600, background:`radial-gradient(circle,${P.orange}10,transparent 65%)`, pointerEvents:"none" }}/>
      <div style={{ position:"fixed", bottom:"5%", right:"5%", width:300, height:300, background:`radial-gradient(circle,${P.purple}08,transparent 65%)`, pointerEvents:"none" }}/>

      <div style={{ width:"100%", maxWidth:400, position:"relative", zIndex:1 }}>
        <div style={{ textAlign:"center", marginBottom:36 }}>
          <div style={{ fontSize:48, marginBottom:10 }}>🔥</div>
          <h1 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:30, color:P.text, letterSpacing:"-.02em" }}>Streak<span style={{ color:P.orange }}>100</span></h1>
          <p style={{ color:P.sub, fontSize:14, marginTop:6 }}>Build habits that last 100 days</p>
        </div>

        <Card>
          <div style={{ display:"flex", borderBottom:`1px solid ${P.border}` }}>
            {["login","register"].map(t => (
              <button key={t} onClick={() => { setTab(t); setErr(""); }} style={{ flex:1, padding:"15px", background:"none", border:"none", color:tab===t ? P.orange : P.sub, fontSize:14, fontWeight:600, fontFamily:"'Syne',sans-serif", textTransform:"capitalize", borderBottom:`2px solid ${tab===t ? P.orange : "transparent"}`, transition:"all .2s" }}>{t}</button>
            ))}
          </div>
          <div style={{ padding:24, display:"flex", flexDirection:"column", gap:14 }}>
            {tab === "register" && <Inp placeholder="Username (min 3 chars)" value={uname} onChange={e => setUname(e.target.value)} icon="user"/>}
            <Inp placeholder="Email address" value={email} onChange={e => setEmail(e.target.value)} icon="mail" type="email"/>
            <Inp placeholder="Password (min 6 chars)" value={pass} onChange={e => setPass(e.target.value)} icon="lock" type="password"/>
            {err && <div style={{ color:P.red, fontSize:13, textAlign:"center" }}>{err}</div>}
            <Btn label={loading ? "Loading..." : (tab === "login" ? "Sign In →" : "Create Account →")} onClick={go} full disabled={loading}/>
            {tab === "login" && <>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}><div style={{ flex:1, height:1, background:P.border }}/><span style={{ color:P.sub, fontSize:12 }}>or</span><div style={{ flex:1, height:1, background:P.border }}/></div>
              <button onClick={() => onLogin(DEMO)} style={{ background:"transparent", border:`1px solid ${P.border}`, borderRadius:12, padding:"11px", color:P.sub, fontSize:14, display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}><Ic n="eye" s={15} c={P.sub}/>Try Demo Account</button>
            </>}
          </div>
        </Card>
        <p style={{ color:P.dim, fontSize:11, textAlign:"center", marginTop:14 }}>JWT · Bcrypt · Rate limiting · CORS protected</p>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   LIVE TIMER
══════════════════════════════════════════════════════════ */
function LiveTimer({ challenge: ch, isCreator, onStart, onStop }) {
  const [elapsed, setElapsed] = useState(ch.liveStarted ? Date.now() - ch.liveStartTime : 0);
  const [countdown, setCountdown] = useState(
    ch.startMode === "scheduled" && ch.scheduledStart && !ch.liveStarted
      ? Math.max(0, new Date(ch.scheduledStart) - Date.now()) : 0
  );

  useEffect(() => {
    if (!ch.liveStarted) return;
    const id = setInterval(() => setElapsed(Date.now() - ch.liveStartTime), 1000);
    return () => clearInterval(id);
  }, [ch.liveStarted, ch.liveStartTime]);

  useEffect(() => {
    if (ch.startMode !== "scheduled" || !ch.scheduledStart || ch.liveStarted) return;
    const id = setInterval(() => setCountdown(Math.max(0, new Date(ch.scheduledStart) - Date.now())), 1000);
    return () => clearInterval(id);
  }, [ch.startMode, ch.scheduledStart, ch.liveStarted]);

  const isScheduled = ch.startMode === "scheduled" && ch.scheduledStart && !ch.liveStarted;

  return (
    <Card style={{ padding:"16px 18px", marginBottom:14, background:ch.liveStarted ? `${ch.color}0a` : isScheduled ? `${P.gold}08` : undefined, border:`1px solid ${ch.liveStarted ? ch.color+"44" : isScheduled ? P.gold+"33" : P.border}` }}>
      <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10 }}>
        <div style={{ width:10, height:10, borderRadius:"50%", background:ch.liveStarted ? P.red : isScheduled ? P.gold : P.dim, animation:ch.liveStarted ? "pulse 1.2s infinite" : undefined }}/>
        <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:12, color:ch.liveStarted ? P.red : isScheduled ? P.gold : P.sub, textTransform:"uppercase", letterSpacing:".06em" }}>
          {ch.liveStarted ? "🔴 Live Now" : isScheduled ? "⏳ Scheduled" : "⏹ Not Started"}
        </span>
      </div>

      {ch.liveStarted && (
        <div style={{ textAlign:"center", marginBottom:12 }}>
          <div style={{ fontFamily:"'Syne',sans-serif", fontSize:34, fontWeight:800, color:ch.color, letterSpacing:"-.02em" }}>{fmtLive(elapsed)}</div>
          <div style={{ color:P.sub, fontSize:12, marginTop:4 }}>challenge running</div>
        </div>
      )}

      {isScheduled && (
        <div style={{ textAlign:"center", marginBottom:12 }}>
          <div style={{ color:P.sub, fontSize:12, marginBottom:4 }}>Starts in</div>
          <div style={{ fontFamily:"'Syne',sans-serif", fontSize:28, fontWeight:800, color:P.gold }}>{fmtLive(countdown)}</div>
          <div style={{ color:P.sub, fontSize:11, marginTop:4 }}>
            {new Date(ch.scheduledStart).toLocaleString("en-IN", { dateStyle:"medium", timeStyle:"short" })}
          </div>
        </div>
      )}

      {!ch.liveStarted && !isScheduled && (
        <p style={{ color:P.sub, fontSize:13, marginBottom:10 }}>Creator will start the live timer when ready.</p>
      )}

      {isCreator && (
        <div>
          {!ch.liveStarted
            ? <Btn label="▶ Start Live Now" color={P.red} outline onClick={onStart} small/>
            : <Btn label="⏹ Stop Timer" color={P.red} outline onClick={onStop} small/>
          }
        </div>
      )}
    </Card>
  );
}

/* ══════════════════════════════════════════════════════════
   GROUP CHAT
══════════════════════════════════════════════════════════ */
function GroupChat({ challenge: ch, setChallenges, friends, setFriends, showToast }) {
  const [text, setText] = useState("");
  const [replyTo, setReplyTo] = useState(null);
  const [callActive, setCallActive] = useState(false);
  const [muted, setMuted] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior:"smooth" }); }, [ch.groupChat]);

  const post = () => {
    if (!text.trim()) return;
    const msg = {
      id:`gc${Date.now()}`, user:"Arjun S.", avatar:"AS",
      text: replyTo ? `↩ @${replyTo.user}: ${text}` : text,
      time:"Just now", likes:0, liked:false, replies:[],
    };
    setChallenges(p => p.map(c => c.id === ch.id ? { ...c, groupChat:[...c.groupChat, msg] } : c));
    setText(""); setReplyTo(null);
  };

  const toggleLike = id => {
    setChallenges(p => p.map(c => c.id === ch.id ? {
      ...c, groupChat: c.groupChat.map(m => m.id === id ? { ...m, likes:m.liked ? m.likes-1 : m.likes+1, liked:!m.liked } : m)
    } : c));
  };

  const addFriend = (avatar, name) => {
    if (friends.find(f => f.avatar === avatar)) { showToast("Already friends! 🤝"); return; }
    setFriends(p => [...p, { id:`fn${Date.now()}`, name, avatar, username:name.toLowerCase().replace(" ","_"), online:false, streak:0, mutual:1 }]);
    showToast(`Friend request sent to ${name}! ✅`);
  };

  const callParticipants = [
    { name:"Arjun S.", avatar:"AS", muted:false },
    { name:"Priya M.", avatar:"PM", muted:false },
    { name:"Rahul K.", avatar:"RK", muted:true  },
    { name:"Sneha P.", avatar:"SP", muted:false },
  ];

  return (
    <div>
      {/* Voice Call Panel */}
      {callActive ? (
        <Card style={{ padding:16, marginBottom:14, background:`${P.green}08`, border:`1px solid ${P.green}33` }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
            <div style={{ display:"flex", gap:8, alignItems:"center" }}>
              <div style={{ width:8, height:8, borderRadius:"50%", background:P.red, animation:"pulse 1s infinite" }}/>
              <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:14, color:P.text }}>Group Call Live 📞</span>
            </div>
            <button onClick={() => { setCallActive(false); showToast("Call ended"); }} style={{ background:`${P.red}18`, border:`1px solid ${P.red}44`, borderRadius:8, padding:"6px 12px", color:P.red, fontSize:12, fontWeight:700 }}>End</button>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:8, marginBottom:14 }}>
            {callParticipants.map((p, i) => (
              <div key={i} style={{ background:P.card2, border:`1px solid ${P.border}`, borderRadius:12, padding:12, textAlign:"center", position:"relative" }}>
                <Av t={p.avatar} s={40}/>
                <div style={{ fontFamily:"'Syne',sans-serif", color:P.text, fontWeight:700, fontSize:12, marginTop:6 }}>{p.name}</div>
                {p.muted && <div style={{ position:"absolute", top:6, right:6, background:`${P.red}20`, borderRadius:"50%", width:18, height:18, display:"flex", alignItems:"center", justifyContent:"center" }}><Ic n="mic" s={10} c={P.red}/></div>}
              </div>
            ))}
          </div>
          <div style={{ display:"flex", justifyContent:"center" }}>
            <button onClick={() => setMuted(m => !m)} style={{ background:muted ? `${P.red}20` : P.dim, border:`1px solid ${muted ? P.red : P.border}`, borderRadius:12, padding:"10px 20px", color:muted ? P.red : P.text, display:"flex", gap:6, alignItems:"center", fontSize:13, fontWeight:600 }}>
              <Ic n="mic" s={15} c={muted ? P.red : P.text}/>{muted ? "Unmute" : "Mute"}
            </button>
          </div>
        </Card>
      ) : (
        <button onClick={() => { setCallActive(true); showToast("Group call started! 📞"); }} style={{ width:"100%", background:`${P.green}15`, border:`1px solid ${P.green}35`, borderRadius:14, padding:"12px", color:P.green, display:"flex", alignItems:"center", justifyContent:"center", gap:8, fontSize:14, fontWeight:700, fontFamily:"'Syne',sans-serif", marginBottom:14 }}>
          <Ic n="phone" s={16} c={P.green}/>Start Group Voice Call
        </button>
      )}

      {/* Messages */}
      <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:12 }}>
        {ch.groupChat.length === 0 && (
          <div style={{ textAlign:"center", padding:32 }}>
            <div style={{ fontSize:32, marginBottom:8 }}>💬</div>
            <p style={{ color:P.sub }}>No messages yet. Start the conversation!</p>
          </div>
        )}
        {ch.groupChat.map(m => (
          <Card key={m.id} style={{ padding:"14px 16px" }}>
            <div style={{ display:"flex", gap:10 }}>
              <Av t={m.avatar} s={34}/>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:4 }}>
                  <div style={{ display:"flex", gap:8, alignItems:"center", flexWrap:"wrap" }}>
                    <span style={{ fontFamily:"'Syne',sans-serif", color:P.text, fontWeight:700, fontSize:13 }}>{m.user}</span>
                    {m.avatar !== "AS" && (
                      <button onClick={() => addFriend(m.avatar, m.user)} style={{ background:`${P.teal}15`, border:`1px solid ${P.teal}35`, borderRadius:6, padding:"2px 8px", color:P.teal, fontSize:10, fontWeight:700, display:"flex", gap:3, alignItems:"center" }}>
                        <Ic n="adduser" s={10} c={P.teal}/>Add
                      </button>
                    )}
                  </div>
                  <span style={{ color:P.sub, fontSize:11 }}>{m.time}</span>
                </div>
                <p style={{ color:P.sub, fontSize:13, lineHeight:1.6, marginBottom:8 }}>{m.text}</p>
                <div style={{ display:"flex", gap:14 }}>
                  <button onClick={() => toggleLike(m.id)} style={{ background:"none", border:"none", color:m.liked ? P.red : P.sub, fontSize:12, display:"flex", alignItems:"center", gap:4 }}>
                    <Ic n="heart" s={13} c={m.liked ? P.red : P.sub}/>{m.likes}
                  </button>
                  <button onClick={() => setReplyTo(m)} style={{ background:"none", border:"none", color:P.sub, fontSize:12, display:"flex", alignItems:"center", gap:4 }}>
                    <Ic n="reply" s={13} c={P.sub}/>Reply
                  </button>
                </div>
              </div>
            </div>
            {m.replies?.map(r => (
              <div key={r.id} style={{ marginLeft:44, marginTop:10, borderLeft:`2px solid ${P.border}`, paddingLeft:12 }}>
                <div style={{ display:"flex", gap:8 }}>
                  <Av t={r.avatar} s={26}/>
                  <div>
                    <span style={{ fontFamily:"'Syne',sans-serif", color:P.text, fontWeight:700, fontSize:12 }}>{r.user}</span>
                    <span style={{ color:P.sub, fontSize:11, marginLeft:8 }}>{r.time}</span>
                    <p style={{ color:P.sub, fontSize:12, marginTop:2 }}>{r.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </Card>
        ))}
        <div ref={endRef}/>
      </div>

      {replyTo && (
        <div style={{ background:`${P.orange}10`, border:`1px solid ${P.orange}30`, borderRadius:8, padding:"8px 12px", marginBottom:8, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <span style={{ color:P.orange, fontSize:12 }}>↩ Replying to <b>{replyTo.user}</b></span>
          <button onClick={() => setReplyTo(null)} style={{ background:"none", border:"none", color:P.sub }}><Ic n="x" s={14} c={P.sub}/></button>
        </div>
      )}
      <div style={{ display:"flex", gap:8 }}>
        <div style={{ flex:1 }}><Inp placeholder="Message the group…" value={text} onChange={e => setText(e.target.value)}/></div>
        <button onClick={post} disabled={!text.trim()} style={{ background:text.trim() ? P.orange : "transparent", border:`1px solid ${text.trim() ? P.orange : P.border}`, borderRadius:12, padding:"0 16px", transition:"all .2s" }}>
          <Ic n="send" s={17} c={text.trim() ? "#000" : P.sub}/>
        </button>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   CREATE / EDIT MODAL
══════════════════════════════════════════════════════════ */
function CreateModal({ onClose, onCreate, isDemo, editChallenge }) {
  const editing = !!editChallenge;
  const [form, setForm] = useState(editing ? {
    title:editChallenge.title, category:editChallenge.category, mode:editChallenge.mode,
    duration:editChallenge.duration, visibility:editChallenge.visibility,
    reminderTime:editChallenge.reminderTime || "08:00",
    startMode:editChallenge.startMode || "now",
    scheduledDate:"", scheduledTime:"", desc:editChallenge.desc || "",
  } : {
    title:"", category:"Fitness", mode:"solo", duration:30,
    visibility:"public", reminderTime:"08:00", startMode:"now",
    scheduledDate:"", scheduledTime:"", desc:"",
  });

  const f = (k, v) => setForm(p => ({ ...p, [k]:v }));

  const submit = () => {
    if (!form.title.trim() || isDemo) return;
    const colors = { Fitness:P.orange, Learning:P.teal, Wellness:P.purple, Creativity:P.pink, Productivity:P.gold };
    const emojis = { Fitness:"🏃", Learning:"📚", Wellness:"🧘", Creativity:"🎨", Productivity:"⚡" };
    let scheduledStart = null;
    if (form.startMode === "scheduled" && form.scheduledDate && form.scheduledTime) {
      scheduledStart = new Date(`${form.scheduledDate}T${form.scheduledTime}`);
    }
    const base = { ...form, emoji:emojis[form.category], color:colors[form.category], requiresLocation:form.category === "Fitness", scheduledStart, liveStarted:false, liveStartTime:null, deadline:new Date(Date.now()+3600000*23) };
    if (editing) {
      onCreate({ ...editChallenge, ...base });
    } else {
      onCreate({ id:`c${Date.now()}`, ...base, participants:1, myProgress:0, streak:0, isJoined:true, isCreator:true, checkedInToday:false, leaderboard:[], groupChat:[] });
    }
    onClose();
  };

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.82)", backdropFilter:"blur(10px)", zIndex:200, display:"flex", alignItems:"flex-end", justifyContent:"center" }}>
      <div style={{ width:"100%", maxWidth:"min(800px, 100%)", background:P.card, border:`1px solid ${P.border}`, borderRadius:"22px 22px 0 0", padding:24, maxHeight:"92vh", overflowY:"auto", animation:"slideUp .35s cubic-bezier(.2,0,.2,1)" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:22 }}>
          <h2 style={{ fontFamily:"'Syne',sans-serif", color:P.text, fontSize:20, fontWeight:800 }}>{editing ? "Edit Challenge ✏️" : "New Challenge 🎯"}</h2>
          <button onClick={onClose} style={{ background:P.card2, border:`1px solid ${P.border}`, borderRadius:10, padding:"7px 9px", color:P.sub }}><Ic n="x" s={17} c={P.sub}/></button>
        </div>

        {isDemo && <div style={{ background:`${P.gold}18`, border:`1px solid ${P.gold}40`, borderRadius:12, padding:"12px 16px", marginBottom:18, color:P.gold, fontSize:13 }}>Demo mode — sign in to create challenges.</div>}

        <div style={{ display:"flex", flexDirection:"column", gap:18 }}>
          <Inp label="Challenge Title" placeholder="e.g. Morning Run 5K" value={form.title} onChange={e => f("title", e.target.value)}/>
          <Inp label="Description (optional)" placeholder="What is this challenge about?" value={form.desc} onChange={e => f("desc", e.target.value)} multiline/>

          {/* Category */}
          <div>
            <div style={{ color:P.sub, fontSize:11, fontWeight:600, textTransform:"uppercase", letterSpacing:".07em", marginBottom:8 }}>Category</div>
            <div style={{ display:"flex", gap:7, flexWrap:"wrap" }}>
              {["Fitness","Learning","Wellness","Creativity","Productivity"].map(c => (
                <button key={c} onClick={() => f("category", c)} style={{ background:form.category===c ? `${P.orange}22` : "transparent", border:`1px solid ${form.category===c ? P.orange+"55" : P.border}`, borderRadius:10, padding:"8px 14px", color:form.category===c ? P.orange : P.sub, fontSize:13, fontWeight:600 }}>{c}</button>
              ))}
            </div>
          </div>

          {/* Duration slider */}
          <div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
              <div style={{ color:P.sub, fontSize:11, fontWeight:600, textTransform:"uppercase", letterSpacing:".07em" }}>Duration</div>
              <div style={{ background:`${P.orange}22`, border:`1px solid ${P.orange}44`, borderRadius:8, padding:"4px 14px", color:P.orange, fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:16 }}>{form.duration} days</div>
            </div>
            <input type="range" min="7" max="365" step="1" value={form.duration} onChange={e => f("duration", Number(e.target.value))}
              style={{ width:"100%", height:5, borderRadius:5, background:P.dim, cursor:"pointer", accentColor:P.orange }}/>
            <div style={{ display:"flex", gap:5, marginTop:8, flexWrap:"wrap" }}>
              {[7,14,21,30,60,100,180,365].map(d => (
                <button key={d} onClick={() => f("duration", d)} style={{ background:form.duration===d ? `${P.orange}22` : "transparent", border:`1px solid ${form.duration===d ? P.orange+"44" : P.border}`, borderRadius:6, padding:"4px 9px", color:form.duration===d ? P.orange : P.sub, fontSize:11, fontWeight:700 }}>{d}</button>
              ))}
            </div>
          </div>

          {/* Reminder */}
          <div>
            <div style={{ color:P.sub, fontSize:11, fontWeight:600, textTransform:"uppercase", letterSpacing:".07em", marginBottom:8 }}>⏰ Daily Reminder Time</div>
            <div style={{ display:"flex", gap:10, alignItems:"center" }}>
              <input type="time" value={form.reminderTime} onChange={e => f("reminderTime", e.target.value)}
                style={{ flex:1, background:P.card2, border:`1px solid ${P.border}`, borderRadius:12, padding:"11px 14px", color:P.text, fontSize:16, fontFamily:"'Syne',sans-serif", fontWeight:700 }}/>
              <div style={{ background:`${P.gold}18`, border:`1px solid ${P.gold}40`, borderRadius:10, padding:"10px 14px", color:P.gold, fontSize:12, fontWeight:600, whiteSpace:"nowrap" }}>🔔 Every day</div>
            </div>
            <p style={{ color:P.sub, fontSize:11, marginTop:6 }}>You'll get a daily reminder at this time while the challenge is active.</p>
          </div>

          {/* Mode */}
          <div>
            <div style={{ color:P.sub, fontSize:11, fontWeight:600, textTransform:"uppercase", letterSpacing:".07em", marginBottom:8 }}>Mode</div>
            <div style={{ display:"flex", gap:8 }}>
              {[["solo","🧘 Solo"], ["competitive","⚔️ Competitive"]].map(([v, l]) => (
                <button key={v} onClick={() => f("mode", v)} style={{ flex:1, padding:"11px", background:form.mode===v ? P.card2 : "transparent", border:`1px solid ${form.mode===v ? P.orange+"55" : P.border}`, borderRadius:12, color:form.mode===v ? P.orange : P.sub, fontSize:13, fontWeight:600 }}>{l}</button>
              ))}
            </div>
          </div>

          {/* Visibility */}
          <div>
            <div style={{ color:P.sub, fontSize:11, fontWeight:600, textTransform:"uppercase", letterSpacing:".07em", marginBottom:8 }}>Visibility</div>
            <div style={{ display:"flex", gap:8 }}>
              {[["public","🌐 Public — anyone can join"], ["private","🔒 Private — invite only"]].map(([v, l]) => (
                <button key={v} onClick={() => f("visibility", v)} style={{ flex:1, padding:"11px", background:form.visibility===v ? P.card2 : "transparent", border:`1px solid ${form.visibility===v ? P.orange+"55" : P.border}`, borderRadius:12, color:form.visibility===v ? P.orange : P.sub, fontSize:12, fontWeight:600, textAlign:"left" }}>{l}</button>
              ))}
            </div>
          </div>

          {/* Start Mode */}
          <div>
            <div style={{ color:P.sub, fontSize:11, fontWeight:600, textTransform:"uppercase", letterSpacing:".07em", marginBottom:8 }}>🚀 Challenge Start</div>
            <div style={{ display:"flex", gap:8, marginBottom:10 }}>
              {[["now","▶ Start Now"], ["scheduled","📅 Schedule Later"]].map(([v, l]) => (
                <button key={v} onClick={() => f("startMode", v)} style={{ flex:1, padding:"11px", background:form.startMode===v ? P.card2 : "transparent", border:`1px solid ${form.startMode===v ? P.orange+"55" : P.border}`, borderRadius:12, color:form.startMode===v ? P.orange : P.sub, fontSize:12, fontWeight:600 }}>{l}</button>
              ))}
            </div>
            {form.startMode === "scheduled" && (
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
                <div>
                  <div style={{ color:P.sub, fontSize:11, marginBottom:6 }}>Date</div>
                  <input type="date" value={form.scheduledDate} onChange={e => f("scheduledDate", e.target.value)} style={{ width:"100%", background:P.card2, border:`1px solid ${P.border}`, borderRadius:10, padding:"10px 12px", color:P.text, fontSize:14 }}/>
                </div>
                <div>
                  <div style={{ color:P.sub, fontSize:11, marginBottom:6 }}>Time</div>
                  <input type="time" value={form.scheduledTime} onChange={e => f("scheduledTime", e.target.value)} style={{ width:"100%", background:P.card2, border:`1px solid ${P.border}`, borderRadius:10, padding:"10px 12px", color:P.text, fontSize:14 }}/>
                </div>
              </div>
            )}
          </div>

          <Btn label={editing ? "Save Changes ✅" : "Create Challenge 🎯"} color={P.orange} onClick={submit} disabled={!form.title.trim() || isDemo} full/>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   REMINDER BANNER
══════════════════════════════════════════════════════════ */
function ReminderBanner({ challenges }) {
  const [banner, setBanner] = useState(null);
  useEffect(() => {
    const now = new Date();
    const t = `${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;
    const due = challenges.find(c => c.isJoined && c.reminderTime === t && !c.checkedInToday);
    if (due) setBanner(due);
  }, []);
  if (!banner) return null;
  return (
    <div style={{ position:"fixed", top:62, left:"50%", transform:"translateX(-50%)", zIndex:300, maxWidth:480, width:"calc(100% - 32px)", animation:"slideUp .4s" }}>
      <div style={{ background:P.card, border:`2px solid ${banner.color}`, borderRadius:16, padding:"14px 18px", boxShadow:`0 8px 32px ${banner.color}30`, display:"flex", alignItems:"center", gap:12 }}>
        <div style={{ fontSize:28 }}>{banner.emoji}</div>
        <div style={{ flex:1 }}>
          <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, color:P.text, fontSize:14 }}>⏰ Daily Reminder!</div>
          <div style={{ color:P.sub, fontSize:12, marginTop:2 }}>Time for <b style={{ color:banner.color }}>{banner.title}</b> — {banner.reminderTime}</div>
        </div>
        <button onClick={() => setBanner(null)} style={{ background:"none", border:"none", color:P.sub }}><Ic n="x" s={16} c={P.sub}/></button>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   CHALLENGE DETAIL
══════════════════════════════════════════════════════════ */
function ChallengeDetail({ challenge: ch, onBack, onCheckIn, user, setChallenges, friends, setFriends, showToast, onEdit }) {
  const [tab, setTab] = useState("overview");
  const [aiTip, setAiTip] = useState(null);
  const [loadAi, setLoadAi] = useState(false);
  const [gpsStep, setGpsStep] = useState(0);
  const tips = AI_TIPS[ch.category] || AI_TIPS.Fitness;

  const handleCheckin = () => {
    if (ch.requiresLocation) { setGpsStep(1); setTimeout(() => setGpsStep(2), 1800); }
    else onCheckIn(ch.id);
  };

  const startLive = () => {
    setChallenges(p => p.map(c => c.id === ch.id ? { ...c, liveStarted:true, liveStartTime:Date.now() } : c));
    showToast("🔴 Challenge timer started!");
  };
  const stopLive = () => {
    setChallenges(p => p.map(c => c.id === ch.id ? { ...c, liveStarted:false, liveStartTime:null } : c));
    showToast("⏹ Timer stopped");
  };

  const tabs = ["overview", "group chat", "leaderboard", "ai coach"];

  return (
    <div>
      {/* GPS Modal */}
      {gpsStep > 0 && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.8)", backdropFilter:"blur(10px)", zIndex:100, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
          <Card style={{ maxWidth:360, width:"100%", padding:32, textAlign:"center", animation:"pop .3s" }}>
            <div style={{ fontSize:48, marginBottom:14 }}>{gpsStep === 2 ? "✅" : "📡"}</div>
            <h3 style={{ fontFamily:"'Syne',sans-serif", color:P.text, fontSize:20, fontWeight:800, marginBottom:8 }}>{gpsStep === 1 ? "Locating you…" : "Location Verified!"}</h3>
            {gpsStep === 1 && <div style={{ display:"flex", justifyContent:"center", margin:"20px 0" }}><div style={{ width:32, height:32, border:`3px solid ${P.orange}`, borderTopColor:"transparent", borderRadius:"50%", animation:"spin 1s linear infinite" }}/></div>}
            {gpsStep === 2 && <p style={{ color:P.green, marginBottom:20 }}>📍 Pune, Maharashtra</p>}
            <div style={{ display:"flex", gap:10, justifyContent:"center" }}>
              <button onClick={() => setGpsStep(0)} style={{ background:"transparent", border:`1px solid ${P.border}`, borderRadius:12, padding:"10px 18px", color:P.sub, fontSize:13, fontWeight:600 }}>Cancel</button>
              {gpsStep === 2 && <Btn label="Log Check-In 🔥" color={P.orange} onClick={() => { onCheckIn(ch.id); setGpsStep(0); }}/>}
            </div>
          </Card>
        </div>
      )}

      {/* Header */}
      <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:16 }}>
        <button onClick={onBack} style={{ background:P.card, border:`1px solid ${P.border}`, borderRadius:12, padding:"9px 11px", color:P.text }}><Ic n="back" s={17} c={P.text}/></button>
        <div style={{ flex:1 }}>
          <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:18, fontWeight:800, color:P.text, letterSpacing:"-.02em" }}>{ch.emoji} {ch.title}</h2>
          <div style={{ display:"flex", gap:5, marginTop:4, flexWrap:"wrap" }}>
            <Badge color={ch.color}>{ch.category}</Badge>
            <Badge color={P.purple}>{ch.mode}</Badge>
            {ch.visibility === "public" && <Badge color={P.teal}>🌐 Public</Badge>}
            {ch.isCreator && <Badge color={P.gold}>Your challenge</Badge>}
            {ch.liveStarted && <Badge color={P.red}>🔴 Live</Badge>}
          </div>
        </div>
        {ch.isCreator && (
          <button onClick={() => onEdit(ch)} style={{ background:P.card2, border:`1px solid ${P.border}`, borderRadius:10, padding:"9px 11px", color:P.sub }}><Ic n="edit" s={16} c={P.sub}/></button>
        )}
      </div>

      {/* Live Timer */}
      <LiveTimer challenge={ch} isCreator={ch.isCreator} onStart={startLive} onStop={stopLive}/>

      {/* Reminder + Duration pills */}
      {ch.isJoined && (
        <div style={{ display:"flex", gap:8, marginBottom:14 }}>
          <div style={{ flex:1, background:`${P.gold}15`, border:`1px solid ${P.gold}35`, borderRadius:12, padding:"10px 14px" }}>
            <div style={{ fontFamily:"'Syne',sans-serif", color:P.gold, fontWeight:800, fontSize:12 }}>⏰ Reminder</div>
            <div style={{ color:P.text, fontWeight:700, fontSize:15, marginTop:2 }}>{ch.reminderTime}</div>
            <div style={{ color:P.sub, fontSize:11 }}>daily</div>
          </div>
          <div style={{ flex:1, background:`${ch.color}15`, border:`1px solid ${ch.color}35`, borderRadius:12, padding:"10px 14px" }}>
            <div style={{ fontFamily:"'Syne',sans-serif", color:ch.color, fontWeight:800, fontSize:12 }}>📅 Duration</div>
            <div style={{ color:P.text, fontWeight:700, fontSize:15, marginTop:2 }}>{ch.duration} days</div>
            <div style={{ color:P.sub, fontSize:11 }}>total challenge</div>
          </div>
        </div>
      )}

      {/* Progress card */}
      {ch.isJoined && (
        <Card style={{ padding:20, marginBottom:16 }}>
          <div style={{ display:"flex", gap:16, alignItems:"center" }}>
            <div style={{ position:"relative" }}>
              <Ring val={ch.myProgress} total={ch.duration} color={ch.color} s={82} stroke={7}/>
              <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center" }}>
                <div style={{ fontFamily:"'Syne',sans-serif", fontSize:17, fontWeight:800, color:P.text }}>{pct(ch.myProgress, ch.duration)}%</div>
              </div>
            </div>
            <div style={{ flex:1 }}>
              <div style={{ display:"flex", gap:16, marginBottom:12 }}>
                {[{l:"Day",v:ch.myProgress},{l:"Streak",v:`🔥${ch.streak}`},{l:"Left",v:ch.duration-ch.myProgress}].map(s => (
                  <div key={s.l}><div style={{ fontFamily:"'Syne',sans-serif", fontSize:19, fontWeight:800, color:P.text }}>{s.v}</div><div style={{ color:P.sub, fontSize:11 }}>{s.l}</div></div>
                ))}
              </div>
              {ch.checkedInToday
                ? <Badge color={P.green}>✓ Checked in today!</Badge>
                : <Btn label={ch.requiresLocation ? "📍 GPS Check-In" : "Check In Today 🔥"} color={ch.color} onClick={handleCheckin}/>
              }
            </div>
          </div>
        </Card>
      )}

      {/* Tabs */}
      <div style={{ display:"flex", gap:6, marginBottom:16, overflowX:"auto", paddingBottom:2 }}>
        {tabs.map(t => (
          <button key={t} onClick={() => setTab(t)} style={{ flexShrink:0, padding:"9px 16px", background:tab===t ? P.card2 : "transparent", border:`1px solid ${tab===t ? P.border : "transparent"}`, borderRadius:12, color:tab===t ? P.text : P.sub, fontFamily:"'Syne',sans-serif", fontWeight:600, fontSize:12, textTransform:"capitalize", position:"relative" }}>
            {t}
            {t === "group chat" && ch.groupChat.length > 0 && <span style={{ position:"absolute", top:5, right:5, width:7, height:7, background:ch.color, borderRadius:"50%" }}/>}
          </button>
        ))}
      </div>

      {/* Overview */}
      {tab === "overview" && (
        <div>
          <Card style={{ padding:18, marginBottom:12 }}>
            <p style={{ color:P.sub, fontSize:14, lineHeight:1.7 }}>{ch.desc || `A ${ch.duration}-day ${ch.category.toLowerCase()} challenge. Stay consistent every day!`}</p>
          </Card>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            {[
              {l:"Duration",     v:`${ch.duration} days`, e:"📅"},
              {l:"Participants", v:ch.participants.toLocaleString(), e:"👥"},
              {l:"Mode",         v:ch.mode, e:"🎮"},
              {l:"Visibility",   v:ch.visibility, e:"🌐"},
              {l:"Reminder",     v:ch.reminderTime, e:"⏰"},
              {l:"Join Deadline",v:fmtCountdown(ch.deadline), e:"🚪"},
            ].map(s => (
              <Card key={s.l} style={{ padding:"12px 14px" }}>
                <div style={{ color:P.sub, fontSize:11, marginBottom:4 }}>{s.e} {s.l}</div>
                <div style={{ fontFamily:"'Syne',sans-serif", color:P.text, fontSize:14, fontWeight:700, textTransform:"capitalize" }}>{s.v}</div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Group Chat */}
      {tab === "group chat" && (
        ch.isJoined
          ? <GroupChat challenge={ch} setChallenges={setChallenges} friends={friends} setFriends={setFriends} showToast={showToast}/>
          : <Card style={{ padding:32, textAlign:"center" }}>
              <div style={{ fontSize:32, marginBottom:10 }}>💬</div>
              <p style={{ color:P.sub }}>Join the challenge to chat with everyone!</p>
            </Card>
      )}

      {/* Leaderboard */}
      {tab === "leaderboard" && (
        ch.mode !== "competitive"
          ? <Card style={{ padding:32, textAlign:"center" }}><div style={{ fontSize:32, marginBottom:8 }}>🤝</div><p style={{ color:P.sub }}>Solo challenge — no leaderboard</p></Card>
          : ch.leaderboard.length === 0
            ? <Card style={{ padding:32, textAlign:"center" }}><p style={{ color:P.sub }}>No data yet!</p></Card>
            : ch.leaderboard.map((p, i) => (
              <Card key={p.name} style={{ padding:"14px 18px", marginBottom:8 }} glow={p.isMe ? ch.color : undefined}>
                <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                  <div style={{ width:28, textAlign:"center", fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:18, color:i===0?"#F7B731":i===1?"#a0a0c0":i===2?"#cd7f32":P.sub }}>{i<3?["🥇","🥈","🥉"][i]:`#${i+1}`}</div>
                  <Av t={p.avatar} s={38} hl={p.isMe}/>
                  <div style={{ flex:1 }}>
                    <div style={{ fontFamily:"'Syne',sans-serif", color:P.text, fontWeight:700, fontSize:14 }}>{p.name} {p.isMe && <span style={{ color:ch.color, fontSize:11 }}>· you</span>}</div>
                    <div style={{ color:P.sub, fontSize:12 }}>🔥{p.streak}d · 🏅{p.badges} badges</div>
                  </div>
                  <Ring val={p.progress} total={ch.duration} s={40} stroke={4} color={ch.color}/>
                </div>
              </Card>
            ))
      )}

      {/* AI Coach */}
      {tab === "ai coach" && (
        <div>
          <Card style={{ padding:20, marginBottom:12, background:`${P.orange}08`, border:`1px solid ${P.orange}25` }}>
            <div style={{ display:"flex", gap:12, marginBottom:14, alignItems:"center" }}>
              <div style={{ width:44, height:44, background:`${P.orange}22`, borderRadius:12, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>🤖</div>
              <div>
                <div style={{ fontFamily:"'Syne',sans-serif", color:P.text, fontWeight:800, fontSize:15 }}>AI Coach</div>
                <div style={{ color:P.sub, fontSize:12 }}>{ch.category} specialist</div>
              </div>
            </div>
            {aiTip && <div style={{ background:P.card2, border:`1px solid ${P.border}`, borderRadius:12, padding:14, marginBottom:14 }}><p style={{ color:P.text, fontSize:14, lineHeight:1.7 }}>💡 "{aiTip}"</p></div>}
            {loadAi && <div style={{ display:"flex", justifyContent:"center", padding:20 }}><div style={{ width:28, height:28, border:`3px solid ${P.orange}`, borderTopColor:"transparent", borderRadius:"50%", animation:"spin 1s linear infinite" }}/></div>}
            {!aiTip && !loadAi && <p style={{ color:P.sub, fontSize:13, marginBottom:14 }}>Get a personalised tip for your {ch.category.toLowerCase()} challenge.</p>}
            <Btn label={aiTip ? "New Tip ✨" : "Get AI Tip ⚡"} color={P.orange} outline onClick={() => { setLoadAi(true); setAiTip(null); setTimeout(() => { setAiTip(tips[Math.floor(Math.random()*tips.length)]); setLoadAi(false); }, 900); }} disabled={user.isDemo}/>
          </Card>
          <div style={{ color:P.sub, fontSize:11, fontWeight:600, textTransform:"uppercase", letterSpacing:".08em", marginBottom:10 }}>Habit Stacking</div>
          {[
            {trigger:"After waking up", action:`Start your ${ch.category.toLowerCase()} immediately`},
            {trigger:"Before coffee",   action:"Log your intention for the day"},
            {trigger:"Same time daily", action:"Consistency beats intensity"},
          ].map((h, i) => (
            <Card key={i} style={{ padding:"12px 16px", marginBottom:8 }}>
              <div style={{ color:P.orange, fontSize:11, fontWeight:700, marginBottom:3, textTransform:"uppercase" }}>Trigger: {h.trigger}</div>
              <div style={{ color:P.text, fontSize:13 }}>→ {h.action}</div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   DASHBOARD
══════════════════════════════════════════════════════════ */
function Dashboard({ user, challenges = [], onCheckIn, onNav }) {
  const mine = (challenges || []).filter(c => c.isJoined);
  return (
    <div>
      <div className="fu" style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:22 }}>
        <div>
          <p style={{ color:P.sub, fontSize:13, marginBottom:2 }}>Good morning,</p>
          <h1 style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:28, color:P.text, letterSpacing:"-.03em", lineHeight:1 }}>{user.name.split(" ")[0]} 👋</h1>
        </div>
        <div style={{ display:"flex", gap:8 }}>
          <div style={{ background:`${P.orange}20`, border:`1px solid ${P.orange}40`, borderRadius:10, padding:"8px 14px", display:"flex", gap:6, alignItems:"center" }}>
            <span>🔥</span><span style={{ color:P.orange, fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:16 }}>{user.streak}</span>
          </div>
          <div style={{ background:P.card, border:`1px solid ${P.border}`, borderRadius:10, padding:"8px 10px", color:P.sub }}><Ic n="bell" s={17} c={P.sub}/></div>
        </div>
      </div>

      <div className="fu fu1" style={{ marginBottom:18 }}>
        <Card style={{ padding:"14px 18px" }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
            <div style={{ display:"flex", gap:8, alignItems:"center" }}>
              <div style={{ background:P.orange, borderRadius:8, padding:"3px 10px", fontFamily:"'Syne',sans-serif", fontSize:12, fontWeight:800, color:"#000" }}>LVL {user.level}</div>
              <span style={{ color:P.sub, fontSize:13 }}>Habit Builder</span>
            </div>
            <span style={{ color:P.sub, fontSize:12 }}>{user.xp}/{user.xpNext} XP</span>
          </div>
          <div style={{ height:7, background:P.dim, borderRadius:5, overflow:"hidden" }}>
            <div style={{ width:`${pct(user.xp, user.xpNext)}%`, height:"100%", background:`linear-gradient(90deg,${P.orange},${P.gold})`, borderRadius:5 }}/>
          </div>
        </Card>
      </div>

      <div className="fu fu2" style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:10, marginBottom:22 }}>
        {[{v:mine.length,l:"Active",e:"🎯"},{v:user.completedChallenges,l:"Done",e:"✅"},{v:user.streak,l:"Streak",e:"🔥"},{v:user.badges,l:"Badges",e:"🏅"}].map(s => (
          <Card key={s.l} style={{ padding:"13px 8px", textAlign:"center" }}>
            <div style={{ fontSize:18, marginBottom:3 }}>{s.e}</div>
            <div style={{ fontFamily:"'Syne',sans-serif", fontSize:20, fontWeight:800, color:P.text }}>{s.v}</div>
            <div style={{ color:P.sub, fontSize:10, textTransform:"uppercase", letterSpacing:".06em" }}>{s.l}</div>
          </Card>
        ))}
      </div>

      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
        <span style={{ fontFamily:"'Syne',sans-serif", fontSize:12, fontWeight:700, color:P.sub, letterSpacing:".08em", textTransform:"uppercase" }}>Active Challenges</span>
        <button onClick={() => onNav("explore")} style={{ background:`${P.orange}18`, border:`1px solid ${P.orange}40`, borderRadius:8, padding:"5px 12px", color:P.orange, fontSize:12, fontWeight:600, display:"flex", alignItems:"center", gap:4 }}><Ic n="plus" s={12} c={P.orange}/>Join More</button>
      </div>

      {mine.length === 0
        ? <Card style={{ padding:32, textAlign:"center" }}><div style={{ fontSize:36, marginBottom:10 }}>🎯</div><p style={{ color:P.sub }}>No active challenges yet!</p></Card>
        : mine.map((ch, i) => {
          const urgent = ch.deadline - Date.now() < 3600000;
          return (
            <Card key={ch.id} className={`fu fu${Math.min(i+1,4)}`} glow={ch.liveStarted ? ch.color : urgent ? P.red : undefined} onClick={() => onNav("challenge", ch.id)} style={{ padding:18, marginBottom:12 }}>
              <div style={{ display:"flex", gap:14, alignItems:"center" }}>
                <div style={{ position:"relative", flexShrink:0 }}>
                  <Ring val={ch.myProgress} total={ch.duration} color={ch.color} s={72} stroke={6}/>
                  <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", fontSize:24 }}>{ch.emoji}</div>
                  {ch.liveStarted && <div style={{ position:"absolute", top:-4, right:-4, width:14, height:14, borderRadius:"50%", background:P.red, border:`2px solid ${P.bg}`, animation:"pulse 1s infinite" }}/>}
                </div>
                <div style={{ flex:1, minWidth:0 }}>
                  <div style={{ display:"flex", gap:6, alignItems:"center", marginBottom:4, flexWrap:"wrap" }}>
                    <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:15, color:P.text }}>{ch.title}</span>
                    {ch.checkedInToday && <Badge color={P.green}>Done ✓</Badge>}
                    {ch.liveStarted && <Badge color={P.red}>🔴 Live</Badge>}
                    {urgent && !ch.liveStarted && <Badge color={P.red}>Urgent</Badge>}
                  </div>
                  <div style={{ color:P.sub, fontSize:12, marginBottom:6 }}>Day {ch.myProgress}/{ch.duration} · 🔥{ch.streak} · ⏰{ch.reminderTime}</div>
                  <div style={{ height:4, background:P.dim, borderRadius:4, overflow:"hidden" }}>
                    <div style={{ width:`${pct(ch.myProgress, ch.duration)}%`, height:"100%", background:ch.color, borderRadius:4 }}/>
                  </div>
                </div>
                {!ch.checkedInToday && (
                  <button onClick={e => { e.stopPropagation(); onCheckIn(ch.id); }} style={{ background:`${ch.color}22`, border:`1px solid ${ch.color}55`, borderRadius:12, padding:"10px 13px", color:ch.color, fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:12, flexShrink:0 }}>Check In</button>
                )}
              </div>
            </Card>
          );
        })
      }

      <div style={{ marginTop:6 }}>
        <p style={{ fontFamily:"'Syne',sans-serif", fontSize:12, fontWeight:700, color:P.sub, letterSpacing:".08em", textTransform:"uppercase", marginBottom:12 }}>Your Badges</p>
        <div style={{ display:"flex", gap:10, overflowX:"auto", paddingBottom:4 }}>
          {(user.badgeList || []).map(b => (
            <div key={b.name} style={{ flexShrink:0, background:`${b.color}15`, border:`1px solid ${b.color}30`, borderRadius:14, padding:"12px 16px", textAlign:"center", minWidth:88 }}>
              <div style={{ fontSize:22, marginBottom:5 }}>{b.icon}</div>
              <div style={{ fontFamily:"'Syne',sans-serif", color:b.color, fontSize:11, fontWeight:700 }}>{b.name}</div>
              <div style={{ color:P.sub, fontSize:10, marginTop:2 }}>{b.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   EXPLORE
══════════════════════════════════════════════════════════ */
function Explore({ challenges = [], onJoin, onNav }) {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const [mode, setMode] = useState("All");
  const [sort, setSort] = useState("popular");

  let list = [...(challenges || [])].filter(c => c.visibility === "public");
  if (search) list = list.filter(c => c.title.toLowerCase().includes(search.toLowerCase()));
  if (cat !== "All") list = list.filter(c => c.category === cat);
  if (mode === "Solo") list = list.filter(c => c.mode === "solo");
  if (mode === "Competitive") list = list.filter(c => c.mode === "competitive");
  if (sort === "popular") list.sort((a, b) => b.participants - a.participants);
  if (sort === "ending") list.sort((a, b) => a.deadline - b.deadline);

  return (
    <div>
      <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:26, fontWeight:800, color:P.text, marginBottom:16, letterSpacing:"-.03em" }}>Explore</h1>
      <div style={{ marginBottom:12 }}><Inp placeholder="Search challenges…" value={search} onChange={e => setSearch(e.target.value)} icon="search"/></div>
      <div style={{ display:"flex", gap:7, overflowX:"auto", marginBottom:10, paddingBottom:2 }}>
        {["All","Fitness","Learning","Wellness","Creativity","Productivity"].map(c => (
          <button key={c} onClick={() => setCat(c)} style={{ flexShrink:0, background:cat===c ? `${P.orange}22` : "transparent", border:`1px solid ${cat===c ? P.orange+"55" : P.border}`, borderRadius:20, padding:"7px 15px", color:cat===c ? P.orange : P.sub, fontSize:13, fontWeight:600 }}>{c}</button>
        ))}
      </div>
      <div style={{ display:"flex", gap:6, marginBottom:16, alignItems:"center" }}>
        {["All","Solo","Competitive"].map(m => (
          <button key={m} onClick={() => setMode(m)} style={{ background:mode===m ? `${P.purple}22` : "transparent", border:`1px solid ${mode===m ? P.purple+"55" : P.border}`, borderRadius:8, padding:"6px 12px", color:mode===m ? P.purple : P.sub, fontSize:12, fontWeight:600 }}>{m}</button>
        ))}
        <div style={{ marginLeft:"auto", display:"flex", gap:4 }}>
          {[["popular","🔥"],["newest","✨"],["ending","⏰"]].map(([v, e]) => (
            <button key={v} onClick={() => setSort(v)} style={{ background:sort===v ? P.card2 : "transparent", border:`1px solid ${sort===v ? P.border : "transparent"}`, borderRadius:8, padding:"6px 9px", fontSize:15 }}>{e}</button>
          ))}
        </div>
      </div>
      <p style={{ color:P.sub, fontSize:12, marginBottom:12 }}>{list.length} challenges found</p>
      <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
        {list.map(ch => {
          const urgent = ch.deadline - Date.now() < 3600000;
          return (
            <Card key={ch.id} onClick={() => onNav("challenge", ch.id)} style={{ overflow:"hidden" }}>
              <div style={{ height:4, background:`linear-gradient(90deg,${ch.color},${ch.color}55)` }}/>
              <div style={{ padding:"15px 18px" }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
                  <div style={{ display:"flex", gap:12, alignItems:"center" }}>
                    <div style={{ fontSize:28 }}>{ch.emoji}</div>
                    <div>
                      <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:15, color:P.text }}>{ch.title}</div>
                      <div style={{ display:"flex", gap:5, marginTop:4, flexWrap:"wrap" }}>
                        <Badge color={ch.color}>{ch.category}</Badge>
                        <Badge color={P.purple}>{ch.mode}</Badge>
                        <Badge color={P.teal}>{ch.duration}d</Badge>
                        {ch.liveStarted && <Badge color={P.red}>🔴 Live</Badge>}
                        {ch.isJoined && <Badge color={P.green}>✓ Joined</Badge>}
                      </div>
                    </div>
                  </div>
                  {!ch.isJoined
                    ? <button onClick={e => { e.stopPropagation(); onJoin(ch.id); }} style={{ background:ch.color, border:"none", borderRadius:10, padding:"8px 16px", color:"#000", fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:12, flexShrink:0 }}>Join</button>
                    : <div style={{ color:P.green, fontSize:20 }}>✓</div>
                  }
                </div>
                <p style={{ color:P.sub, fontSize:12, marginBottom:10, lineHeight:1.55 }}>{ch.desc}</p>
                <div style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
                  <span style={{ color:P.sub, fontSize:11 }}>👥 {ch.participants.toLocaleString()}</span>
                  <span style={{ color:P.sub, fontSize:11 }}>⏰ {ch.reminderTime}</span>
                  <span style={{ color:urgent ? P.red : P.sub, fontSize:11, display:"flex", alignItems:"center", gap:4 }}>
                    {urgent && <span style={{ width:7, height:7, borderRadius:"50%", background:P.red, display:"inline-block", animation:"pulse 1s infinite" }}/>}
                    {fmtCountdown(ch.deadline)}
                  </span>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   FRIENDS
══════════════════════════════════════════════════════════ */
function FriendsPage({ friends = [], setFriends, friendRequests = [], setFriendRequests, onOpenChat, showToast }) {
  const [tab, setTab] = useState("friends");
  const [search, setSearch] = useState("");
  const [results, setResults] = useState([]);

  const doSearch = v => { setSearch(v); setResults(v.length > 1 ? SEARCH_POOL.filter(u => u.username.includes(v.toLowerCase()) || u.name.toLowerCase().includes(v.toLowerCase())) : []); };
  const accept = id => { const r = friendRequests.find(x => x.id === id); if (r) { setFriends(p => [...p, {...r, online:false, mutual:0}]); setFriendRequests(p => p.filter(x => x.id !== id)); showToast(`✅ Now friends with ${r.name}!`); }};
  const addFriend = u => { if ((friends || []).find(f => f.id === u.id)) { showToast("Already friends! 🤝"); return; } setFriends(p => [...p, {...u, online:false, mutual:0}]); showToast(`✅ Added ${u.name}!`); };

  return (
    <div>
      <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:26, fontWeight:800, color:P.text, marginBottom:16, letterSpacing:"-.03em" }}>Friends</h1>
      <div style={{ display:"flex", gap:6, marginBottom:18 }}>
        {["friends","requests","find"].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{ flex:1, padding:"10px 4px", background:tab===t ? P.card2 : "transparent", border:`1px solid ${tab===t ? P.border : "transparent"}`, borderRadius:12, color:tab===t ? P.text : P.sub, fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:12, textTransform:"capitalize", position:"relative" }}>
            {t === "requests" && friendRequests.length > 0 && <span style={{ position:"absolute", top:4, right:8, background:P.red, color:"#fff", borderRadius:"50%", width:16, height:16, display:"inline-flex", alignItems:"center", justifyContent:"center", fontSize:10, fontWeight:800 }}>{friendRequests.length}</span>}
            {t}
          </button>
        ))}
      </div>

      {tab === "friends" && (
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {(friends || []).map(f => (
            <Card key={f.id} style={{ padding:"14px 18px" }}>
              <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                <Av t={f.avatar} s={44} online={f.online}/>
                <div style={{ flex:1 }}>
                  <div style={{ fontFamily:"'Syne',sans-serif", color:P.text, fontWeight:700, fontSize:14 }}>{f.name}</div>
                  <div style={{ color:P.sub, fontSize:12 }}>@{f.username} · 🔥{f.streak}d · {f.mutual} shared</div>
                </div>
                <button onClick={() => onOpenChat(f)} style={{ background:`${P.purple}18`, border:`1px solid ${P.purple}40`, borderRadius:10, padding:"9px 13px", color:P.purple, display:"flex", alignItems:"center", gap:5, fontSize:12, fontWeight:600, fontFamily:"'Syne',sans-serif" }}>
                  <Ic n="msg" s={14} c={P.purple}/>Chat
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {tab === "requests" && (
        <div>
          {friendRequests.length === 0
            ? <Card style={{ padding:32, textAlign:"center" }}><p style={{ color:P.sub }}>No pending requests 🎉</p></Card>
            : friendRequests.map(r => (
              <Card key={r.id} style={{ padding:"14px 18px", marginBottom:10 }}>
                <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                  <Av t={r.avatar} s={42}/>
                  <div style={{ flex:1 }}>
                    <div style={{ fontFamily:"'Syne',sans-serif", color:P.text, fontWeight:700, fontSize:14 }}>{r.name}</div>
                    <div style={{ color:P.sub, fontSize:12 }}>@{r.username} · 🔥{r.streak}d</div>
                  </div>
                  <div style={{ display:"flex", gap:8 }}>
                    <button onClick={() => accept(r.id)} style={{ background:`${P.green}20`, border:`1px solid ${P.green}40`, borderRadius:10, padding:"8px 14px", color:P.green, fontSize:12, fontWeight:700 }}>Accept</button>
                    <button onClick={() => setFriendRequests(p => p.filter(x => x.id !== r.id))} style={{ background:`${P.red}18`, border:`1px solid ${P.red}40`, borderRadius:10, padding:"8px 14px", color:P.red, fontSize:12, fontWeight:700 }}>Ignore</button>
                  </div>
                </div>
              </Card>
            ))
          }
        </div>
      )}

      {tab === "find" && (
        <div>
          <div style={{ marginBottom:14 }}><Inp placeholder="Search by username or name…" value={search} onChange={e => doSearch(e.target.value)} icon="search"/></div>
          {results.map(u => (
            <Card key={u.id} style={{ padding:"14px 18px", marginBottom:10 }}>
              <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                <Av t={u.avatar} s={42}/>
                <div style={{ flex:1 }}>
                  <div style={{ fontFamily:"'Syne',sans-serif", color:P.text, fontWeight:700, fontSize:14 }}>{u.name}</div>
                  <div style={{ color:P.sub, fontSize:12 }}>@{u.username} · 🔥{u.streak}d</div>
                </div>
                <button onClick={() => addFriend(u)} style={{ background:`${P.orange}20`, border:`1px solid ${P.orange}40`, borderRadius:10, padding:"9px 14px", color:P.orange, fontSize:12, fontWeight:700, display:"flex", gap:4, alignItems:"center" }}>
                  <Ic n="plus" s={13} c={P.orange}/>Add
                </button>
              </div>
            </Card>
          ))}
          {search.length > 1 && results.length === 0 && <p style={{ color:P.sub, textAlign:"center", padding:28 }}>No users found for "{search}"</p>}
        </div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   DIRECT MESSAGES
══════════════════════════════════════════════════════════ */
function ChatPage({ friend, onBack, isDemo, dms, setDms }) {
  const msgs = dms[friend.id] || [];
  const [text, setText] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior:"smooth" }); }, [msgs]);

  const send = () => {
    if (!text.trim() || isDemo) return;
    setDms(p => ({ ...p, [friend.id]: [...(p[friend.id]||[]), {id:`m${Date.now()}`,from:"me",text,time:"Now",read:true}] }));
    setText(""); setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setDms(p => ({ ...p, [friend.id]: [...(p[friend.id]||[]), {id:`r${Date.now()}`,from:friend.id,text:"Got it! 💪 Keep the streak going!",time:"Now",read:false}] }));
    }, 1800);
  };

  return (
    <div style={{ display:"flex", flexDirection:"column", height:"calc(100vh - 160px)" }}>
      <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:16 }}>
        <button onClick={onBack} style={{ background:P.card, border:`1px solid ${P.border}`, borderRadius:12, padding:"9px 11px", color:P.text }}><Ic n="back" s={17} c={P.text}/></button>
        <Av t={friend.avatar} s={40} online={friend.online}/>
        <div style={{ flex:1 }}>
          <div style={{ fontFamily:"'Syne',sans-serif", color:P.text, fontWeight:700 }}>{friend.name}</div>
          <div style={{ color:friend.online ? P.green : P.sub, fontSize:12 }}>{friend.online ? "Online now" : "Offline"}</div>
        </div>
        <button style={{ background:P.card2, border:`1px solid ${P.border}`, borderRadius:10, padding:"8px 10px", color:P.sub }}><Ic n="phone" s={16} c={P.sub}/></button>
      </div>

      <div style={{ flex:1, overflowY:"auto", display:"flex", flexDirection:"column", gap:10, minHeight:0, paddingBottom:8 }}>
        {msgs.map(m => {
          const me = m.from === "me";
          return (
            <div key={m.id} style={{ display:"flex", justifyContent:me ? "flex-end" : "flex-start", alignItems:"flex-end", gap:8 }}>
              {!me && <Av t={friend.avatar} s={28}/>}
              <div>
                <div style={{ background:me ? P.orange : P.card2, color:me ? "#000" : P.text, borderRadius:me ? "18px 18px 5px 18px" : "18px 18px 18px 5px", padding:"11px 15px", maxWidth:260, border:me ? "none" : `1px solid ${P.border}`, fontSize:14, lineHeight:1.5 }}>{m.text}</div>
                <div style={{ color:P.sub, fontSize:10, marginTop:3, textAlign:me ? "right" : "left" }}>{m.time} {me && (m.read ? "✓✓" : "✓")}</div>
              </div>
            </div>
          );
        })}
        {typing && (
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <Av t={friend.avatar} s={28}/>
            <div style={{ background:P.card2, border:`1px solid ${P.border}`, borderRadius:"18px 18px 18px 5px", padding:"11px 16px", display:"flex", gap:5, alignItems:"center" }}>
              {[0,1,2].map(i => <div key={i} style={{ width:7, height:7, borderRadius:"50%", background:P.sub, animation:`pulse 1s infinite ${i*0.2}s` }}/>)}
            </div>
          </div>
        )}
        <div ref={endRef}/>
      </div>

      <div style={{ display:"flex", gap:8, paddingTop:12, borderTop:`1px solid ${P.border}` }}>
        <div style={{ flex:1 }}><Inp placeholder={isDemo ? "Sign in to message…" : `Message ${friend.name.split(" ")[0]}…`} value={text} onChange={e => setText(e.target.value)}/></div>
        <button onClick={send} disabled={!text.trim() || isDemo} style={{ background:text.trim() && !isDemo ? P.orange : "transparent", border:`1px solid ${text.trim() && !isDemo ? P.orange : P.border}`, borderRadius:12, padding:"0 16px", transition:"all .2s" }}>
          <Ic n="send" s={17} c={text.trim() && !isDemo ? "#000" : P.sub}/>
        </button>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   MESSAGES LIST
══════════════════════════════════════════════════════════ */
function MessagesListPage({ onOpenChat, friends = [], dms }) {
  return (
    <div>
      <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:26, fontWeight:800, color:P.text, marginBottom:16, letterSpacing:"-.03em" }}>Messages</h1>
      {(friends || []).map(f => {
        const msgs = dms[f.id] || [];
        const last = msgs.slice(-1)[0];
        const unread = msgs.some(m => m.from !== "me" && !m.read);
        return (
          <Card key={f.id} onClick={() => onOpenChat(f)} style={{ padding:"14px 18px", marginBottom:10 }}>
            <div style={{ display:"flex", alignItems:"center", gap:12 }}>
              <Av t={f.avatar} s={46} online={f.online}/>
              <div style={{ flex:1, minWidth:0 }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:3 }}>
                  <span style={{ fontFamily:"'Syne',sans-serif", color:P.text, fontWeight:700 }}>{f.name}</span>
                  <span style={{ color:P.sub, fontSize:11 }}>{last?.time || ""}</span>
                </div>
                <div style={{ color:unread ? P.text : P.sub, fontSize:13, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", fontWeight:unread ? 600 : 400 }}>{last?.text || "Say hi 👋"}</div>
              </div>
              {unread && <div style={{ width:10, height:10, borderRadius:"50%", background:P.orange, flexShrink:0 }}/>}
            </div>
          </Card>
        );
      })}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   PROFILE
══════════════════════════════════════════════════════════ */
function ProfilePage({ user, onLogout, challenges = [] }) {
  const [tab, setTab] = useState("stats");
  const mine = (challenges || []).filter(c => c.isJoined);
  const CAL = Array.from({ length:100 }, (_, i) => ({ day:i+1, done:i < user.streak }));

  return (
    <div>
      <div style={{ textAlign:"center", marginBottom:22 }}>
        <div style={{ width:76, height:76, borderRadius:"50%", background:`${P.orange}20`, border:`2px solid ${P.orange}50`, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:26, color:P.orange, margin:"0 auto 12px" }}>{user.avatar}</div>
        <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:22, fontWeight:800, color:P.text, letterSpacing:"-.02em" }}>{user.name}</h1>
        <div style={{ color:P.sub, fontSize:13, marginTop:4 }}>@{user.username} · Joined {user.joinedDate}</div>
        {user.isDemo && <div style={{ marginTop:8, display:"inline-block", background:`${P.gold}20`, border:`1px solid ${P.gold}40`, borderRadius:8, padding:"4px 12px", color:P.gold, fontSize:12, fontWeight:600 }}>Demo Account — Read Only</div>}
      </div>

      <Card style={{ padding:"14px 18px", marginBottom:18 }}>
        <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
          <div style={{ display:"flex", gap:8, alignItems:"center" }}>
            <div style={{ background:P.orange, borderRadius:8, padding:"3px 10px", fontFamily:"'Syne',sans-serif", fontSize:12, fontWeight:800, color:"#000" }}>LVL {user.level}</div>
            <span style={{ color:P.sub, fontSize:13 }}>Habit Builder</span>
          </div>
          <span style={{ color:P.sub, fontSize:12 }}>{user.xp}/{user.xpNext} XP</span>
        </div>
        <div style={{ height:7, background:P.dim, borderRadius:5, overflow:"hidden" }}>
          <div style={{ width:`${pct(user.xp, user.xpNext)}%`, height:"100%", background:`linear-gradient(90deg,${P.orange},${P.gold})`, borderRadius:5 }}/>
        </div>
      </Card>

      <div style={{ display:"flex", gap:6, marginBottom:18 }}>
        {["stats","badges","calendar","reminders"].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{ flex:1, padding:"9px 4px", background:tab===t ? P.card2 : "transparent", border:`1px solid ${tab===t ? P.border : "transparent"}`, borderRadius:12, color:tab===t ? P.text : P.sub, fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:11, textTransform:"capitalize" }}>{t}</button>
        ))}
      </div>

      {tab === "stats" && (
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
          {[{l:"Current Streak",v:`${user.streak} days`,c:P.orange},{l:"Completed",v:`${user.completedChallenges} done`,c:P.green},{l:"Friends",v:user.friends,c:P.purple},{l:"Badges",v:user.badges,c:P.gold},{l:"Total Check-ins",v:"1,203",c:P.teal},{l:"Best Streak",v:"47 days",c:P.pink}].map(s => (
            <Card key={s.l} style={{ padding:"16px 18px" }}>
              <div style={{ fontFamily:"'Syne',sans-serif", fontSize:24, fontWeight:800, color:s.c }}>{s.v}</div>
              <div style={{ color:P.sub, fontSize:12, marginTop:4 }}>{s.l}</div>
            </Card>
          ))}
        </div>
      )}

      {tab === "badges" && (
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10 }}>
          {[...(user.badgeList || []), {name:"Gold",icon:"🥇",desc:"50 check-ins",color:P.sub,locked:true},{name:"Century",icon:"💯",desc:"100-day streak",color:P.sub,locked:true},{name:"Platinum",icon:"💎",desc:"100 check-ins",color:P.sub,locked:true}].map(b => (
            <Card key={b.name} style={{ padding:"14px 10px", textAlign:"center", opacity:b.locked ? 0.4 : 1, background:b.locked ? P.card : `${b.color}12`, border:`1px solid ${b.locked ? P.border : b.color+"30"}` }}>
              <div style={{ fontSize:22, marginBottom:6 }}>{b.locked ? "🔒" : b.icon}</div>
              <div style={{ fontFamily:"'Syne',sans-serif", fontSize:11, fontWeight:700, color:b.locked ? P.sub : b.color }}>{b.name}</div>
              <div style={{ color:P.sub, fontSize:10, marginTop:2 }}>{b.desc}</div>
            </Card>
          ))}
        </div>
      )}

      {tab === "calendar" && (
        <div>
          <p style={{ color:P.sub, fontSize:13, marginBottom:12 }}>Your 100-day streak calendar</p>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(10,1fr)", gap:5 }}>
            {CAL.map(d => (
              <div key={d.day} title={`Day ${d.day}`} style={{ aspectRatio:"1", borderRadius:6, background:d.done ? P.orange : d.day===user.streak+1 ? P.card2 : P.dim, border:d.day===user.streak+1 ? `1px dashed ${P.sub}` : "none", opacity:d.done ? 1 : d.day===user.streak+1 ? 1 : 0.3 }}/>
            ))}
          </div>
          <div style={{ display:"flex", gap:14, marginTop:12, fontSize:12, color:P.sub }}>
            <div style={{ display:"flex", gap:6, alignItems:"center" }}><div style={{ width:12, height:12, background:P.orange, borderRadius:3 }}/> Done</div>
            <div style={{ display:"flex", gap:6, alignItems:"center" }}><div style={{ width:12, height:12, background:P.dim, borderRadius:3, opacity:.3 }}/> Upcoming</div>
          </div>
        </div>
      )}

      {tab === "reminders" && (
        <div>
          <p style={{ color:P.sub, fontSize:13, marginBottom:14 }}>Daily reminders for your active challenges:</p>
          {mine.length === 0 && <Card style={{ padding:32, textAlign:"center" }}><p style={{ color:P.sub }}>No active challenges</p></Card>}
          {mine.map(ch => (
            <Card key={ch.id} style={{ padding:"14px 18px", marginBottom:10 }}>
              <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                <div style={{ fontSize:26 }}>{ch.emoji}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontFamily:"'Syne',sans-serif", color:P.text, fontWeight:700, fontSize:14 }}>{ch.title}</div>
                  <div style={{ color:P.sub, fontSize:12, marginTop:2 }}>{ch.duration} days · {ch.category}</div>
                </div>
                <div style={{ background:`${P.gold}20`, border:`1px solid ${P.gold}40`, borderRadius:10, padding:"8px 14px", textAlign:"center" }}>
                  <div style={{ fontSize:16 }}>⏰</div>
                  <div style={{ color:P.gold, fontSize:14, fontWeight:700 }}>{ch.reminderTime}</div>
                  <div style={{ color:P.sub, fontSize:10 }}>daily</div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      <div style={{ marginTop:20 }}>
        <button onClick={onLogout} style={{ width:"100%", padding:"13px", borderRadius:14, background:`${P.red}18`, border:`1px solid ${P.red}40`, color:P.red, fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:14 }}>Sign Out</button>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════
   ROOT APP
══════════════════════════════════════════════════════════ */
export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("home");
  const [challengeId, setChallengeId] = useState(null);
  const [chatFriend, setChatFriend] = useState(null);
  const [challenges, setChallenges] = useState([]);
  const [friends, setFriends] = useState([]);
  const [friendRequests, setFriendRequests] = useState([]);
  const [dms, setDms] = useState({});
  const [showCreate, setShowCreate] = useState(false);
  const [editingChallenge, setEditingChallenge] = useState(null);
  const [toast, setToast] = useState(null);

  // Initialize data when user logs in
  useEffect(() => {
    if (user) {
      if (user.isDemo) {
        // Demo user gets mock data
        setChallenges(mkChallenges());
        setFriends(mkFriends());
        setDms(mkDMs());
        setFriendRequests([]);
      } else {
        // Real user starts with empty data
        setChallenges(mkChallenges()); // Still show public challenges
        setFriends([]);
        setDms({});
        setFriendRequests([]);
      }
    }
  }, [user]);

  const showToast = msg => setToast(msg);

  const handleCheckIn = id => {
    setChallenges(p => p.map(c => c.id === id ? {...c, myProgress:c.myProgress+1, streak:c.streak+1, checkedInToday:true} : c));
    showToast("🔥 Checked in! Streak updated.");
  };

  const handleJoin = id => {
    setChallenges(p => p.map(c => c.id === id ? {...c, isJoined:true, participants:c.participants+1} : c));
    showToast("✅ Joined the challenge!");
  };

  const handleCreate = form => {
    if (editingChallenge) {
      setChallenges(p => p.map(c => c.id === form.id ? form : c));
      showToast("✅ Challenge updated!");
    } else {
      setChallenges(p => [form, ...p]);
      showToast("🎯 Challenge created!");
    }
    setEditingChallenge(null);
  };

  const openEdit = ch => { setEditingChallenge(ch); setShowCreate(true); };
  const navTo = (p, id) => { setPage(p); if (id) setChallengeId(id); };

  if (!user) return <AuthPage onLogin={setUser}/>;

  const curCh = challenges.find(c => c.id === challengeId);
  const msgUnread = Object.entries(dms).some(([, msgs]) => msgs.some(m => m.from !== "me" && !m.read));
  const reqBadge = friendRequests.length;

  const tabs = [
    {id:"home",    icon:"home",  label:"Home"},
    {id:"explore", icon:"map",   label:"Explore"},
    {id:"friends", icon:"users", label:"Friends", badge:reqBadge},
    {id:"messages",icon:"msg",   label:"Chat",    badge:msgUnread ? 1 : 0},
    {id:"profile", icon:"user",  label:"Profile"},
  ];

  return (
    <div style={{ minHeight:"100vh", background:P.bg }}>
      <style>{`@import url('${FONT}');${GS}`}</style>
      <div style={{ position:"fixed", top:"-10%", right:"-10%", width:400, height:400, background:`radial-gradient(circle,${P.orange}09,transparent 65%)`, pointerEvents:"none", zIndex:0 }}/>
      <div style={{ position:"fixed", bottom:"15%", left:"-8%", width:320, height:320, background:`radial-gradient(circle,${P.purple}07,transparent 65%)`, pointerEvents:"none", zIndex:0 }}/>

      {toast && <Toast msg={toast} onDone={() => setToast(null)}/>}
      <ReminderBanner challenges={challenges}/>

      {(showCreate || editingChallenge) && (
        <CreateModal onClose={() => { setShowCreate(false); setEditingChallenge(null); }} onCreate={handleCreate} isDemo={user.isDemo} editChallenge={editingChallenge}/>
      )}

      {/* Top Bar */}
      <div style={{ position:"sticky", top:0, zIndex:50, background:`${P.bg}ee`, backdropFilter:"blur(16px)", borderBottom:`1px solid ${P.border}` }}>
        <div style={{ maxWidth:"min(1200px, 100%)", margin:"0 auto", display:"flex", alignItems:"center", justifyContent:"space-between", height:56, padding:"0 18px" }}>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <span style={{ fontSize:22 }}>🔥</span>
            <span style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:18, color:P.text }}>Streak<span style={{ color:P.orange }}>100</span></span>
          </div>
          <button onClick={() => { setEditingChallenge(null); setShowCreate(true); }} style={{ background:P.orange, border:"none", borderRadius:10, padding:"8px 16px", color:"#000", fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:13, display:"flex", alignItems:"center", gap:6 }}>
            <Ic n="plus" s={14} c="#000"/>New
          </button>
        </div>
      </div>

      {/* Page Content */}
      <div style={{ maxWidth:"min(1200px, 100%)", margin:"0 auto", padding:"20px 18px 90px", position:"relative", zIndex:1 }}>
        {page === "challenge" && curCh ? (
          <ChallengeDetail challenge={curCh} onBack={() => { setPage("home"); setChallengeId(null); }} onCheckIn={handleCheckIn} user={user} setChallenges={setChallenges} friends={friends} setFriends={setFriends} showToast={showToast} onEdit={openEdit}/>
        ) : page === "messages" && chatFriend ? (
          <ChatPage friend={chatFriend} onBack={() => setChatFriend(null)} isDemo={user.isDemo} dms={dms} setDms={setDms}/>
        ) : page === "home" ? (
          <Dashboard user={user} challenges={challenges} onCheckIn={handleCheckIn} onNav={navTo}/>
        ) : page === "explore" ? (
          <Explore challenges={challenges} onJoin={handleJoin} onNav={navTo}/>
        ) : page === "friends" ? (
          <FriendsPage friends={friends} setFriends={setFriends} friendRequests={friendRequests} setFriendRequests={setFriendRequests} onOpenChat={f => { setChatFriend(f); setPage("messages"); }} showToast={showToast}/>
        ) : page === "messages" ? (
          <MessagesListPage onOpenChat={f => setChatFriend(f)} friends={friends} dms={dms}/>
        ) : page === "profile" ? (
          <ProfilePage user={user} onLogout={() => setUser(null)} challenges={challenges}/>
        ) : null}
      </div>

      {/* Bottom Nav */}
      <div style={{ position:"fixed", bottom:0, left:0, right:0, background:`${P.bg}f2`, backdropFilter:"blur(18px)", borderTop:`1px solid ${P.border}`, zIndex:50 }}>
        <div style={{ maxWidth:"min(1200px, 100%)", margin:"0 auto", display:"flex" }}>
          {tabs.map(t => {
            const active = page === t.id || (page === "messages" && chatFriend && t.id === "messages");
            return (
              <button key={t.id} onClick={() => { setPage(t.id); setChallengeId(null); setChatFriend(null); }} style={{ flex:1, padding:"11px 0 9px", background:"none", border:"none", display:"flex", flexDirection:"column", alignItems:"center", gap:3, color:active ? P.orange : P.sub, transition:"color .15s", position:"relative" }}>
                <div style={{ width:40, height:30, borderRadius:10, background:active ? `${P.orange}18` : "transparent", display:"flex", alignItems:"center", justifyContent:"center", transition:"background .15s" }}>
                  <Ic n={t.icon} s={19} c={active ? P.orange : P.sub}/>
                </div>
                <span style={{ fontSize:10, fontFamily:"'Syne',sans-serif", fontWeight:700 }}>{t.label}</span>
                {t.badge > 0 && <div style={{ position:"absolute", top:6, left:"55%", background:P.red, color:"#fff", borderRadius:"50%", width:16, height:16, display:"flex", alignItems:"center", justifyContent:"center", fontSize:9, fontWeight:800 }}>{t.badge}</div>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
