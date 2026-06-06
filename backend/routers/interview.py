from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from database import get_db
from services.llm import LLMService
from services.rag import RAGService
from pydantic import BaseModel

router = APIRouter()

class GenerateQuestionsRequest(BaseModel):
    job_description: str

class AnswerFeedbackRequest(BaseModel):
    question: str
    answer: str
    job_description: str

@router.post("/generate-questions")
async def generate_interview_questions(request: GenerateQuestionsRequest, db: Session = Depends(get_db)):
    """Generate interview questions based on CV and job description"""
    try:
        # Get user's CV from RAG
        rag_service = RAGService()
        cv_chunks = rag_service.query_cv_context("", n_results=50, user_id=1)
        cv_text = "\n\n".join(cv_chunks["documents"][0]) if cv_chunks["documents"][0] else ""
        
        if not cv_text:
            return {
                "success": False,
                "data": None,
                "error": "Please upload your CV first"
            }
        
        # Use LLM to generate questions
        llm_service = LLMService()
        
        prompt = f"""You are an expert interview coach. Generate 10 likely interview questions based on the candidate's CV and the job description.

Candidate's CV:
{cv_text[:2000]}

Job Description:
{request.job_description[:1500]}

Generate exactly 10 questions categorized as:
- Technical (3-4 questions about technical skills)
- Behavioral (3-4 questions about past experiences)
- Role-specific (2-3 questions specific to this role)

Return JSON with this exact structure:
{{
    "questions": [
        {{
            "id": 1,
            "category": "Technical",
            "question": "Explain your experience with React and how you've used it in production",
            "difficulty": "Medium"
        }},
        ...
    ]
}}

Return ONLY valid JSON, no other text."""
        
        response = llm_service.model.generate_content(prompt)
        
        # Parse JSON response
        import json
        import re
        
        try:
            response_text = response.text.strip()
            # Remove markdown code blocks
            response_text = re.sub(r'```json\s*|\s*```', '', response_text)
            questions_data = json.loads(response_text)
            
            return {
                "success": True,
                "data": questions_data,
                "error": None
            }
        except:
            # Fallback questions
            return {
                "success": True,
                "data": {
                    "questions": [
                        {"id": 1, "category": "Technical", "question": "Walk me through your experience with the main technologies listed in your CV.", "difficulty": "Medium"},
                        {"id": 2, "category": "Technical", "question": "Describe a challenging technical problem you solved and your approach.", "difficulty": "Hard"},
                        {"id": 3, "category": "Technical", "question": "How do you stay updated with new technologies and best practices?", "difficulty": "Easy"},
                        {"id": 4, "category": "Behavioral", "question": "Tell me about a time you had to work with a difficult team member.", "difficulty": "Medium"},
                        {"id": 5, "category": "Behavioral", "question": "Describe a project where you had to meet a tight deadline.", "difficulty": "Medium"},
                        {"id": 6, "category": "Behavioral", "question": "Give an example of when you had to learn something new quickly.", "difficulty": "Medium"},
                        {"id": 7, "category": "Role-specific", "question": "Why are you interested in this specific role?", "difficulty": "Easy"},
                        {"id": 8, "category": "Role-specific", "question": "How would you approach the responsibilities mentioned in the job description?", "difficulty": "Medium"},
                        {"id": 9, "category": "Behavioral", "question": "Describe a situation where you had to handle conflicting priorities.", "difficulty": "Hard"},
                        {"id": 10, "category": "Technical", "question": "What's your approach to code review and quality assurance?", "difficulty": "Medium"}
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

@router.post("/evaluate-answer")
async def evaluate_answer(request: AnswerFeedbackRequest, db: Session = Depends(get_db)):
    """Evaluate user's answer and provide feedback"""
    try:
        # Get user's CV for context
        rag_service = RAGService()
        cv_chunks = rag_service.query_cv_context(request.question, n_results=5, user_id=1)
        cv_context = "\n".join(cv_chunks["documents"][0]) if cv_chunks["documents"][0] else ""
        
        # Use LLM to evaluate answer
        llm_service = LLMService()
        
        prompt = f"""You are an expert interview coach. Evaluate this candidate's answer.

Question: {request.question}

Candidate's Answer:
{request.answer}

Relevant CV Context:
{cv_context[:500]}

Job Description Context:
{request.job_description[:500]}

Evaluate the answer and provide:
1. Score (0-100)
2. Specific feedback on what was good
3. Areas for improvement
4. A better example answer

Return JSON with this exact structure:
{{
    "score": 75,
    "feedback": "Good structure and relevant experience mentioned",
    "strengths": ["Clear communication", "Specific example"],
    "improvements": ["Add more quantifiable results", "Connect better to job requirements"],
    "sample_answer": "A better way to answer: [provide improved answer]"
}}

Return ONLY valid JSON, no other text."""
        
        response = llm_service.model.generate_content(prompt)
        
        # Parse JSON response
        import json
        import re
        
        try:
            response_text = response.text.strip()
            # Remove markdown code blocks
            response_text = re.sub(r'```json\s*|\s*```', '', response_text)
            feedback_data = json.loads(response_text)
            
            return {
                "success": True,
                "data": feedback_data,
                "error": None
            }
        except:
            # Fallback feedback
            return {
                "success": True,
                "data": {
                    "score": 70,
                    "feedback": "Your answer provides relevant information but could be more detailed.",
                    "strengths": ["Clear structure", "Addresses the question"],
                    "improvements": ["Add specific examples with metrics", "Connect your experience to the role requirements"],
                    "sample_answer": "Consider using the STAR method (Situation, Task, Action, Result) to structure your response and include quantifiable achievements."
                },
                "error": None
            }
    except Exception as e:
        return {
            "success": False,
            "data": None,
            "error": str(e)
        }
