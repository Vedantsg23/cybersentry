# CyberSentry AI 🛡️

**"An AI SOC intern that never sleeps."**

CyberSentry AI is an autonomous, AI-powered cybersecurity analyst agent. Built for modern Security Operations Centers (SOC), it instantly parses logs, detects threats using heuristics and LLMs, assigns severity scores, and can autonomously investigate attacks to generate professional incident reports.

---

## 🏗 Architecture & Flow Structure

The application is built on a modern decoupled architecture, combining a blazing-fast React-based frontend with a robust Python REST API, backed by an autonomous AI agent layer.

### System Flow:
1. **Data Ingestion**: The user uploads security logs (`.log`, `.txt`, `.csv`) via the Frontend.
2. **Transmission**: The Frontend sends the logs to the FastAPI Backend via RESTful endpoints.
3. **Log Parsing & Analysis**: The Backend delegates the log data to the `analyzer.py` service.
4. **Threat Detection (AI Layer)**: The AI service scans the logs for anomalies (Brute Force, SQLi, Port Scans). It evaluates the severity and categorizes the threats.
5. **Persistence**: Analyzed threats are stored in the SQLite database.
6. **Autonomous Investigation**: When triggered, the AI agent performs a deep dive into a specific threat, correlating data to generate a detailed Markdown incident report.
7. **Visualization**: The Frontend polls the Backend for updated statistics and displays the threats on the Cyberpunk Dashboard.

---

## 💻 Frontend Logic

**Tech Stack**: Next.js 14 (App Router), TypeScript, TailwindCSS, Framer Motion, Recharts.

The frontend is designed with a premium, cyberpunk-inspired glassmorphic UI. 
- **State Management**: Uses React hooks (`useState`, `useEffect`) to manage UI state and fetch data from the backend.
- **Animations**: `framer-motion` is heavily utilized to provide fluid micro-animations, drag-and-drop interactions, and page transitions.
- **Data Visualization**: `recharts` renders dynamic graphs (e.g., Threat Severity Distribution, Threat Timeline).
- **Communication**: Interacts with the backend via native `fetch` API calls to REST endpoints (`/api/upload`, `/api/threats`, `/api/dashboard-stats`, `/api/chat`).

---

## ⚙️ Backend Logic

**Tech Stack**: FastAPI, Python 3, SQLite, Pydantic, SQLAlchemy.

The backend acts as the brain of the operations, handling file processing, AI interactions, and data storage.
- **API Routing**: FastAPI provides automatic swagger documentation and handles async requests efficiently.
- **Database ORM**: SQLAlchemy manages the SQLite database, storing `Threat` and `Investigation` models.
- **AI Integration**: The `services/analyzer.py` uses AI (OpenAI/Fallback Heuristics) to intelligently parse raw logs and identify attack vectors.
- **Chatbot**: The `services/chatbot.py` provides an interactive assistant to query the SOC status and explain cybersecurity concepts.
- **CORS & Middleware**: Configured to seamlessly connect with the Next.js frontend during local development.

---

## 🚀 Necessary Implementation Steps (Quick Start)

### Prerequisites
- Python 3.10+
- Node.js 18+
- Git

### 1. Clone & Setup
```bash
git clone https://github.com/Vedantsg23/cybersentry.git
cd cybersentry
```

### 2. Environment Variables
In `backend/.env.example`, add your OpenAI API key and rename it to `.env`.
*(If no key is provided, the backend falls back to a realistic Simulation Mode).*

### 3. Run the Project
You can easily launch the entire stack using the provided batch script on Windows:
```bash
.\start.bat
```
This script will automatically:
- Start the FastAPI backend on `http://localhost:8000`
- Start the Next.js frontend on `http://localhost:3000`

### 4. Demo
- Open `http://localhost:3000`
- Click "Upload Logs" and drag the provided `sample-logs/mock-attacks.log` file.
- Watch the AI agent instantly detect and triage the threats!

---

## 🏷️ Tags
`#AI` `#CyberSecurity` `#SOC` `#Agent` `#NextJS` `#FastAPI` `#Python` `#TypeScript` `#TailwindCSS` `#Hackathon` `#MachineLearning`
