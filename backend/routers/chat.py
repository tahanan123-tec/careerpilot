from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
from database import get_db, Conversation, Message, CVUpload
from services.llm import LLMService

router = APIRouter()

class ChatRequest(BaseModel):
    message: str
    conversation_id: Optional[int] = None
    history: Optional[List[dict]] = []

@router.post("/")
async def send_message(request: ChatRequest, db: Session = Depends(get_db)):
    """Send chat message with RAG - ENFORCES CV UPLOAD"""
    try:
        # CRITICAL: Check if CV is uploaded
        cv = db.query(CVUpload).filter(CVUpload.user_id == 1).first()
        if not cv:
            return {
                "success": False,
                "data": None,
                "error": "Please upload your CV first to use the AI assistant"
            }
        
        # Get or create conversation
        conversation_id = request.conversation_id
        if not conversation_id:
            conversation = Conversation(user_id=1)
            db.add(conversation)
            db.commit()
            db.refresh(conversation)
            conversation_id = conversation.id
        
        # Save user message
        user_message = Message(
            conversation_id=conversation_id,
            role="user",
            content=request.message,
            timestamp=datetime.utcnow()
        )
        db.add(user_message)
        db.commit()
        
        # Call LLM with RAG
        llm_service = LLMService()
        
        # Build conversation history for Claude
        claude_history = []
        for msg in request.history[-6:]:  # Last 3 exchanges (6 messages)
            claude_history.append({
                "role": msg["role"],
                "content": msg["content"]
            })
        
        # Get AI response with RAG
        response = await llm_service.chat(
            user_message=request.message,
            conversation_history=claude_history,
            user_id=1
        )
        
        # Save assistant message with CV context
        assistant_message = Message(
            conversation_id=conversation_id,
            role="assistant",
            content=response["message"],
            cv_context={"sources": response["sources"]},
            timestamp=datetime.utcnow()
        )
        db.add(assistant_message)
        db.commit()
        
        return {
            "success": True,
            "data": {
                "message": response["message"],
                "sources": response["sources"],
                "conversation_id": conversation_id,
                "timestamp": assistant_message.timestamp.isoformat()
            },
            "error": None
        }
    except Exception as e:
        return {
            "success": False,
            "data": None,
            "error": str(e)
        }

@router.get("/history/{conversation_id}")
async def get_history(conversation_id: int, db: Session = Depends(get_db)):
    """Get conversation history"""
    try:
        messages = db.query(Message).filter(
            Message.conversation_id == conversation_id
        ).order_by(Message.timestamp).all()
        
        return {
            "success": True,
            "data": {
                "messages": [
                    {
                        "id": msg.id,
                        "role": msg.role,
                        "content": msg.content,
                        "sources": msg.cv_context.get("sources", []) if msg.cv_context else [],
                        "timestamp": msg.timestamp.isoformat()
                    }
                    for msg in messages
                ]
            },
            "error": None
        }
    except Exception as e:
        return {
            "success": False,
            "data": None,
            "error": str(e)
        }

@router.post("/new")
async def new_conversation(db: Session = Depends(get_db)):
    """Start a new conversation"""
    try:
        conversation = Conversation(user_id=1)
        db.add(conversation)
        db.commit()
        db.refresh(conversation)
        
        return {
            "success": True,
            "data": {"conversation_id": conversation.id},
            "error": None
        }
    except Exception as e:
        return {
            "success": False,
            "data": None,
            "error": str(e)
        }
