from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db, Notification
from datetime import datetime

router = APIRouter()

@router.get("/")
async def get_notifications(user_id: int = 1, db: Session = Depends(get_db)):
    """Get all notifications for user"""
    try:
        notifications = db.query(Notification).filter(
            Notification.user_id == user_id
        ).order_by(Notification.created_at.desc()).limit(50).all()
        
        return {
            "success": True,
            "data": [
                {
                    "id": n.id,
                    "type": n.type,
                    "title": n.title,
                    "message": n.message,
                    "read": bool(n.read),
                    "created_at": n.created_at.isoformat()
                }
                for n in notifications
            ],
            "error": None
        }
    except Exception as e:
        return {
            "success": False,
            "data": None,
            "error": str(e)
        }

@router.get("/unread-count")
async def get_unread_count(user_id: int = 1, db: Session = Depends(get_db)):
    """Get count of unread notifications"""
    try:
        count = db.query(Notification).filter(
            Notification.user_id == user_id,
            Notification.read == 0
        ).count()
        
        return {
            "success": True,
            "data": {"count": count},
            "error": None
        }
    except Exception as e:
        return {
            "success": False,
            "data": None,
            "error": str(e)
        }

@router.post("/{notification_id}/read")
async def mark_as_read(notification_id: int, db: Session = Depends(get_db)):
    """Mark notification as read"""
    try:
        notification = db.query(Notification).filter(Notification.id == notification_id).first()
        if notification:
            notification.read = 1
            db.commit()
        
        return {
            "success": True,
            "data": {"message": "Marked as read"},
            "error": None
        }
    except Exception as e:
        return {
            "success": False,
            "data": None,
            "error": str(e)
        }

@router.post("/mark-all-read")
async def mark_all_read(user_id: int = 1, db: Session = Depends(get_db)):
    """Mark all notifications as read"""
    try:
        db.query(Notification).filter(
            Notification.user_id == user_id,
            Notification.read == 0
        ).update({"read": 1})
        db.commit()
        
        return {
            "success": True,
            "data": {"message": "All notifications marked as read"},
            "error": None
        }
    except Exception as e:
        return {
            "success": False,
            "data": None,
            "error": str(e)
        }

@router.post("/create")
async def create_notification(
    type: str,
    title: str,
    message: str,
    user_id: int = 1,
    db: Session = Depends(get_db)
):
    """Create a new notification"""
    try:
        notification = Notification(
            user_id=user_id,
            type=type,
            title=title,
            message=message,
            read=0,
            created_at=datetime.utcnow()
        )
        db.add(notification)
        db.commit()
        db.refresh(notification)
        
        return {
            "success": True,
            "data": {
                "id": notification.id,
                "message": "Notification created"
            },
            "error": None
        }
    except Exception as e:
        return {
            "success": False,
            "data": None,
            "error": str(e)
        }
