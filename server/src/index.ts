
import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { createServer } from 'http';
import { Server } from 'socket.io';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: 'http://localhost:5173' } });
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 200 * 1024 * 1024 } });

app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

const users = [
  { email: 'admin@videotruth.ai', password: 'password123', role: 'Admin', name: 'Avery Stone' },
  { email: 'analyst@videotruth.ai', password: 'password123', role: 'Video Analyst', name: 'Maya Chen' },
  { email: 'reviewer@videotruth.ai', password: 'password123', role: 'Forensics Reviewer', name: 'Noah Rivera' },
];

const manipulationTypes = ['Face swap', 'Lip-sync mismatch', 'Temporal inconsistency', 'Synthetic face generation', 'Compression artifact cluster', 'Audio-video mismatch'];
const notes = ['Boundary blending artifact detected near face region', 'Temporal flicker between adjacent frames', 'Mouth movement appears inconsistent with audio signal', 'Abnormal eye-blink cadence detected', 'Face texture inconsistency under compression'];

app.get('/api/health', (_req, res) => res.json({ ok: true, service: 'VideoTruth AI API' }));

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find((u) => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ message: 'Invalid demo credentials' });
  const { password: _p, ...safeUser } = user;
  res.json({ token: 'demo-videotruth-token', user: safeUser });
});

function buildResult(file: Express.Multer.File) {
  const seed = Array.from(file.originalname).reduce((a, c) => a + c.charCodeAt(0), 0) + file.size;
  const confidence = 72 + (seed % 24);
  const risk = confidence >= 90 ? 'Critical' : confidence >= 84 ? 'High' : confidence >= 76 ? 'Medium' : 'Low';
  const prediction = confidence >= 84 ? 'Suspicious Deepfake Video' : confidence >= 76 ? 'Needs Manual Review' : 'Likely Authentic';
  const frames = 900 + (seed % 3200);
  const suspiciousFrames = Array.from({ length: 4 }).map((_, i) => ({
    frame: Math.floor((frames / 5) * (i + 1)),
    score: Math.min(99, confidence - 8 + i * 4),
    note: notes[(seed + i) % notes.length]
  }));
  return {
    filename: file.originalname,
    prediction,
    confidence,
    risk,
    manipulationType: manipulationTypes[seed % manipulationTypes.length],
    duration: `${1 + (seed % 4)}m ${10 + (seed % 49)}s`,
    frames,
    suspiciousFrames,
    summary: `The demo engine found ${risk.toLowerCase()}-level synthetic-media indicators. Results are simulated for portfolio demonstration and should be replaced by a trained video model for production use.`,
    recommendations: [
      'Inspect highlighted frame clusters manually.',
      'Compare audio and lip movement alignment.',
      'Run a second model pass before final forensic decision.',
      'Store reviewer notes in the case history.'
    ]
  };
}

app.post('/api/analyze/video', upload.single('video'), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No video file uploaded' });
  const result = buildResult(req.file);
  io.emit('security-alert', { message: `New ${result.risk} video case: ${req.file.originalname}` });
  res.json({ result });
});

app.get('/api/reports', (_req, res) => {
  res.json({ reports: [
    { id: 'VT-2048', title: 'Political interview clip', risk: 'High', type: 'Lip-sync mismatch' },
    { id: 'VT-2047', title: 'CEO payment request video', risk: 'Critical', type: 'Face swap' },
    { id: 'VT-2046', title: 'Social media testimony', risk: 'Medium', type: 'Compression artifacts' }
  ]});
});

io.on('connection', (socket) => {
  socket.emit('security-alert', { message: 'VideoTruth AI realtime forensics channel connected' });
});

setInterval(() => {
  const samples = ['Suspicious face-boundary artifact detected', 'New video submitted to case queue', 'Audio-video sync check completed', 'Reviewer escalated high-risk video'];
  io.emit('security-alert', { message: samples[Math.floor(Math.random() * samples.length)] });
}, 15000);

const PORT = process.env.PORT || 5000;
httpServer.listen(PORT, () => console.log(`VideoTruth AI server running at http://localhost:${PORT}`));
