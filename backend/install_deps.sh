#!/bin/bash
# Script to install Python dependencies one by one to avoid WSL memory issues

echo "Installing Python dependencies..."

# Install system dependencies first (run this with sudo if needed)
echo "Step 1: Install system dependencies (you may need sudo)"
# sudo apt-get update
# sudo apt-get install -y python3-dev build-essential

# Create/activate venv if not already done
if [ ! -d ".venv" ]; then
    echo "Creating virtual environment..."
    python3 -m venv .venv
fi

echo "Activating virtual environment..."
source .venv/bin/activate

# Install packages one by one to avoid memory issues
echo "Step 2: Installing packages individually..."

echo "Installing fastapi..."
pip install --no-cache-dir fastapi==0.109.0

echo "Installing uvicorn..."
pip install --no-cache-dir uvicorn[standard]==0.27.0

echo "Installing sqlalchemy..."
pip install --no-cache-dir sqlalchemy==2.0.25

echo "Installing python-dotenv..."
pip install --no-cache-dir python-dotenv==1.0.0

echo "Installing google-generativeai..."
pip install --no-cache-dir google-generativeai==0.3.2

echo "Installing chromadb..."
pip install --no-cache-dir chromadb==0.4.22

echo "Installing PyMuPDF (this may take a while)..."
pip install --no-cache-dir --prefer-binary PyMuPDF==1.23.8

echo "Installing python-multipart..."
pip install --no-cache-dir python-multipart==0.0.6

echo "Installing google-search-results..."
pip install --no-cache-dir google-search-results==2.4.2

echo "Installing pydantic..."
pip install --no-cache-dir pydantic==2.5.3

echo ""
echo "All dependencies installed successfully!"
echo "You can now run: uvicorn main:app --reload"
