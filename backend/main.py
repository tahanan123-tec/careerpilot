from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os

from database import init_db
from routers import cv, chat, jobs, tracker, interview, notifications

# Load environment variables
load_dotenv()

app = FastAPI(title="CareerPilot API")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize database
@app.on_event("startup")
async def startup_event():
    init_db()
    # Create necessary directories
    os.makedirs("uploads", exist_ok=True)
    os.makedirs("chroma_db", exist_ok=True)

# Include routers
app.include_router(cv.router, prefix="/api/cv", tags=["cv"])
app.include_router(chat.router, prefix="/api/chat", tags=["chat"])
app.include_router(jobs.router, prefix="/api/jobs", tags=["jobs"])
app.include_router(tracker.router, prefix="/api/tracker", tags=["tracker"])
app.include_router(interview.router, prefix="/api/interview", tags=["interview"])
app.include_router(notifications.router, prefix="/api/notifications", tags=["notifications"])

@app.get("/")
async def root():
    return {"success": True, "data": {"message": "CareerPilot API"}, "error": None}

@app.get("/health")
async def health():
    return {"success": True, "data": {"status": "healthy"}, "error": None}
