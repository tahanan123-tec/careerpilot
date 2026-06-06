# CareerPilot - Testing Checklist

## Pre-Flight Checks

### Environment Setup
- [ ] Python 3.11+ installed: `python --version`
- [ ] Node.js 18+ installed: `node --version`
- [ ] Virtual environment activated
- [ ] Backend dependencies installed: `pip list`
- [ ] Frontend dependencies installed: `npm list` (in frontend/)
- [ ] `.env` file created with valid API keys
- [ ] Backend running on http://localhost:8000
- [ ] Frontend running on http://localhost:3000

### API Keys Validation
- [ ] Anthropic API key valid: Test with a simple chat call
- [ ] SerpAPI key valid: Check dashboard at serpapi.com

---

## Feature Testing

### 1. CV Upload & RAG Pipeline

#### Upload Flow
- [ ] Navigate to http://localhost:3000
- [ ] Dashboard shows "No CV Uploaded" initially
- [ ] Click "Upload Now" button
- [ ] Modal opens with drag-and-drop zone
- [ ] **Test 1**: Drag PDF file into zone
  - [ ] Border turns cyan on hover
  - [ ] Progress stages appear: Parsing → Chunking → Embedding → Ready
  - [ ] Success message shows
  - [ ] Modal closes automatically
- [ ] **Test 2**: Click "Choose File" button
  - [ ] File picker opens
  - [ ] Select PDF resume
  - [ ] Same progress flow works
- [ ] Dashboard updates to show "CV Ready ✓"

#### Backend Verification
```bash
# Check ChromaDB
ls backend/chroma_db/  # Should contain chroma.sqlite3 and other files

# Check SQLite
sqlite3 backend/careerapp.db "SELECT * FROM cv_uploads;"
# Should show 1 row with filename, parsed_at timestamp

# Test RAG query
curl -X POST http://localhost:8000/api/cv/query \
  -H "Content-Type: application/json" \
  -d '{"query": "What are my skills?"}'
# Should return relevant CV chunks
```

#### Edge Cases
- [ ] Try uploading non-PDF file → Should show error
- [ ] Try uploading empty file → Should handle gracefully
- [ ] Upload same file twice → Should replace old CV

---

### 2. AI Assistant (Chat)

#### Basic Chat Flow
- [ ] Navigate to http://localhost:3000/chat
- [ ] Chat window loads with suggested prompts
- [ ] **Test 1**: Click suggested prompt "What are my strongest skills?"
  - [ ] Message appears in chat
  - [ ] Typing indicator shows "AI is thinking..."
  - [ ] Response appears in < 5 seconds
  - [ ] Response mentions specific skills from CV
  - [ ] Sources section shows CV chunks used
- [ ] **Test 2**: Type custom message "Am I ready for senior roles?"
  - [ ] Press Enter or click Send
  - [ ] Response is grounded in CV data
  - [ ] Not generic advice
- [ ] **Test 3**: Ask "Create a 3-month learning roadmap"
  - [ ] Response includes actionable steps
  - [ ] References CV skills and gaps

#### Message History
- [ ] Send multiple messages
- [ ] Context is maintained across conversation
- [ ] Scroll works properly
- [ ] Messages persist during session
- [ ] Refresh page → History cleared (expected)

#### CV Gating
- [ ] Delete CV from database (test mode)
- [ ] Refresh chat page
- [ ] Should show "Upload CV First" message
- [ ] Button redirects to dashboard

#### Sources Display
- [ ] Each AI response shows "Sources" section
- [ ] Expandable accordion
- [ ] Click to expand → Shows CV chunk text
- [ ] Multiple sources listed

---

### 3. Job Hunter

#### Job Search Flow
- [ ] Navigate to http://localhost:3000/jobs
- [ ] Search bar visible with placeholder
- [ ] **Test 1**: Type "Find ML engineer jobs in London"
  - [ ] Press Enter or click Search
  - [ ] Loading state shows (spinner)
  - [ ] Results appear in < 30 seconds
  - [ ] Minimum 3 job cards displayed
