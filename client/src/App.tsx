
import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { io } from 'socket.io-client';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Activity, AlertTriangle, Bot, Camera, CheckCircle, Clapperboard, Eye, FileVideo, Film, Fingerprint, Gauge, LayoutDashboard, Lock, LogOut, Radar, ScanFace, Search, Shield, ShieldAlert, Upload, Users, Waves, Zap } from 'lucide-react';

type User = { email: string; role: string; name: string };
type Prediction = { filename: string; prediction: string; confidence: number; risk: string; manipulationType: string; duration: string; frames: number; suspiciousFrames: { frame: number; score: number; note: string }[]; summary: string; recommendations: string[] };

const API = 'http://localhost:5000/api';

const nav = [
  ['Dashboard', LayoutDashboard],
  ['Video Analyzer', FileVideo],
  ['Frame Forensics', Film],
  ['Face Review', ScanFace],
  ['AV Sync Check', Waves],
  ['Detection Reports', ShieldAlert],
  ['Model Lab', Bot],
  ['Case Queue', Users],
  ['Threat Intel', Radar],
  ['Security Center', Lock],
];

const kpis = [
  { label: 'Videos analyzed', value: '1,284', trend: '+18.4%', icon: FileVideo },
  { label: 'Fake detected', value: '327', trend: '+7.1%', icon: AlertTriangle },
  { label: 'Avg. confidence', value: '91.6%', trend: '+3.2%', icon: Gauge },
  { label: 'Pending review', value: '42', trend: '-5.8%', icon: Eye },
];

const trendData = [
  { day: 'Mon', real: 42, fake: 18, suspicious: 13 },
  { day: 'Tue', real: 55, fake: 25, suspicious: 11 },
  { day: 'Wed', real: 48, fake: 31, suspicious: 17 },
  { day: 'Thu', real: 67, fake: 26, suspicious: 18 },
  { day: 'Fri', real: 72, fake: 39, suspicious: 21 },
  { day: 'Sat', real: 64, fake: 29, suspicious: 16 },
  { day: 'Sun', real: 83, fake: 44, suspicious: 27 },
];

const modelData = [
  { name: 'Xception', acc: 91 },
  { name: 'Eff-LSTM', acc: 93 },
  { name: '3D CNN', acc: 88 },
  { name: 'Video ViT', acc: 95 },
  { name: 'AV Sync', acc: 89 },
];

const riskPie = [
  { name: 'Low', value: 38 },
  { name: 'Medium', value: 27 },
  { name: 'High', value: 22 },
  { name: 'Critical', value: 13 },
];

const sampleCases = [
  { id: 'VT-2048', title: 'Political interview clip', type: 'Lip-sync mismatch', risk: 'High', status: 'Under Review' },
  { id: 'VT-2047', title: 'CEO payment request video', type: 'Face swap', risk: 'Critical', status: 'Escalated' },
  { id: 'VT-2046', title: 'Social media testimony', type: 'Compression artifacts', risk: 'Medium', status: 'New' },
  { id: 'VT-2045', title: 'News footage excerpt', type: 'Temporal inconsistency', risk: 'High', status: 'Verified' },
];

function useSocketAlerts() {
  const [alerts, setAlerts] = useState<string[]>([]);
  useEffect(() => {
    const socket = io('http://localhost:5000');
    socket.on('security-alert', (msg) => setAlerts((prev) => [msg.message, ...prev].slice(0, 4)));
    return () => { socket.disconnect(); };
  }, []);
  return alerts;
}

