import fitz  # PyMuPDF
import re

def parse_pdf(file_path: str) -> str:
    """Extract text from PDF using PyMuPDF"""
    try:
        doc = fitz.open(file_path)
        text = ""
        for page in doc:
            text += page.get_text()
        doc.close()
        return text
    except Exception as e:
        raise Exception(f"PDF parsing error: {str(e)}")

def chunk_cv(text: str) -> list:
    """
    Chunk CV by section headings
    Returns list of dicts: [{"text": "...", "section": "experience", "chunk_index": 0}, ...]
    """
    chunks = []
    
    # Common section headers
    section_patterns = {
        "summary": r"(?i)(summary|profile|about|objective)",
        "experience": r"(?i)(experience|work history|employment)",
        "education": r"(?i)(education|academic|qualifications)",
        "skills": r"(?i)(skills|competencies|technologies)",
        "projects": r"(?i)(projects|portfolio)"
    }
    
    # Split by newlines and look for section headers
    lines = text.split("\n")
    current_section = "summary"
    current_chunk = []
    chunk_index = 0
    
    for line in lines:
        line = line.strip()
        if not line:
            continue
        
        # Check if line is a section header
        is_header = False
        for section, pattern in section_patterns.items():
            if re.match(pattern, line):
                # Save previous chunk
                if current_chunk:
                    chunks.append({
                        "text": "\n".join(current_chunk),
                        "section": current_section,
                        "chunk_index": chunk_index,
                        "user_id": 1
                    })
                    chunk_index += 1
                    current_chunk = []
                current_section = section
                is_header = True
                break
        
        if not is_header:
            current_chunk.append(line)
    
    # Save last chunk
    if current_chunk:
        chunks.append({
            "text": "\n".join(current_chunk),
            "section": current_section,
            "chunk_index": chunk_index,
            "user_id": 1
        })
    
    # If no sections detected, chunk by character count
    if len(chunks) == 0 or len(chunks) == 1:
        chunks = []
        words = text.split()
        chunk_size = 500  # words
        for i in range(0, len(words), chunk_size):
            chunk_text = " ".join(words[i:i+chunk_size])
            chunks.append({
                "text": chunk_text,
                "section": "general",
                "chunk_index": i // chunk_size,
                "user_id": 1
            })
    
    return chunks
