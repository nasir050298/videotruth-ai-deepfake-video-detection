# VideoTruth AI — Deepfake Video Detection & Forensics Dashboard

VideoTruth AI is a full-stack AI deepfake video detection and video forensics dashboard designed for fake video analysis, frame-level inspection, face-manipulation review, audio-visual sync checking, synthetic media risk scoring, and forensic case management.

The current version is a portfolio/demo system with a simulated deepfake-video detection engine and a video machine learning integration template. It is designed so that real models such as XceptionNet, EfficientNet + LSTM, 3D CNN, Video Swin Transformer, or audio-visual synchronization models can be integrated later.

---

## Features

- Role-based demo login
- Deepfake video forensics dashboard with detection KPIs
- Video upload and deepfake prediction workflow
- Demo real/fake/suspicious prediction result with confidence score
- Risk classification: Low, Medium, High, Critical
- Animated cinematic scanning UI
- Frame Forensics interface with suspicious frame cards
- Face Manipulation Review module
- Audio-Visual Sync Check section
- Detection Reports module
- Threat Intelligence and Case Queue pages
- AI Assistant panel for explaining suspicious video results
- Realtime video-forensics alerts using Socket.IO
- Professional dark cinematic black/navy, cyan, and red forensic theme
- Animated frontend using Framer Motion
- Video ML inference template for future model integration

---

## Tech Stack

### Frontend

- React
- Vite
- TypeScript
- Framer Motion
- Recharts
- Lucide React
- Socket.IO Client
- CSS-based responsive UI

### Backend

- Node.js
- Express
- TypeScript
- Socket.IO
- Multer for video upload
- JWT-style demo authentication
- In-memory demo data

### AI/ML Integration

- Python video inference template
- Demo deepfake-video prediction engine
- Future support for frame-level and temporal video deepfake models

---

## Main Modules

- Dashboard
- Video Analyzer
- Frame Forensics
- Face Manipulation Review
- Audio-Visual Sync Check
- Detection Reports
- Model Lab
- Case Queue
- Threat Intelligence
- AI Assistant
- Security Center

---

## Demo Login

Admin:

```txt
Email: admin@videotruth.ai
Password: password123
```

Video Analyst:

```txt
Email: analyst@videotruth.ai
Password: password123
```

Forensics Reviewer:

```txt
Email: reviewer@videotruth.ai
Password: password123
```

---

## Run Locally

```bash
npm install
npm run install:all
npm run dev
```

Frontend:

```txt
http://localhost:5173
```

Backend:

```txt
http://localhost:5000
```

---

## Project Structure

```txt
videotruth-ai-deepfake-video-detection/
├── client/
│   ├── src/
│   ├── package.json
│   └── vite.config.ts
├── server/
│   ├── src/
│   ├── package.json
│   └── tsconfig.json
├── ml/
│   └── video_inference_template.py
├── package.json
├── README.md
└── .gitignore
```

---

## Current AI Status

The current version uses a demo deepfake-video detection engine so that the full-stack system can run without requiring large trained model files or external AI APIs.

```txt
Frontend dashboard: Working
Backend API: Working
Video upload: Working
Prediction workflow: Demo/simulated
Realtime alerts: Working
Video ML template: Included
Real trained model integration: Not connected yet
Production-ready: No
Portfolio-ready: Yes
```

---

## Supported Video File Types

```txt
.mp4
.mov
.avi
.webm
.mkv
```

For production use, video validation, duration limits, virus scanning, storage security, transcoding, and privacy controls should be added.

---

## How to Integrate a Real Video AI Model

To make VideoTruth AI perform real deepfake-video detection, a trained video model can be connected using the included Python inference template.

Suggested steps:

1. Train or download a deepfake-video detection model.
2. Save the model checkpoint as `.pth`, `.pt`, `.onnx`, `.pkl`, or `.joblib`.
3. Keep large model files outside GitHub, or use Git LFS if needed.
4. Update `ml/video_inference_template.py` to load the trained model.
5. Extract frames from uploaded videos using OpenCV.
6. Detect/crop faces from frames if the model requires face crops.
7. Apply the same preprocessing used during training.
8. Run frame-level and/or temporal inference.
9. Aggregate frame predictions into a video-level score.
10. Return prediction, confidence score, risk level, and suspicious frame indexes to the backend.

---

## Possible Real AI Models

- XceptionNet for frame-level deepfake detection
- EfficientNet + LSTM temporal model
- 3D CNN
- CNN + GRU/LSTM
- Video Vision Transformer
- Video Swin Transformer
- Face landmark inconsistency model
- Lip-sync consistency model
- Audio-visual mismatch model
- Ensemble of frame and temporal predictions

---

## Future Improvements

### AI and Video Analysis

- Real deepfake-video detection model integration
- Frame extraction using OpenCV or FFmpeg
- Face detection and face-crop preprocessing
- Frame-level manipulation heatmap
- Temporal inconsistency detection
- Lip-sync mismatch detection
- Audio-visual synchronization analysis
- Face landmark inconsistency detection
- Eye-blink and facial motion pattern analysis
- Video compression artifact analysis
- Batch video analysis
- Long-video chunking and segment-level detection
- Suspicious frame timeline visualization
- Explainable AI reports for manipulated regions
- Confidence calibration and threshold tuning

### Backend and Data

- Persistent database integration using MongoDB or PostgreSQL
- Detection history and forensic case storage
- Secure video file storage
- Cloud storage using AWS S3, Cloudinary, or similar services
- Background job queue for long video processing
- API documentation using Swagger or Postman collection
- File size, type, duration, and codec validation
- Rate limiting and abuse protection
- Logging and monitoring for backend services

### Frontend and User Experience

- Real video player with suspicious frame markers
- Interactive frame timeline
- Frame-by-frame inspection mode
- Side-by-side original and analyzed frame viewer
- Report export as PDF
- Case status workflow: New, Under Review, Verified, Escalated, Closed
- Search and filtering for video cases
- Reviewer comments and decision history
- Dark/light theme toggle
- More advanced scanning animations
- Mobile-responsive forensic review UI

### Security and Production

- Secure authentication with password hashing
- JWT access and refresh token system
- Role-based access control
- Admin user management
- Audit logs for all detection and review actions
- Secure upload handling
- Environment variable support for production secrets
- HTTPS deployment configuration
- Docker support for frontend, backend, and AI service
- Separate Python FastAPI inference microservice
- CI/CD pipeline using GitHub Actions
- Unit and API tests
- Production health-check endpoints

---

## Security Notice

This project is for educational, portfolio, and demonstration purposes only. The current version uses demo authentication and a simulated deepfake-video detection engine. It should not be used as a production forensic or security system without real model integration, secure authentication, input validation, database persistence, audit logging, privacy controls, and deployment hardening.

---

## Ethical Notice

Deepfake video detection systems should be used responsibly. Real-world use should consider privacy, consent, legal implications, false positives, false negatives, and the risk of over-reliance on automated detection. This project is intended as a technical prototype and portfolio demonstration, not as a final forensic authority.

---

## GitHub Description

A full-stack AI deepfake video detection and video forensics dashboard built with React, TypeScript, Express, Socket.IO, Recharts, Framer Motion, and video ML integration templates for frame analysis, face manipulation review, audio-visual sync checking, and synthetic video risk scoring.
