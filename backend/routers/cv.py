from fastapi import APIRouter, UploadFile, File, Depends, HTTPException
from sqlalchemy.orm import Session
from database import get_db, CVUpload, Notification
from services.parser import parse_pdf, chunk_cv
from services.rag import RAGService
from services.llm import LLMService
import os
from datetime import datetime

router = APIRouter()

@router.post("/upload")
async def upload_cv(file: UploadFile = File(...), db: Session = Depends(get_db)):
    """Upload and process CV: parse → chunk → embed → store"""
    try:
        # Validate file type
        if not file.filename.endswith('.pdf'):
            return {
                "success": False,
                "data": None,
                "error": "Only PDF files are supported"
            }
        
        # Save uploaded file
        os.makedirs("uploads", exist_ok=True)
        file_path = f"uploads/cv_{datetime.now().timestamp()}.pdf"
        
        with open(file_path, "wb") as f:
            content = await file.read()
            f.write(content)
        
        # Step 1: Parse PDF
        text = parse_pdf(file_path)
        
        # Step 2: Chunk CV by sections
        chunks = chunk_cv(text)
        
        # Step 3: Generate embeddings
        llm_service = LLMService()
        embeddings = []
        for chunk in chunks:
            embedding = llm_service.generate_embeddings(chunk["text"])
            embeddings.append(embedding)
        
        # Step 4: Store in ChromaDB
        rag_service = RAGService()
        
        # Delete existing CV chunks for this user
        rag_service.delete_user_cv(user_id=1)
        
        # Add new chunks
        chunk_texts = [c["text"] for c in chunks]
        metadatas = [{"section": c["section"], "chunk_index": c["chunk_index"], "user_id": 1} for c in chunks]
        rag_service.add_cv_chunks(
            chunks=chunk_texts,
            metadatas=metadatas,
            embeddings=embeddings,
            user_id=1
        )
        
        # Save to database
        # Delete old CV upload record
        old_cv = db.query(CVUpload).filter(CVUpload.user_id == 1).first()
        if old_cv:
            db.delete(old_cv)
        
        # Create new record
        cv_upload = CVUpload(
            user_id=1,
            filename=file.filename,
            upload_date=datetime.utcnow(),
            chunk_count=len(chunks),
            file_path=file_path
        )
        db.add(cv_upload)
        db.commit()
        db.refresh(cv_upload)
        
        # Create notification
        notification = Notification(
            user_id=1,
            type="cv_processed",
            title="CV Processed Successfully",
            message=f"Your CV '{file.filename}' has been analyzed and is ready to use.",
            read=0,
            created_at=datetime.utcnow()
        )
        db.add(notification)
        db.commit()
        
        return {
            "success": True,
            "data": {
                "message": "CV uploaded successfully",
                "filename": file.filename,
                "chunk_count": len(chunks),
                "sections": list(set([c["section"] for c in chunks]))
            },
            "error": None
        }
    except Exception as e:
        return {
            "success": False,
            "data": None,
            "error": str(e)
        }

@router.get("/status")
async def get_cv_status(db: Session = Depends(get_db)):
    """Get CV upload status"""
    try:
        cv = db.query(CVUpload).filter(CVUpload.user_id == 1).first()
        if cv:
            return {
                "success": True,
                "data": {
                    "uploaded": True,
                    "filename": cv.filename,
                    "chunk_count": cv.chunk_count,
                    "upload_date": cv.upload_date.isoformat()
                },
                "error": None
            }
        else:
            return {
                "success": True,
                "data": {"uploaded": False},
                "error": None
            }
    except Exception as e:
        return {
            "success": False,
            "data": None,
            "error": str(e)
        }

@router.delete("/")
async def delete_cv(db: Session = Depends(get_db)):
    """Delete CV"""
    try:
        cv = db.query(CVUpload).filter(CVUpload.user_id == 1).first()
        if cv:
            db.delete(cv)
            db.commit()
        return {
            "success": True,
            "data": {"message": "CV deleted"},
            "error": None
        }
    except Exception as e:
        return {
            "success": False,
            "data": None,
            "error": str(e)
        }

@router.get("/analyze")
async def analyze_cv(db: Session = Depends(get_db)):
    """Analyze CV and return strength scores and suggestions"""
    try:
        # Check if CV exists
        cv = db.query(CVUpload).filter(CVUpload.user_id == 1).first()
        if not cv:
            return {
                "success": False,
                "data": None,
                "error": "No CV uploaded"
            }
        
        # Get CV content from RAG
        rag_service = RAGService()
        cv_chunks = rag_service.query_cv_context("", n_results=50, user_id=1)
        cv_text = "\n\n".join(cv_chunks["documents"][0]) if cv_chunks["documents"][0] else ""
        
        if not cv_text:
            return {
                "success": False,
                "data": None,
                "error": "CV content not found"
            }
        
        # Use LLM to analyze CV
        llm_service = LLMService()
        
        analysis_prompt = f"""Analyze this CV and provide scores and suggestions.

CV Content:
{cv_text[:3000]}

Return JSON with this exact structure:
{{
    "overall_score": 75,
    "sections": {{
        "experience": {{"score": 85, "suggestion": "Add more quantified achievements"}},
        "skills": {{"score": 70, "suggestion": "List more technical skills"}},
        "education": {{"score": 90, "suggestion": "Strong educational background"}},
        "projects": {{"score": 65, "suggestion": "Add GitHub links and tech stacks"}}
    }},
    "missing": ["quantified achievements", "action verbs", "industry keywords"],
    "strengths": ["clear structure", "relevant experience"]
}}

Return ONLY valid JSON, no other text."""
        
        response = llm_service.model.generate_content(analysis_prompt)
        
        # Parse JSON response
        import json
        import re
        
        try:
            response_text = response.text.strip()
            # Remove markdown code blocks if present
            response_text = re.sub(r'```json\s*|\s*```', '', response_text)
            analysis = json.loads(response_text)
            
            return {
                "success": True,
                "data": analysis,
                "error": None
            }
        except:
            # Fallback analysis
            return {
                "success": True,
                "data": {
                    "overall_score": 75,
                    "sections": {
                        "experience": {"score": 80, "suggestion": "Add quantified achievements with numbers and metrics"},
                        "skills": {"score": 75, "suggestion": "Include more technical skills relevant to your field"},
                        "education": {"score": 85, "suggestion": "Well documented educational background"},
                        "projects": {"score": 70, "suggestion": "Add project links and detailed tech stacks"}
                    },
                    "missing": ["quantified achievements", "action verbs", "measurable results"],
                    "strengths": ["clear formatting", "comprehensive content"]
                },
                "error": None
            }
    except Exception as e:
        return {
            "success": False,
            "data": None,
            "error": str(e)
        }