- [ ] **Test 2**: Try suggested search "Find internships for my level"
  - [ ] Query inserted into search bar
  - [ ] Results tailored to CV experience level

#### Job Cards
- [ ] Each card shows:
  - [ ] Company name (bold)
  - [ ] Job title
  - [ ] Location
  - [ ] Salary (if available)
  - [ ] Posted date
  - [ ] Match score (0-100)
    - [ ] SVG circular progress ring
    - [ ] Green if >70, Yellow if 40-70, Red if <40
    - [ ] Number in JetBrains Mono font
  - [ ] 2-sentence reasoning
  - [ ] Matched skills (green pills)
  - [ ] Missing skills (gray pills)
  - [ ] "Add to Tracker" button
  - [ ] "View Job" link (opens in new tab)

#### Scoring Validation
- [ ] Pick a job card
- [ ] Match score is integer (not decimal)
- [ ] Reasoning has exactly 2 sentences
- [ ] Matched skills are actually in your CV
- [ ] Missing skills make sense for the role

#### Add to Tracker
- [ ] Click "Add to Tracker" on a job
- [ ] Button changes to "Added ✓"
- [ ] Navigate to Tracker page
- [ ] Job appears in "Applied" column

---

### 4. Application Tracker

#### Kanban Board View
- [ ] Navigate to http://localhost:3000/tracker
- [ ] See 4 columns: Applied | Interviewing | Offer | Rejected
- [ ] Columns have colored top borders (cyan, yellow, green, red)
- [ ] Each column shows count in header

#### Drag and Drop
- [ ] **Test 1**: Drag card from "Applied" to "Interviewing"
  - [ ] Card lifts smoothly
  - [ ] Ghost card appears during drag
  - [ ] Drop zone highlights
  - [ ] Card moves to new column
  - [ ] Count updates in both column headers
- [ ] **Test 2**: Refresh page
  - [ ] Card stays in new column (persistence ✓)
- [ ] **Test 3**: Drag to "Rejected"
  - [ ] Card turns red border
  - [ ] Status updated

#### Application Cards
- [ ] Each card shows:
  - [ ] Company name (bold)
  - [ ] Job title
  - [ ] Match score badge (colored circle)
  - [ ] Applied date (📅 Apr 15, 2024)
  - [ ] Interview date (if status = interviewing)
  - [ ] Notes preview (truncated to 2 lines)

#### Statistics View
- [ ] Click "Statistics" tab
- [ ] See 6 stat cards:
  - [ ] Total Applications
  - [ ] Applied count
  - [ ] Interviewing count
  - [ ] Offers count
  - [ ] Average Match Score (out of 100)
  - [ ] Response Rate (percentage)
- [ ] Numbers count up from 0 with animation
- [ ] Cards enter with staggered delay

#### Empty States
- [ ] Delete all applications
- [ ] Kanban view shows "No Applications Yet"
- [ ] "Search Jobs" button visible
- [ ] Click → Redirects to Jobs page

---

### 5. Navigation & Layout

#### Sidebar (Desktop)
- [ ] Sidebar visible on desktop (>768px)
- [ ] Shows icon-only (64px width)
- [ ] Hover → Expands to 220px
- [ ] Shows labels when expanded
- [ ] Active page highlighted in cyan
- [ ] Logo shows "CareerPilot" when expanded
- [ ] User avatar at bottom

#### Bottom Nav (Mobile)
- [ ] Resize browser to <768px
- [ ] Sidebar hides
- [ ] Bottom navigation appears
- [ ] 4 buttons: Dashboard, Chat, Jobs, Tracker
- [ ] Active page highlighted
- [ ] Icons + labels visible

#### Responsive Layout
- [ ] Test on mobile (375px)
  - [ ] All cards stack vertically
  - [ ] Text readable
  - [ ] Buttons easy to tap
  - [ ] No horizontal scroll
