# WSL Setup Guide

## Issue: PyMuPDF Installation Freezes

When running `pip install -r requirements.txt` in WSL, the installation freezes while downloading PyMuPDF. This is a common WSL memory/I/O issue.

## Solution Options

### Option 1: Install Dependencies One-by-One (Recommended)

Run the provided script:

```bash
cd backend
chmod +x install_deps.sh
./install_deps.sh
```

This script installs each package individually with `--no-cache-dir` flag to reduce memory usage.

### Option 2: Increase WSL Memory Limit

1. Create/edit `C:\Users\YourUsername\.wslconfig` on Windows:

```ini
[wsl2]
memory=4GB
processors=2
swap=2GB
```

2. Restart WSL:
```powershell
# In PowerShell (Windows)
wsl --shutdown
# Then reopen WSL
```

3. Try installing again:
```bash
cd backend
source .venv/bin/activate
pip install -r requirements.txt
```

### Option 3: Install System Dependencies First

```bash
sudo apt-get update
sudo apt-get install -y python3-dev build-essential libmupdf-dev
cd backend
source .venv/bin/activate
pip install --no-cache-dir --prefer-binary -r requirements.txt
```

### Option 4: Use Lighter Alternative (Temporary)

If you just want to test the frontend, you can temporarily skip PyMuPDF:

```bash
cd backend
source .venv/bin/activate

# Install everything except PyMuPDF
pip install fastapi uvicorn sqlalchemy python-dotenv google-generativeai chromadb python-multipart google-search-results pydantic
```

**Note:** CV upload won't work without PyMuPDF, but chat and job search will.

## After Installation

1. Verify .env file exists with API keys:
```bash
cat backend/.env
```

Should show:
```
GOOGLE_API_KEY=AIzaSyAb8RN6K4p2v2qfSJKEzX7_4R1ethlP4HGjHar7bSKhMnu23Xaw
SERPAPI_KEY=79a0b9b4577cae747ad40ff8e7d49342387f0ec3e36150e2634b0acdd1bddb00
```

2. Start backend server:
```bash
cd backend
source .venv/bin/activate
uvicorn main:app --reload
```

3. In another terminal, start frontend:
```bash
cd frontend
npm install
npm run dev
```

4. Access app at http://localhost:3000

## Security Warning

⚠️ Your Gemini API key has been exposed publicly. You should:
1. Go to https://makersuite.google.com/app/apikey
2. Delete the exposed key
3. Generate a new key
4. Update backend/.env with the new key