function Login({ onLogin }: { onLogin: (u: User) => void }) {
  const [email, setEmail] = useState('admin@videotruth.ai');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setError('');
    try {
      const res = await fetch(`${API}/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Login failed');
      localStorage.setItem('videotruthUser', JSON.stringify(data.user));
      onLogin(data.user);
    } catch (err: any) { setError(err.message || 'Failed to login'); }
  };
  return <div className="login-shell">
    <div className="cinema-grid" />
    <motion.div className="login-card" initial={{ opacity: 0, y: 25, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .6 }}>
      <div className="brand-mark"><Clapperboard/><span>VideoTruth AI</span></div>
      <h1>Deepfake Video Forensics</h1>
      <p>Analyze videos, inspect suspicious frames, and score synthetic-media risk with a cinematic AI command center.</p>
      <form onSubmit={submit}>
        <label>Email</label><div className="field"><Shield size={18}/><input value={email} onChange={e=>setEmail(e.target.value)} /></div>
        <label>Password</label><div className="field"><Lock size={18}/><input type="password" value={password} onChange={e=>setPassword(e.target.value)} /></div>
        {error && <div className="error">{error}</div>}
        <motion.button
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
  className="login-btn"
  type="submit"
>
  Enter Forensics Console
</motion.button>
      </form>
      <div className="demo-box">Demo: admin@videotruth.ai / password123</div>
    </motion.div>
    <motion.div className="scanner-orb" animate={{ rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }} />
  </div>
}

function Sidebar({ active, setActive, user, logout }: any) {
  return <aside className="sidebar">
    <div className="logo"><div className="logo-icon"><Camera /></div><div><strong>VideoTruth</strong><span>AI Forensics</span></div></div>
    <nav>{nav.map(([item, Icon]: any) => <button key={item} onClick={()=>setActive(item)} className={active===item?'active':''}><Icon size={18}/>{item}</button>)}</nav>
    <div className="user-mini"><div><strong>{user.name}</strong><span>{user.role}</span></div><button onClick={logout}><LogOut size={16}/></button></div>
  </aside>
}

function Header({ active, alerts }: { active:string; alerts:string[] }) {
  return <header className="topbar">
    <div><p>AI Deepfake Video Detection</p><h2>{active}</h2></div>
    <div className="top-actions"><div className="search"><Search size={17}/><span>Search case, frame, model...</span></div><div className="live-dot"><span/>Live SOC</div></div>
    {alerts[0] && <motion.div className="floating-alert" initial={{opacity:0,y:-12}} animate={{opacity:1,y:0}}><Zap size={16}/>{alerts[0]}</motion.div>}
  </header>
}

function Dashboard() {
  return <div className="page-grid">
    <div className="hero panel wide">
      <div>
        <span className="eyebrow">Synthetic Video Risk Console</span>
        <h1>Detect face swaps, temporal artifacts, and audio-video inconsistencies.</h1>
        <p>VideoTruth AI combines forensic review workflow, AI risk scoring, suspicious frame summaries, and case-level reporting in one command center.</p>
        <div className="hero-actions"><button className="primary-btn"><Upload size={17}/>Analyze video</button><button className="ghost-btn"><Film size={17}/>Review frames</button></div>
      </div>
      <motion.div className="video-scan" initial={{opacity:0,scale:.95}} animate={{opacity:1,scale:1}}>
        <div className="scan-frame"><div className="face-box"/><div className="scan-line"/><span>FRAME RISK 87%</span></div>
      </motion.div>
    </div>
    <div className="kpi-row wide">{kpis.map(({label,value,trend,icon:Icon})=><motion.div className="kpi panel" key={label} whileHover={{y:-5}}><Icon/><span>{label}</span><strong>{value}</strong><small>{trend}</small></motion.div>)}</div>
    <div className="panel chart-card"><h3>Weekly detection trend</h3><ResponsiveContainer height={260}><AreaChart data={trendData}><defs><linearGradient id="fake" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#ef4444" stopOpacity={0.7}/><stop offset="95%" stopColor="#ef4444" stopOpacity={0}/></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke="#1e293b"/><XAxis dataKey="day" stroke="#94a3b8"/><YAxis stroke="#94a3b8"/><Tooltip contentStyle={{background:'#08111f',border:'1px solid #24415f',color:'#fff'}}/><Area type="monotone" dataKey="fake" stroke="#ef4444" fill="url(#fake)"/><Area type="monotone" dataKey="real" stroke="#22d3ee" fill="#22d3ee22"/><Area type="monotone" dataKey="suspicious" stroke="#f59e0b" fill="#f59e0b22"/></AreaChart></ResponsiveContainer></div>
    <div className="panel chart-card"><h3>Risk distribution</h3><ResponsiveContainer height={260}><PieChart><Pie data={riskPie} dataKey="value" innerRadius={55} outerRadius={90}>{riskPie.map((_,i)=><Cell key={i} fill={['#22c55e','#f59e0b','#ef4444','#a855f7'][i]}/>)}</Pie><Tooltip contentStyle={{background:'#08111f',border:'1px solid #24415f',color:'#fff'}}/></PieChart></ResponsiveContainer></div>
    <div className="panel wide"><h3>Recent forensic cases</h3><div className="case-list">{sampleCases.map(c=><div className="case-row" key={c.id}><strong>{c.id}</strong><span>{c.title}</span><em>{c.type}</em><b className={`risk ${c.risk.toLowerCase()}`}>{c.risk}</b><small>{c.status}</small></div>)}</div></div>
  </div>
}

function Analyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Prediction | null>(null);
  const analyze = async () => {
    if (!file) return;
    setLoading(true); setResult(null);
    const form = new FormData(); form.append('video', file);
    const res = await fetch(`${API}/analyze/video`, { method: 'POST', body: form });
    const data = await res.json();
    setTimeout(()=>{ setResult(data.result); setLoading(false); }, 900);
  };
  return <div className="page-grid">
    <div className="panel wide analyzer-panel">
      <div className="upload-zone">
        <FileVideo size={46}/><h2>Upload video for deepfake analysis</h2><p>Supported demo formats: MP4, MOV, AVI, WEBM, MKV. The current engine returns simulated forensics results.</p>
        <input type="file" accept="video/*" onChange={(e)=>setFile(e.target.files?.[0] || null)} />
        {file && <div className="file-pill"><Clapperboard size={16}/>{file.name}</div>}
        <button className="primary-btn" onClick={analyze} disabled={!file || loading}>{loading ? 'Scanning frames...' : 'Run Deepfake Scan'}</button>
      </div>
      <div className="forensic-display">
        <div className="film-strip">{Array.from({length:9}).map((_,i)=><motion.div key={i} className="film-cell" animate={loading?{opacity:[.3,1,.3]}:{}} transition={{repeat:Infinity,delay:i*.08,duration:.9}} />)}</div>
        <div className="scan-box"><div className="scan-line"/><span>{loading ? 'EXTRACTING TEMPORAL FEATURES' : 'READY FOR FRAME ANALYSIS'}</span></div>
      </div>
    </div>
    {result && <motion.div className="panel wide result-card" initial={{opacity:0,y:20}} animate={{opacity:1,y:0}}>
      <div className="result-head"><div><span className="eyebrow">AI Result</span><h2>{result.prediction}</h2><p>{result.summary}</p></div><div className={`score-ring ${result.risk.toLowerCase()}`}><strong>{result.confidence}%</strong><span>{result.risk}</span></div></div>
      <div className="result-grid"><div><b>Manipulation type</b><span>{result.manipulationType}</span></div><div><b>Duration</b><span>{result.duration}</span></div><div><b>Frame count</b><span>{result.frames}</span></div><div><b>Filename</b><span>{result.filename}</span></div></div>
      <h3>Suspicious frame indicators</h3><div className="frame-grid">{result.suspiciousFrames.map(f=><div className="frame-card" key={f.frame}><Film/><strong>Frame {f.frame}</strong><span>{f.score}% risk</span><p>{f.note}</p></div>)}</div>
      <h3>Recommended actions</h3><ul className="recommendations">{result.recommendations.map(r=><li key={r}><CheckCircle size={16}/>{r}</li>)}</ul>
    </motion.div>}
  </div>
}

function GenericPage({ title }: {title:string}) {
  const cards = useMemo(()=>({
    'Frame Forensics':['Suspicious frame grid','Temporal artifact heatmap','Compression noise indicators','Manual review tags'],
    'Face Review':['Face swap confidence','Landmark jitter signals','Eye blink inconsistency','Boundary blending artifacts'],
    'AV Sync Check':['Lip movement alignment','Voice/video delay score','Phoneme mismatch markers','Audio tamper signals'],
    'Detection Reports':['Case PDF summary','Evidence timeline','Reviewer notes','Risk decision status'],
    'Model Lab':['XceptionNet baseline','EfficientNet + LSTM','Video Swin Transformer','Audio-visual ensemble'],
    'Case Queue':['New submissions','Under review','Escalated cases','Verified decisions'],
    'Threat Intel':['Political deepfakes','CEO fraud attempts','Synthetic social videos','Misinformation campaigns'],
    'Security Center':['Access logs','Upload controls','Audit trail','Privacy safeguards']
  } as Record<string, string[]>)[title] || ['AI workflow','Risk scoring','Review pipeline','Analytics'], [title]);
  return <div className="page-grid">
    <div className="panel wide section-hero"><span className="eyebrow">{title}</span><h1>{title} Workspace</h1><p>Professional demo module for the VideoTruth AI deepfake-video forensics platform.</p></div>
    {cards.map((c:string,i:number)=><motion.div className="panel module-card" key={c} initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{delay:i*.08}}><div className="module-icon"><Fingerprint/></div><h3>{c}</h3><p>Track, inspect, and document forensic findings using a clean AI-assisted workflow.</p><div className="progress"><span style={{width:`${65+i*7}%`}}/></div></motion.div>)}
    <div className="panel chart-card wide"><h3>Model performance comparison</h3><ResponsiveContainer height={280}><BarChart data={modelData}><CartesianGrid strokeDasharray="3 3" stroke="#1e293b"/><XAxis dataKey="name" stroke="#94a3b8"/><YAxis stroke="#94a3b8"/><Tooltip contentStyle={{background:'#08111f',border:'1px solid #24415f',color:'#fff'}}/><Bar dataKey="acc" fill="#22d3ee" radius={[8,8,0,0]}/></BarChart></ResponsiveContainer></div>
  </div>
}

function AIAssistant() {
  return <div className="page-grid"><div className="panel wide assistant"><Bot size={42}/><h1>AI Forensics Assistant</h1><p>Ask the assistant to explain suspicious frame artifacts, suggest review steps, summarize a detection report, or compare model outputs.</p><div className="chat"><div className="bubble user">Why was this video marked suspicious?</div><div className="bubble bot">The demo engine detected temporal face-boundary inconsistency, possible lip-sync mismatch, and unusually high frame-level risk around the middle segment.</div><div className="bubble user">What should a reviewer check?</div><div className="bubble bot">Review frame clusters with high scores, compare audio and mouth movement alignment, and inspect face edges under compression.</div></div></div></div>
}

function App() {
  const [user, setUser] = useState<User | null>(()=>{ try { return JSON.parse(localStorage.getItem('videotruthUser')||'null'); } catch { return null; }});
  const [active, setActive] = useState('Dashboard');
  const alerts = useSocketAlerts();
  const logout = () => { localStorage.removeItem('videotruthUser'); setUser(null); };
  if (!user) return <Login onLogin={setUser}/>;
  return <div className="app"><Sidebar active={active} setActive={setActive} user={user} logout={logout}/><main><Header active={active} alerts={alerts}/><AnimatePresence mode="wait"><motion.div key={active} initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-15}} transition={{duration:.25}}>{active==='Dashboard'?<Dashboard/>:active==='Video Analyzer'?<Analyzer/>:active==='AI Assistant'?<AIAssistant/>:<GenericPage title={active}/>}</motion.div></AnimatePresence></main></div>
}

export default App;
