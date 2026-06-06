import google.generativeai as genai
import os
from services.rag import RAGService

class LLMService:
    def __init__(self):
        """Initialize Google Gemini client"""
        genai.configure(api_key=os.getenv("GOOGLE_API_KEY"))
        self.model = genai.GenerativeModel('gemini-pro')
        self.rag = RAGService()
    
    def generate_embeddings(self, text: str):
        """Generate embeddings for text"""
        # Using embedding model for ChromaDB
        # Gemini doesn't provide embeddings directly, so using a placeholder
        # In production, consider using Google's text-embedding-004 model
        return [0.0] * 1536
    
    async def chat(self, user_message: str, conversation_history: list, user_id: int = 1):
        """Chat with Gemini using RAG - ALWAYS queries CV context first"""
        # CRITICAL: Query ChromaDB FIRST
        rag_results = self.rag.query_cv_context(user_message, n_results=5, user_id=user_id)
        cv_context = "\n\n".join(rag_results["documents"][0]) if rag_results["documents"][0] else "No CV context available"
        
        # Build prompt with CV context
        system_prompt = f"""You are a helpful career co-pilot assistant.

CV Context (from user's CV):
{cv_context}

You help with: readiness checks, skill gap analysis, roadmap building, 
cover letter drafting, and interview preparation.

Provide helpful, personalized career advice based on the user's CV.
Be specific and reference their actual experience and skills.
Keep responses concise (2-4 sentences unless detail is needed)."""
        
        # Build conversation context for Gemini
        full_prompt = system_prompt + "\n\n"
        for msg in conversation_history:
            role = "User" if msg["role"] == "user" else "Assistant"
            full_prompt += f"{role}: {msg['content']}\n\n"
        full_prompt += f"User: {user_message}\n\nAssistant:"
        
        # Call Gemini
        response = self.model.generate_content(full_prompt)
        
        return {
            "message": response.text,
            "sources": [m.get("section", "Unknown") for m in rag_results["metadatas"][0]] if rag_results["metadatas"][0] else []
        }
    
    async def score_job(self, job: dict, user_id: int = 1):
        """Score a job against user's CV - ALWAYS queries CV context first"""
        # CRITICAL: Query ChromaDB FIRST
        query_text = f"{job.get('title', '')} {job.get('description', '')}"
        rag_results = self.rag.query_cv_context(query_text, n_results=5, user_id=user_id)
        cv_context = "\n\n".join(rag_results["documents"][0]) if rag_results["documents"][0] else "No CV context available"
        
        # Build scoring prompt with CV context
        prompt = f"""You are a career advisor analyzing job compatibility.

CV Context (from user's CV):
{cv_context}

Job Details:
Title: {job.get('title', 'N/A')}
Company: {job.get('company', 'N/A')}
Location: {job.get('location', 'N/A')}
Description: {job.get('description', 'N/A')}

Task: Score this job against the user's CV from 0-100 (integer only).
Consider: skills match, experience level, job requirements, career progression.

Return JSON with:
- score: 0-100 integer
- reasoning: EXACTLY 2 sentences explaining why it matches
- matched_skills: array of CV skills that match job requirements
- missing_skills: array of job requirements not in CV

Return ONLY valid JSON, no other text."""
        
        # Call Gemini
        response = self.model.generate_content(prompt)
        
        # Parse JSON response
        import json
        try:
            # Clean response text to extract JSON
            response_text = response.text.strip()
            # Remove markdown code blocks if present
            if response_text.startswith("```json"):
                response_text = response_text[7:]
            if response_text.startswith("```"):
                response_text = response_text[3:]
            if response_text.endswith("```"):
                response_text = response_text[:-3]
            
            result = json.loads(response_text.strip())
            return result
        except:
            # Fallback if JSON parsing fails
            return {
                "score": 50,
                "reasoning": "Unable to parse scoring response. Please try again.",
                "matched_skills": [],
                "missing_skills": []
            }
