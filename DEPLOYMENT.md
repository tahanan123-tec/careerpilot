# CareerPilot - Deployment Guide

## Production Deployment

### Backend Deployment (Railway/Render)

#### Option 1: Railway

1. **Create Railway Project**
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Initialize project
cd backend
railway init
```

2. **Configure Environment Variables**
```
ANTHROPIC_API_KEY=sk-ant-your-production-key
SERPAPI_KEY=your-production-key
```

3. **Add Persistent Volume**
- Go to Railway dashboard → your project
- Add volume for ChromaDB: `/app/chroma_db`
- Add volume for SQLite: `/app`

4. **Deploy**
```bash
railway up
```

#### Option 2: Render

1. **Create Web Service**
- Connect GitHub repo
- Select `backend` directory
- Build command: `pip install -r requirements.txt`
- Start command: `uvicorn main:app --host 0.0.0.0 --port $PORT`

2. **Add Disk for Persistence**
- Add disk: `/opt/render/project/src/chroma_db`
- Add disk: `/opt/render/project/src/careerapp.db`

3. **Environment Variables**
```
ANTHROPIC_API_KEY=sk-ant-your-production-key
SERPAPI_KEY=your-production-key
PYTHON_VERSION=3.11.0
```

### Frontend Deployment (Vercel)

1. **Deploy to Vercel**
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd frontend
vercel
```

2. **Configure Environment Variables**
```
NEXT_PUBLIC_API_URL=https://your-backend-url.com
```

3. **Update CORS in Backend**
```python
# backend/main.py
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "https://your-frontend-url.vercel.app"  # Add this
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## Docker Deployment

### Backend Dockerfile

```dockerfile
# backend/Dockerfile
FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

# Create directories
RUN mkdir -p chroma_db uploads

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

### Frontend Dockerfile

```dockerfile
# frontend/Dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

### Docker Compose

```yaml
# docker-compose.yml
version: '3.8'

services:
  backend:
    build: ./backend
    ports:
      - "8000:8000"
    environment:
      - ANTHROPIC_API_KEY=${ANTHROPIC_API_KEY}
      - SERPAPI_KEY=${SERPAPI_KEY}
    volumes:
      - ./backend/chroma_db:/app/chroma_db
      - ./backend/careerapp.db:/app/careerapp.db
      - ./backend/uploads:/app/uploads

  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    environment:
      - NEXT_PUBLIC_API_URL=http://localhost:8000
    depends_on:
      - backend
```

Run with:
```bash
docker-compose up -d
```

## Environment Variables Checklist

### Backend (.env)
```
ANTHROPIC_API_KEY=sk-ant-...
SERPAPI_KEY=...
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:8000  # or production URL
```

## Post-Deployment Checklist

### Backend
- [ ] Environment variables set
- [ ] Persistent storage configured (ChromaDB + SQLite)
- [ ] CORS allows frontend domain
- [ ] Health endpoint works: `GET /health`
- [ ] API docs accessible: `GET /docs`

### Frontend
- [ ] API URL configured correctly
- [ ] Can connect to backend
- [ ] CV upload works
- [ ] All pages load correctly

### Database
- [ ] ChromaDB directory persists
- [ ] SQLite database persists
- [ ] Uploads directory persists

## Scaling Considerations

### Multi-User Support
Current architecture is single-user. For multi-user:
1. Add authentication (JWT tokens)
2. Update all queries to filter by user_id
3. Add user registration/login endpoints
4. Separate ChromaDB collections per user

### Performance Optimization
1. **Caching**: Add Redis for job search results
2. **Queue**: Use Celery for long-running tasks (job scoring)
3. **CDN**: Serve frontend assets via CDN
4. **Database**: Migrate to PostgreSQL for better concurrency

### Monitoring
1. **Backend**: Sentry for error tracking
2. **Frontend**: Vercel Analytics
3. **Logs**: CloudWatch or Logtail
4. **Uptime**: UptimeRobot or Pingdom

## Backup Strategy

### Automated Backups
```bash
# Backup script (run daily)
#!/bin/bash
DATE=$(date +%Y%m%d)
tar -czf backup_$DATE.tar.gz chroma_db/ careerapp.db uploads/
aws s3 cp backup_$DATE.tar.gz s3://your-bucket/backups/
```

### Restore from Backup
```bash
tar -xzf backup_20240603.tar.gz
# Restart services
```

## Cost Estimation

### Development (Free Tier)
- Vercel: Free
- Railway/Render: $0-5/month
- Anthropic API: ~$10/month (moderate usage)
- SerpAPI: Free tier (100 searches/month)

### Production
- Vercel Pro: $20/month
- Railway/Render: $10-20/month
- Anthropic API: $50-100/month
- SerpAPI: $50/month (5000 searches)

**Total: ~$130-190/month** for production

## Security Best Practices

1. **API Keys**: Never commit to git
2. **HTTPS**: Always use SSL in production
3. **Rate Limiting**: Add to prevent abuse
4. **Input Validation**: Sanitize all user inputs
5. **File Upload**: Validate PDF files, limit size
6. **Database**: Regular backups
7. **Logs**: Don't log sensitive data

## Troubleshooting

### Backend won't start
- Check Python version (3.11+)
- Verify all dependencies installed
- Check environment variables set
- Look at logs: `railway logs` or `render logs`

### Frontend can't connect
- Verify API URL is correct
- Check CORS settings in backend
- Test API directly: `curl https://api-url/health`

### ChromaDB errors
- Ensure persistent volume mounted
- Check write permissions
- Verify ChromaDB directory exists

### Jobs not loading
- Verify SerpAPI key is valid
- Check API quota not exceeded
- Test SerpAPI directly

## Next Steps

1. Add authentication
2. Multi-user support
3. Email notifications
4. Analytics dashboard
5. Mobile app (React Native)

---

Need help? Check logs first, then GitHub issues!
