# CareerPilot Setup Guide

## Prerequisites
- Python 3.11+
- Node.js 18+
- npm or yarn

## Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
copy .env.example .env  # Windows
# OR
cp .env.example .env    # Mac/Linux

# Edit .env and add your API keys:
# ANTHROPIC_API_KEY=sk-ant-your-key-here
# SERPAPI_KEY=your-serpapi-key-here

# Run the server
uvicorn main:app --reload
```

Backend will run on: **http://localhost:8000**

## Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Run development server
npm run dev
```

Frontend will run on: **http://localhost:3000**

## Verify Setup

1. Backend health check:
   ```bash
   curl http://localhost:8000/health
   ```
   Should return: `{"success": true, "data": {"status": "healthy"}, "error": null}`

2. Open browser:
   - Go to http://localhost:3000
   - You should see the CareerPilot dashboard
   - CV Status should show "No CV Uploaded"

## Phase 2 Testing

1. Click "Upload Now" on the dashboard
2. Drag and drop a PDF resume OR click "Choose File"
3. Watch the progress stages:
   - 📄 Parsing PDF
   - 📦 Chunking by sections
   - 🧠 Embedding with AI
   - ✅ Ready
4. Dashboard should update with "CV Ready ✓"

## Troubleshooting

### TypeScript Errors in Frontend
If you see "Cannot find module 'react'" errors:
```bash
cd frontend
npm install
```

### Backend Import Errors
Make sure virtual environment is activated and all dependencies installed:
```bash
pip list | grep -i "fastapi\|chromadb\|anthropic"
```

### ChromaDB Errors
ChromaDB directory will be created automatically on first CV upload.
Location: `backend/chroma_db/`

### Database Errors
SQLite database will be created automatically on first run.
Location: `backend/careerapp.db`

## What's Working (Phase 2)

✅ Backend API running on port 8000
✅ Frontend running on port 3000
✅ CV upload with drag-and-drop
✅ PDF parsing with PyMuPDF
✅ Semantic chunking by sections
✅ Embedding generation
✅ ChromaDB storage with persistence
✅ Dashboard CV status display
✅ Feature gating (chat/jobs require CV)

## Next Steps

- **Phase 3**: AI Assistant - Chat with CV context
- **Phase 4**: Job Hunter - Search and score jobs
- **Phase 5**: Tracker - Kanban board and goals
- **Phase 6**: Polish - Animations and mobile support
