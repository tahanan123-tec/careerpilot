from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import Optional, List
from database import get_db, CVUpload
from services.llm import LLMService
from serpapi import GoogleSearch
import os
import json

router = APIRouter()

class JobSearchRequest(BaseModel):
    query: str
    location: Optional[str] = "remote"
    num_results: int = 20

def parse_natural_language_query(query: str) -> dict:
    """Parse natural language job query into structured params"""
    query_lower = query.lower()
    
    # Extract location
    location = "remote"
    if " in " in query_lower:
        parts = query_lower.split(" in ")
        if len(parts) > 1:
            location = parts[-1].strip()
            query = parts[0].strip()
    
    # Extract job type
    job_type = None
    if "remote" in query_lower:
        location = "remote"
        job_type = "remote"
    elif "onsite" in query_lower or "on-site" in query_lower:
        job_type = "onsite"
    elif "hybrid" in query_lower:
        job_type = "hybrid"
    
    return {
        "job_title": query.strip(),
        "location": location,
        "job_type": job_type
    }

@router.post("/search")
async def search_jobs(request: JobSearchRequest, db: Session = Depends(get_db)):
    """Search jobs with SerpAPI and score against CV using Claude"""
    try:
        # CRITICAL: Check if CV is uploaded
        cv = db.query(CVUpload).filter(CVUpload.user_id == 1).first()
        if not cv:
            return {
                "success": False,
                "data": None,
                "error": "Please upload your CV first to use Job Hunter"
            }
        
        # Parse natural language query
        parsed = parse_natural_language_query(request.query)
        job_title = parsed["job_title"]
        location = parsed["location"] or request.location
        
        # Search jobs with SerpAPI
        serpapi_key = os.getenv("SERPAPI_KEY")
        if not serpapi_key:
            return {
                "success": False,
                "data": None,
                "error": "SERPAPI_KEY not configured"
            }
        
        search_params = {
            "engine": "google_jobs",
            "q": f"{job_title} {location}",
            "api_key": serpapi_key,
            "num": min(request.num_results, 20)
        }
        
        search = GoogleSearch(search_params)
        results = search.get_dict()
        
        jobs_results = results.get("jobs_results", [])
        
        if len(jobs_results) < 3:
            return {
                "success": False,
                "data": None,
                "error": f"Only found {len(jobs_results)} jobs. Try a different search query."
            }
        
        # Score each job against CV using Claude with RAG
        llm_service = LLMService()
        scored_jobs = []
        
        for job in jobs_results[:request.num_results]:
            try:
                # Prepare job data
                job_data = {
                    "title": job.get("title", ""),
                    "company": job.get("company_name", ""),
                    "location": job.get("location", ""),
                    "description": job.get("description", ""),
                }
                
                # Score job with Claude + RAG
                score_result = await llm_service.score_job(job_data, user_id=1)
                
                scored_jobs.append({
                    "title": job.get("title", ""),
                    "company": job.get("company_name", ""),
                    "location": job.get("location", ""),
                    "description": job.get("description", "")[:500] + "..." if len(job.get("description", "")) > 500 else job.get("description", ""),
                    "url": job.get("share_link") or job.get("apply_link", "#"),
                    "salary": job.get("detected_extensions", {}).get("salary"),
                    "posted_at": job.get("detected_extensions", {}).get("posted_at"),
                    "match_score": score_result.get("score", 50),
                    "reasoning": score_result.get("reasoning", "Unable to generate match reasoning."),
                    "matched_skills": score_result.get("matched_skills", []),
                    "missing_skills": score_result.get("missing_skills", [])
                })
            except Exception as e:
                print(f"Error scoring job: {e}")
                # Add job with default score if scoring fails
                scored_jobs.append({
                    "title": job.get("title", ""),
                    "company": job.get("company_name", ""),
                    "location": job.get("location", ""),
                    "description": job.get("description", "")[:500] + "..." if len(job.get("description", "")) > 500 else job.get("description", ""),
                    "url": job.get("share_link") or job.get("apply_link", "#"),
                    "salary": job.get("detected_extensions", {}).get("salary"),
                    "posted_at": job.get("detected_extensions", {}).get("posted_at"),
                    "match_score": 50,
                    "reasoning": "Unable to score this job. Please try again.",
                    "matched_skills": [],
                    "missing_skills": []
                })
        
        # Sort by match score (highest first)
        scored_jobs.sort(key=lambda x: x["match_score"], reverse=True)
        
        return {
            "success": True,
            "data": {
                "query": request.query,
                "parsed_query": parsed,
                "jobs": scored_jobs,
                "total": len(scored_jobs)
            },
            "error": None
        }
    except Exception as e:
        return {
            "success": False,
            "data": None,
            "error": str(e)
        }
