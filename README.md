# CareerPilot 🚀

AI-powered career co-pilot web application that helps you find jobs, chat with an AI assistant, and track your applications.

![CareerPilot](https://img.shields.io/badge/Status-Production%20Ready-success)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![FastAPI](https://img.shields.io/badge/FastAPI-Python%203.11-blue)
![Claude](https://img.shields.io/badge/LLM-Claude%20Sonnet%204-purple)

## ✨ Features

### 🤖 AI Assistant
- Chat with an AI that knows your CV inside-out
- Get personalized career advice, skill gap analysis, and roadmap building
- Cover letter drafting and interview preparation
- All responses grounded in your actual CV via RAG (Retrieval-Augmented Generation)

### 🔍 Job Hunter
- Natural language job search: "Find ML internships in Dhaka"
- AI-powered fit scoring (0-100) for each job
- See WHY each job matches (2-sentence explanation)
- Matched skills vs Missing skills analysis
- Powered by SerpAPI + Claude AI

### 📊 Application Tracker
- Drag-and-drop Kanban board (Applied → Interviewing → Offer → Rejected)
- Track applications with dates, notes, and match scores
- Real-time statistics dashboard
- Persistent storage across sessions

### 📄 CV RAG Core
- Upload PDF resume/CV
- Automatic parsing and chunking by sections
- Vector embeddings stored in ChromaDB
- Semantic search for relevant CV context

## 🛠️ Tech Stack

### Frontend
- **Next.js 14** (App Router)
- **Tailwind CSS** (Dark command-center theme)
- **TypeScript**
- **@dnd-kit** (Drag-and-drop)
- **Axios** (API calls)

### Backend
- **FastAPI** (Python 3.11+)
- **ChromaDB** (Vector database with persistence)
- **SQLite** (SQLAlchemy ORM)
- **Claude Sonnet 4** (LLM via Anthropic API)
- **PyMuPDF** (PDF parsing)
- **SerpAPI** (Job search)

## 🚀 Quick Start

### Prerequisites
- Python 3.11+
- Node.js 18+
- npm or yarn
- API Keys: Anthropic API, SerpAPI

**OR use Docker** (recommended for quick testing):
- Docker Desktop installed
- See `DOCKER.md` for Docker setup (3 simple steps)

### 1. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv .venv

# Activate virtual environment
# Windows:
.venv\Scripts\activate
# Mac/Linux:
source .venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env

# Add your API keys to .env:
# ANTHROPIC_API_KEY=sk-ant-your-key-here
# SERPAPI_KEY=your-serpapi-key-here

# Run the server
uvicorn main:app --reload
```

Backend runs on: **http://localhost:8000**

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

Frontend runs on: **http://localhost:3000**

### 3. Docker Setup (Alternative)

If you prefer Docker:

```bash
# Create .env file with API keys
cp backend/.env.example .env
# Edit .env and add your keys

# Start with Docker Compose
docker-compose up --build

# Access app at http://localhost:3000
```

See `DOCKER.md` for detailed Docker instructions.

### 4. First-Time Setup

1. Open http://localhost:3000
2. Upload your PDF resume/CV
3. Wait for processing (< 10 seconds)
4. Start using all features!

## 📱 Features Walkthrough

### 1. Upload CV
- Drag-and-drop or click to upload PDF
- Watch progress: Parsing → Chunking → Embedding → Ready
- CV is stored in ChromaDB for semantic search

### 2. Chat with AI Assistant
- Ask: "What are my strongest skills?"
- Ask: "Am I ready for senior ML roles?"
- Ask: "Create a 3-month learning roadmap"
- See which CV sections were used for each response

### 3. Search Jobs
- Type: "Find ML internships in Dhaka"
- Get 10+ jobs with AI fit scores
- See matched skills (green) vs missing skills (gray)
- Click "Add to Tracker" to save interesting jobs

### 4. Track Applications
- Drag cards between columns (Applied → Interviewing → Offer → Rejected)
- Cards persist across sessions
- View statistics: total applications, response rate, average score

## 🏗️ Architecture

### RAG Pattern (Critical)
Every AI response follows this pattern:
1. Query ChromaDB with user message → Get top 5 CV chunks
2. Inject chunks into Claude system prompt as "CV Context"
3. Generate response grounded in actual CV data
4. **Never** hardcode or fake AI responses

### File Structure
```
CareerPilot/
├── backend/
│   ├── main.py              # FastAPI app
│   ├── database.py          # SQLAlchemy models
│   ├── routers/
│   │   ├── cv.py           # CV upload & RAG
│   │   ├── chat.py         # AI assistant
│   │   ├── jobs.py         # Job search & scoring
│   │   └── tracker.py      # Kanban & stats
│   └── services/
│       ├── rag.py          # ChromaDB logic
│       ├── llm.py          # Claude API calls
│       └── parser.py       # PDF parsing
├── frontend/
│   ├── app/
│   │   ├── page.tsx        # Dashboard
│   │   ├── chat/page.tsx   # AI Assistant
│   │   ├── jobs/page.tsx   # Job Hunter
│   │   └── tracker/page.tsx # Kanban
│   └── components/
│       ├── CVUpload.tsx
│       ├── ChatWindow.tsx
│       ├── JobCard.tsx
│       ├── KanbanBoard.tsx
│       └── Sidebar.tsx
└── README.md
```

## 🎨 Design System

- **Background**: #0A0A0F (Dark)
- **Cards**: #13131A with subtle border
- **Accent**: #00FFFF (Cyan)
- **Success**: #00E5A0 | **Warning**: #FFB800 | **Danger**: #FF4D6D
- **Fonts**: Syne (headings), DM Sans (body), JetBrains Mono (code/numbers)

## 📊 Database Schema

### SQLite Tables
- `users` - User accounts (single user for MVP)
- `cv_uploads` - CV metadata
- `conversations` - Chat sessions
- `messages` - Chat history with CV context
- `job_applications` - Tracked applications with scores and skills
- `goals` - Weekly application targets (future)

### ChromaDB Collections
- `cv_chunks` - Embedded CV sections with metadata

## 🧪 Testing

```bash
# Test CV upload
curl -X POST http://localhost:8000/api/cv/upload \
  -F "file=@resume.pdf"

# Test chat
curl -X POST http://localhost:8000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What are my skills?"}'

# Test job search
curl -X POST http://localhost:8000/api/jobs/search \
  -H "Content-Type: application/json" \
  -d '{"query": "Find ML jobs in London"}'
```

## 🚢 Deployment

### Backend
- Deploy to Railway, Render, or AWS EC2
- Set environment variables
- Persist ChromaDB and SQLite to volume

### Frontend
- Deploy to Vercel
- Set `NEXT_PUBLIC_API_URL` to backend URL

## 🔒 Security

- API keys stored in `.env` (gitignored)
- CV files stored locally (not in repo)
- SQLite database gitignored
- ChromaDB persistence gitignored
- CORS enabled only for localhost:3000

## 📈 Performance

- CV upload: < 10 seconds
- Job search: < 30 seconds (includes AI scoring)
- Chat response: < 5 seconds
- All responses cached where appropriate

## 🤝 Contributing

This is a personal project built as a demonstration of AI-powered career tools.

## 📄 License

MIT License - See LICENSE file for details

## 🙏 Acknowledgments

- **Claude Sonnet 4** by Anthropic for LLM capabilities
- **SerpAPI** for job search data
- **Next.js** team for amazing React framework
- **FastAPI** for blazing-fast Python API framework
- **ChromaDB** for vector database
- **@dnd-kit** for drag-and-drop functionality

## 📞 Support

For issues or questions, please open an issue on GitHub.

---

Built with ❤️ using AI-first principles
