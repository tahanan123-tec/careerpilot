from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional, List
from datetime import date, datetime
from database import get_db, JobApplication, Goal

router = APIRouter()

class ApplicationCreate(BaseModel):
    company: str
    role: str
    status: str
    applied_date: Optional[date] = None
    notes: Optional[str] = None
    match_score: Optional[int] = None
    matched_skills: Optional[List[str]] = None
    missing_skills: Optional[List[str]] = None
    job_url: Optional[str] = None
    location: Optional[str] = None
    salary: Optional[str] = None

class ApplicationUpdate(BaseModel):
    status: Optional[str] = None
    notes: Optional[str] = None
    interview_date: Optional[datetime] = None

class GoalCreate(BaseModel):
    goal_type: str
    target_value: int

@router.get("/applications")
async def get_applications(db: Session = Depends(get_db)):
    """Get all job applications"""
    try:
        apps = db.query(JobApplication).filter(JobApplication.user_id == 1).all()
        return {
            "success": True,
            "data": {"applications": [
                {
                    "id": app.id,
                    "company": app.company,
                    "role": app.role,
                    "status": app.status,
                    "applied_date": app.applied_date.isoformat() if app.applied_date else None,
                    "notes": app.notes,
                    "match_score": app.match_score,
                    "matched_skills": app.matched_skills,
                    "missing_skills": app.missing_skills,
                    "job_url": app.job_url,
                    "location": app.location,
                    "salary": app.salary,
                    "interview_date": app.interview_date.isoformat() if app.interview_date else None,
                }
                for app in apps
            ]},
            "error": None
        }
    except Exception as e:
        return {
            "success": False,
            "data": None,
            "error": str(e)
        }

@router.post("/applications")
async def create_application(app_data: ApplicationCreate, db: Session = Depends(get_db)):
    """Create new job application"""
    try:
        app = JobApplication(
            user_id=1,
            company=app_data.company,
            role=app_data.role,
            status=app_data.status,
            applied_date=app_data.applied_date or date.today(),
            notes=app_data.notes,
            match_score=app_data.match_score,
            matched_skills=app_data.matched_skills,
            missing_skills=app_data.missing_skills,
            job_url=app_data.job_url,
            location=app_data.location,
            salary=app_data.salary
        )
        db.add(app)
        db.commit()
        db.refresh(app)
        return {
            "success": True,
            "data": {"id": app.id},
            "error": None
        }
    except Exception as e:
        return {
            "success": False,
            "data": None,
            "error": str(e)
        }

@router.put("/applications/{app_id}")
async def update_application(app_id: int, app_data: ApplicationUpdate, db: Session = Depends(get_db)):
    """Update job application"""
    try:
        app = db.query(JobApplication).filter(JobApplication.id == app_id).first()
        if not app:
            return {
                "success": False,
                "data": None,
                "error": "Application not found"
            }
        
        if app_data.status is not None:
            app.status = app_data.status
        if app_data.notes is not None:
            app.notes = app_data.notes
        if app_data.interview_date is not None:
            app.interview_date = app_data.interview_date
        
        app.updated_at = datetime.utcnow()
        db.commit()
        
        return {
            "success": True,
            "data": {"id": app.id},
            "error": None
        }
    except Exception as e:
        return {
            "success": False,
            "data": None,
            "error": str(e)
        }

@router.delete("/applications/{app_id}")
async def delete_application(app_id: int, db: Session = Depends(get_db)):
    """Delete job application"""
    try:
        app = db.query(JobApplication).filter(JobApplication.id == app_id).first()
        if app:
            db.delete(app)
            db.commit()
        return {
            "success": True,
            "data": {"message": "Application deleted"},
            "error": None
        }
    except Exception as e:
        return {
            "success": False,
            "data": None,
            "error": str(e)
        }

@router.get("/applications/stats")
async def get_stats(db: Session = Depends(get_db)):
    """Get dashboard statistics"""
    try:
        apps = db.query(JobApplication).filter(JobApplication.user_id == 1).all()
        
        if not apps:
            return {
                "success": True,
                "data": {
                    "total": 0,
                    "by_status": {},
                    "avg_score": None,
                    "response_rate": None
                },
                "error": None
            }
        
        # Count by status
        by_status = {}
        for app in apps:
            status = app.status
            by_status[status] = by_status.get(status, 0) + 1
        
        # Calculate average match score
        scores = [app.match_score for app in apps if app.match_score is not None]
        avg_score = sum(scores) / len(scores) if scores else None
        
        # Calculate response rate (interviewing + offer / total)
        responded = by_status.get("interviewing", 0) + by_status.get("offer", 0)
        response_rate = (responded / len(apps) * 100) if len(apps) > 0 else 0
        
        return {
            "success": True,
            "data": {
                "total": len(apps),
                "by_status": by_status,
                "avg_score": avg_score,
                "response_rate": response_rate
            },
            "error": None
        }
    except Exception as e:
        return {
            "success": False,
            "data": None,
            "error": str(e)
        }

@router.post("/goals")
async def create_goal(goal_data: GoalCreate, db: Session = Depends(get_db)):
    """Create weekly goal - will be implemented in Phase 5"""
    try:
        return {
            "success": True,
            "data": {"message": "Goal creation endpoint ready"},
            "error": None
        }
    except Exception as e:
        return {
            "success": False,
            "data": None,
            "error": str(e)
        }

@router.get("/goals/current")
async def get_current_goal(db: Session = Depends(get_db)):
    """Get current week's goal - will be implemented in Phase 5"""
    try:
        return {
            "success": True,
            "data": {"goal": None},
            "error": None
        }
    except Exception as e:
        return {
            "success": False,
            "data": None,
            "error": str(e)
        }

@router.get("/nudges")
async def get_nudges(db: Session = Depends(get_db)):
    """Get AI nudges - will be implemented in Phase 5"""
    try:
        return {
            "success": True,
            "data": {"nudge": None},
            "error": None
        }
    except Exception as e:
        return {
            "success": False,
            "data": None,
            "error": str(e)
        }
