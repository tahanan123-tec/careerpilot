# CareerPilot - Docker Quick Start

## Prerequisites

- Docker Desktop installed (Windows/Mac/Linux)
- Docker Compose installed (usually included with Docker Desktop)

Check installation:
```bash
docker --version
docker-compose --version
```

---

## 🚀 Launch with Docker (3 Steps)

### Step 1: Set Environment Variables

Create a `.env` file in the project root:

```bash
# Windows (PowerShell)
copy backend\.env.example .env

# Mac/Linux
cp backend/.env.example .env
```

Then edit `.env` and add your API keys:
```
ANTHROPIC_API_KEY=sk-ant-your-key-here
SERPAPI_KEY=your-serpapi-key-here
```

### Step 2: Build and Start

```bash
docker-compose up --build
```

This will:
- Build backend Docker image (Python 3.11 + FastAPI)
- Build frontend Docker image (Node 18 + Next.js)
- Start both containers
- Set up networking between them
- Mount volumes for data persistence

**First build takes 3-5 minutes** (downloads dependencies)

### Step 3: Open Browser

Once you see:
```
careerpilot-backend  | INFO:     Application startup complete.
careerpilot-frontend | ready - started server on 0.0.0.0:3000
```

Open: **http://localhost:3000**

---

## 📊 Check Status

### View Logs
```bash
# All services
docker-compose logs -f

# Backend only
docker-compose logs -f backend

# Frontend only
docker-compose logs -f frontend
```

### Check Running Containers
```bash
docker-compose ps
```

Should show:
```
NAME                    STATUS    PORTS
careerpilot-backend     Up        0.0.0.0:8000->8000/tcp
careerpilot-frontend    Up        0.0.0.0:3000->3000/tcp
```

---

## 🛑 Stop the App

### Stop containers (keeps data)
```bash
docker-compose stop
```

### Stop and remove containers
```bash
docker-compose down
```

### Remove everything including volumes (⚠️ deletes data)
```bash
docker-compose down -v
```

---

## 🔄 Restart

### Quick restart (no rebuild)
```bash
docker-compose restart
```

### Restart with rebuild
```bash
docker-compose up --build
```

### Restart single service
```bash
docker-compose restart backend
# or
docker-compose restart frontend
```

---

## 🗄️ Data Persistence

Docker volumes are mounted for:
- `backend/chroma_db/` - Vector database
- `backend/careerapp.db` - SQLite database  
- `backend/uploads/` - CV files

These persist even after `docker-compose down`.

To reset data:
```bash
# Stop containers
docker-compose down

# Delete data
rm -rf backend/chroma_db
rm backend/careerapp.db
rm -rf backend/uploads

# Restart (fresh state)
docker-compose up
```

---

## 🔧 Development Mode

For development with hot reload:

### Backend (Python)
```bash
# Edit docker-compose.yml backend service, add:
volumes:
  - ./backend:/app
command: uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

### Frontend (Next.js)
```bash
# Edit docker-compose.yml frontend service, change:
command: npm run dev

# Add volume:
volumes:
  - ./frontend:/app
  - /app/node_modules
```

Then restart:
```bash
docker-compose up
```

---

## 🐛 Troubleshooting

### Port already in use
```bash
# Find what's using the port
# Windows
netstat -ano | findstr :8000
netstat -ano | findstr :3000

# Mac/Linux
lsof -i :8000
lsof -i :3000

# Stop other services or change ports in docker-compose.yml
```

### Backend won't start
```bash
# Check logs
docker-compose logs backend

# Common issues:
# - Missing .env file
# - Invalid API keys
# - Port conflict

# Fix and restart
docker-compose restart backend
```

### Frontend can't connect to backend
```bash
# Check backend is running
curl http://localhost:8000/health

# Should return: {"success": true, "data": {"status": "healthy"}, "error": null}

# If not, check backend logs
docker-compose logs backend
```

### npm install fails during build
```bash
# Error: "npm install" did not complete successfully: exit code: 1

# Solution 1: Use full Node image instead of Alpine
# Edit docker-compose.yml, change frontend build section to:
frontend:
  build:
    context: ./frontend
    dockerfile: Dockerfile.full

# Then rebuild
docker-compose build --no-cache frontend
docker-compose up

# Solution 2: Clear npm cache and retry
docker-compose build --no-cache
docker-compose up --build

# Solution 3: Check if package-lock.json is corrupted
cd frontend
rm package-lock.json
npm install
# Then rebuild with Docker
cd ..
docker-compose up --build
```

### Out of disk space
```bash
# Clean up Docker
docker system prune -a

# Remove unused images
docker image prune -a

# Remove unused volumes
docker volume prune
```

### Rebuild from scratch
```bash
# Stop everything
docker-compose down

# Remove images
docker-compose rm -f
docker rmi careerpilot-backend careerpilot-frontend

# Rebuild
docker-compose build --no-cache
docker-compose up
```

---

## 🧪 Testing

### Test Backend API
```bash
# Health check
curl http://localhost:8000/health

# API docs
open http://localhost:8000/docs  # Mac
start http://localhost:8000/docs  # Windows
```

### Test Frontend
```bash
open http://localhost:3000  # Mac
start http://localhost:3000  # Windows
```

### Run commands inside containers
```bash
# Backend shell
docker-compose exec backend bash

# Check Python packages
docker-compose exec backend pip list

# Frontend shell
docker-compose exec frontend sh

# Check Node packages
docker-compose exec frontend npm list
```

---

## 📦 Production Deployment

For production, use separate docker-compose files:

### docker-compose.prod.yml
```yaml
version: '3.8'

services:
  backend:
    build: ./backend
    environment:
      - ANTHROPIC_API_KEY=${ANTHROPIC_API_KEY}
      - SERPAPI_KEY=${SERPAPI_KEY}
    restart: always

  frontend:
    build: ./frontend
    environment:
      - NEXT_PUBLIC_API_URL=https://your-api-domain.com
    restart: always

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - backend
      - frontend
```

Deploy:
```bash
docker-compose -f docker-compose.prod.yml up -d
```

---

## 🎯 Quick Commands Reference

```bash
# Start
docker-compose up -d                 # Detached mode (background)

# Stop
docker-compose stop                   # Stop containers
docker-compose down                   # Stop and remove

# Logs
docker-compose logs -f               # Follow all logs
docker-compose logs -f backend       # Follow backend logs

# Restart
docker-compose restart               # Restart all
docker-compose restart backend       # Restart backend only

# Rebuild
docker-compose up --build            # Build and start

# Status
docker-compose ps                    # Show running containers

# Clean
docker-compose down -v               # Remove everything
```

---

## ✅ Success Checklist

- [ ] Docker Desktop running
- [ ] `.env` file created with API keys
- [ ] `docker-compose up --build` completed
- [ ] Backend logs show "Application startup complete"
- [ ] Frontend logs show "ready - started server"
- [ ] http://localhost:8000/health returns success
- [ ] http://localhost:3000 loads dashboard
- [ ] Can upload CV
- [ ] Can search jobs
- [ ] Can chat with AI
- [ ] Data persists after restart

---

## 🆘 Get Help

1. Check logs: `docker-compose logs -f`
2. Verify .env file has valid API keys
3. Test backend: `curl http://localhost:8000/health`
4. Restart: `docker-compose restart`
5. Rebuild: `docker-compose up --build`
6. See DEPLOYMENT.md for more details

---

**Docker setup complete! Run `docker-compose up --build` to start.**