- [ ] Test on tablet (768px)
  - [ ] 2-column grid
  - [ ] Sidebar hidden
- [ ] Test on desktop (1920px)
  - [ ] 4-column grid
  - [ ] Sidebar visible

---

### 6. Design System

#### Colors
- [ ] Background: #0A0A0F (very dark blue)
- [ ] Cards: #13131A (dark gray)
- [ ] Accent: #00FFFF (cyan)
- [ ] Success: #00E5A0 (green)
- [ ] Warning: #FFB800 (yellow)
- [ ] Danger: #FF4D6D (red)
- [ ] No white backgrounds anywhere

#### Typography
- [ ] Headings use Syne font (bold)
- [ ] Body text uses DM Sans
- [ ] Numbers use JetBrains Mono
- [ ] Text readable at all sizes

#### Animations
- [ ] Page load: Fade + slide up
- [ ] Card hover: Lift 4px + cyan shadow
- [ ] Stat counters: Count up animation
- [ ] Fit score ring: Draws in on mount
- [ ] Smooth transitions everywhere

---

### 7. Error Handling

#### Network Errors
- [ ] Stop backend server
- [ ] Try to search jobs
- [ ] Error message appears
- [ ] Not a blank screen
- [ ] "Try Again" button works

#### Invalid Input
- [ ] Search with empty query
- [ ] Should show validation message
- [ ] Upload invalid file type
- [ ] Clear error message

#### Rate Limits
- [ ] Make 10+ rapid API calls
- [ ] App handles rate limit gracefully
- [ ] Shows appropriate message

---

### 8. Performance

#### Load Times
- [ ] Dashboard loads in < 1 second
- [ ] CV upload completes in < 10 seconds
- [ ] Chat response in < 5 seconds
- [ ] Job search in < 30 seconds

#### Optimization
- [ ] Images lazy load
- [ ] No unnecessary re-renders
- [ ] Smooth scrolling
- [ ] No layout shift

---

### 9. Data Persistence

#### SQLite
```bash
# Check all tables
sqlite3 backend/careerapp.db

.tables
# Should show: users, cv_uploads, conversations, messages, job_applications, goals, todos

# Check data
SELECT * FROM cv_uploads;
SELECT * FROM messages;
SELECT * FROM job_applications;
```

#### ChromaDB
```bash
ls backend/chroma_db/
# Should contain: chroma.sqlite3, and UUID directories
```

---

### 10. Edge Cases

#### CV Upload
- [ ] Upload 20+ page CV → Handles large files
- [ ] Upload CV with images → Parses text only
- [ ] Upload CV with tables → Extracts data

#### Job Search
- [ ] Search obscure job title → Returns results
- [ ] Search with typos → Still works
- [ ] Search for job with no matches → Shows message

#### Chat
- [ ] Send very long message (500+ words)
- [ ] Ask about something not in CV
- [ ] Ask non-career question

---

## Automated Testing (Optional)

### Backend Tests
```bash
cd backend
pytest tests/  # If tests exist
```

### Frontend Tests
```bash
cd frontend
npm run test  # If configured
```

---

## Deployment Verification

### Pre-Deployment
- [ ] All tests passing
- [ ] No console errors
- [ ] No TypeScript errors: `npm run build`
- [ ] Backend health check works: `curl localhost:8000/health`

### Post-Deployment
- [ ] Backend accessible at production URL
- [ ] Frontend accessible at production URL
- [ ] CV upload works
- [ ] Job search works
- [ ] Chat works
- [ ] Tracker persists data
- [ ] Logs clean (no errors)

---

## Sign-Off Checklist

- [ ] All core features tested
- [ ] No critical bugs
- [ ] Performance acceptable
- [ ] Design consistent
- [ ] Mobile responsive
- [ ] Data persists correctly
- [ ] Error handling works
- [ ] Documentation complete

**Tested by**: _____________
**Date**: _____________
**Status**: ✅ READY FOR PRODUCTION

