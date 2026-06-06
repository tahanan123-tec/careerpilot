# CareerPilot - Quick Reference

## 🚀 Start Commands

### Option 1: Manual (Development)

```bash
# Backend (Terminal 1)
cd backend
.venv\Scripts\activate
uvicorn main:app --reload

# Frontend (Terminal 2)
cd frontend
npm run dev
```

### Option 2: Docker (Recommended for Quick Testing)

```bash
# Create .env file first
cp backend/.env.example .env
# Add your API keys to .env

# Start everything
docker-compose up --build

# Stop
docker-compose down
```

See `DOCKER.md` for detailed Docker instructions.

---

### URLs

- Backend: http://localhost:8000
- Frontend: http://localhost:3000
- API Docs: http://localhost:8000/docs

---

## 📁 File Locations

### Need to add an API endpoint?
→ `backend/routers/*.py`

### Need to modify CV parsing logic?
→ `backend/services/parser.py`

### Need to change how RAG works?
→ `backend/services/rag.py`

### Need to adjust Claude prompts?
→ `backend/services/llm.py`

### Need to add a new page?
→ `frontend/app/[name]/page.tsx`

### Need to create a component?
→ `frontend/components/ComponentName.tsx`

### Need to update styling?
→ `frontend/app/globals.css` or Tailwind classes

---

## 🗄️ Database

### SQLite Location
`backend/careerapp.db`

### Inspect Database
```bash
sqlite3 backend/careerapp.db
.tables
SELECT * FROM cv_uploads;
SELECT * FROM job_applications;
.exit
```

### ChromaDB Location
`backend/chroma_db/`

### Reset Everything
```bash
rm backend/careerapp.db
rm -rf backend/chroma_db
# Restart backend → databases recreate
```

---

## 🎨 Design Tokens

```css
/* Colors */
--background: #0A0A0F
--card: #13131A
--accent: #00FFFF
--success: #00E5A0
--warning: #FFB800
--danger: #FF4D6D

/* Fonts */
font-heading: Syne (700, 800)
font-body: DM Sans (400, 500)
font-mono: JetBrains Mono (400, 700)

/* Breakpoints */
mobile: < 768px
tablet: 768px - 1024px
desktop: > 1024px
```

---

## 🧪 Quick Tests

### Test CV Upload
```bash
curl -X POST http://localhost:8000/api/cv/upload \
  -F "file=@resume.pdf"
```

### Test Chat
```bash
curl -X POST http://localhost:8000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What are my skills?"}'
```

### Test Job Search
```bash
curl -X POST http://localhost:8000/api/jobs/search \
  -H "Content-Type: application/json" \
  -d '{"query": "Find ML jobs"}'
```

### Test Health
```bash
curl http://localhost:8000/health
```

---

## 🔑 Environment Variables

### Backend (.env)
```
ANTHROPIC_API_KEY=sk-ant-...
SERPAPI_KEY=...
```

### Get API Keys
- Anthropic: https://console.anthropic.com/
- SerpAPI: https://serpapi.com/

---

## 🐛 Common Issues

### "Cannot find module 'react'"
```bash
cd frontend
npm install
```

### "No module named 'anthropic'"
```bash
cd backend
pip install -r requirements.txt
```

### "CORS error"
→ Check backend CORS allows `http://localhost:3000`

### "ChromaDB error"
→ Will auto-create on first CV upload

### TypeScript errors
→ Expected until `npm install` runs

---

## 📊 Project Structure

```
CareerPilot/
├── backend/          # Python FastAPI
│   ├── main.py      # Entry point
│   ├── routers/     # API endpoints
│   └── services/    # Business logic
├── frontend/         # Next.js 14
│   ├── app/         # Pages (App Router)
│   └── components/  # React components
└── *.md             # Documentation
```

---

## 🔄 Development Workflow

1. Make changes to code
2. Backend auto-reloads (FastAPI)
3. Frontend auto-reloads (Next.js)
4. Test in browser: http://localhost:3000
5. Check API: http://localhost:8000/docs
6. View logs in terminals

---

## 📦 Dependencies

### Backend
- fastapi
- uvicorn
- sqlalchemy
- chromadb
- anthropic
- pymupdf (fitz)
- python-dotenv

### Frontend
- next
- react
- typescript
- tailwindcss
- axios
- @dnd-kit/core

---

## 🚢 Deploy

### Quick Deploy
```bash
# Backend → Railway
railway login
railway init
railway up

# Frontend → Vercel
vercel login
vercel
```

See `DEPLOYMENT.md` for details.

---

## 📚 Documentation

- `README.md` - Project overview
- `SETUP.md` - First-time setup
- `TESTING.md` - Test checklist
- `DEPLOYMENT.md` - Deploy guide
- `PHASE_*_COMPLETE.md` - Feature docs
- `QUICKREF.md` - This file!

---

## 💡 Tips

- Always activate venv before backend work
- Use FastAPI docs for API testing: `/docs`
- Check browser console for frontend errors
- Use `git status` before committing
- Test on mobile (Chrome DevTools)
- Keep `.env` secret (never commit!)

---

## 🆘 Get Help

1. Check error message carefully
2. Look in relevant `PHASE_*_COMPLETE.md`
3. Check `TESTING.md` for test cases
4. Inspect database with sqlite3
5. Check API docs at `/docs`
6. Read logs in terminal

---

**Need more details? See README.md**

