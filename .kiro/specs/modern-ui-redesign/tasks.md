# Tasks - Modern UI Redesign

## Task 1: Setup and Dependencies
Install required packages and configure fonts

- [x] 1.1 Install recharts library for charts (`npm install recharts`)
- [x] 1.2 Install lucide-react for icons (`npm install lucide-react`)
- [x] 1.3 Install framer-motion for animations (`npm install framer-motion`)
- [ ] 1.4 Update fonts in `globals.css` to use Inter and Space Grotesk from Google Fonts
- [ ] 1.5 Update tailwind.config.ts with new color palette (#0B0D1A, #7C4DFF, #00B4FF, etc.)
- [ ] 1.6 Add custom animation keyframes to tailwind.config.ts
- [ ] 1.7 Test that all dependencies install correctly

## Task 2: Theme Configuration
Update global styles and Tailwind configuration

- [x] 2.1 Update `globals.css` with new background color (#0B0D1A)
- [ ] 2.2 Update card background to #131629 with rgba(255,255,255,0.08) border
- [ ] 2.3 Add gradient utility classes to Tailwind config
- [ ] 2.4 Add glassmorphism utility classes (backdrop-blur variants)
- [x] 2.5 Update text color variables (#FFFFFF primary, #8888A0 secondary)
- [ ] 2.6 Add custom scrollbar styles (thin purple)
- [ ] 2.7 Add prefers-reduced-motion support

## Task 3: Core UI Components - Part 1
Create reusable gradient and glass components

- [ ] 3.1 Create `GradientCard.tsx` component with variant props
  - [ ] 3.1.1 Implement purple, blue, cyan, pink, multi variants
  - [ ] 3.1.2 Add hover effect with glow shadow
  - [ ] 3.1.3 Add optional glass effect mode
  - [ ] 3.1.4 Add smooth transitions (300ms)
- [ ] 3.2 Create `CircularProgress.tsx` SVG component
  - [ ] 3.2.1 Implement stroke-dasharray animation
  - [ ] 3.2.2 Add gradient stroke colors
  - [ ] 3.2.3 Add color-coding (green 70+, yellow 40-69, red <40)
  - [ ] 3.2.4 Add count-up animation for center value
- [x] 3.3 Create `LinearProgress.tsx` component
  - [x] 3.3.1 Implement gradient fill animation
  - [x] 3.3.2 Add color variants (success, warning, danger)
  - [x] 3.3.3 Add percentage label option

## Task 4: Core UI Components - Part 2
Create badge, button, and interaction components

- [-] 4.1 Create `SkillBadge.tsx` component
  - [x] 4.1.1 Implement level-based gradients (beginner/intermediate/advanced)
  - [x] 4.1.2 Add missing skill variant (dashed gray border)
  - [x] 4.1.3 Add hover tooltip
- [x] 4.2 Create `GlassModal.tsx` component
  - [x] 4.2.1 Implement backdrop blur overlay
  - [x] 4.2.2 Add scale + fade entrance animation (Framer Motion)
  - [x] 4.2.3 Add close on backdrop click
  - [x] 4.2.4 Add keyboard escape handler
- [ ] 4.3 Create `CountUpNumber.tsx` component for animated statistics
  - [ ] 4.3.1 Implement count-up animation (0 to target in 800ms)
  - [ ] 4.3.2 Add easing function
  - [ ] 4.3.3 Format large numbers with commas

## Task 5: Chart Components
Create Recharts-based visualizations

- [ ] 5.1 Create `AnimatedLineChart.tsx` component
  - [ ] 5.1.1 Configure Recharts LineChart with gradient stroke
  - [ ] 5.1.2 Add gradient fill under line
  - [ ] 5.1.3 Add glowing dot on highest point
  - [ ] 5.1.4 Add glass effect tooltip
  - [ ] 5.1.5 Add animation on mount
- [ ] 5.2 Create `DonutChart.tsx` component
  - [ ] 5.2.1 Configure Recharts PieChart with inner radius
  - [ ] 5.2.2 Add gradient fills for segments
  - [ ] 5.2.3 Add center text (total value)
  - [ ] 5.2.4 Add legend with percentages
- [ ] 5.3 Test charts with sample data

## Task 6: Sidebar Redesign
Update sidebar with new design

- [ ] 6.1 Update `Sidebar.tsx` with new colors (#0D0F1E background)
- [ ] 6.2 Add CareerPilot logo with purple star icon (Lucide)
- [ ] 6.3 Add tagline "Your AI Career Co-pilot"
- [ ] 6.4 Update navigation items with Lucide icons
  - [ ] 6.4.1 Dashboard (Home icon)
  - [ ] 6.4.2 Job Hunter (Search icon)
  - [ ] 6.4.3 AI Assistant (Sparkles icon)
  - [ ] 6.4.4 Resume Intelligence (FileText icon)
  - [ ] 6.4.5 Progress Tracker (TrendingUp icon)
  - [ ] 6.4.6 Applications (Folder icon + badge count)
  - [ ] 6.4.7 Roadmap (Map icon)
  - [ ] 6.4.8 Calendar (Calendar icon)
  - [ ] 6.4.9 Settings (Settings icon)
- [ ] 6.5 Add active state styling (purple background, rounded-lg)
- [ ] 6.6 Create promo card component (purple gradient, 75% progress bar, close button)
- [ ] 6.7 Add user profile card at bottom (avatar, name, plan)
- [ ] 6.8 Make sidebar fixed at 220px width

## Task 7: Top Navbar Component
Create new top navigation bar

- [ ] 7.1 Create `TopNavbar.tsx` component
- [ ] 7.2 Add personalized greeting "Hey, [Name]! 👋" with subtitle
- [ ] 7.3 Create search bar with glass effect
  - [ ] 7.3.1 Add placeholder "Search jobs, skills, companies..."
  - [ ] 7.3.2 Add keyboard shortcut hint (⌘K)
  - [ ] 7.3.3 Add focus glow effect
- [ ] 7.4 Add notification bell icon with red badge (Lucide Bell)
- [ ] 7.5 Add chat icon with red badge (Lucide MessageSquare)
- [ ] 7.6 Create "Ask AI" button with purple gradient and sparkle icon
- [ ] 7.7 Make navbar responsive for mobile

## Task 8: Dashboard Stat Cards
Create 4 stat cards for dashboard top row

- [ ] 8.1 Create `StatCard.tsx` component
  - [ ] 8.1.1 Add gradient icon background (circular, 48px)
  - [ ] 8.1.2 Add count-up animation for value
  - [ ] 8.1.3 Add percentage change indicator (↑/↓ with color)
  - [ ] 8.1.4 Add label and value typography
- [ ] 8.2 Create Applications Sent card (purple icon, Send)
- [ ] 8.3 Create Interviews card (blue icon, Calendar)
- [ ] 8.4 Create Skill Progress card (pink icon, TrendingUp + progress bar)
- [ ] 8.5 Create Weekly Goal card (teal icon, Target)
- [ ] 8.6 Add staggered entrance animation
- [ ] 8.7 Make stat cards responsive (stack on mobile)

## Task 9: Application Analytics Card
Create analytics visualization card

- [ ] 9.1 Create `ApplicationAnalytics.tsx` component
- [ ] 9.2 Add "This Week" dropdown selector (top-right)
- [ ] 9.3 Integrate AnimatedLineChart on left side
  - [ ] 9.3.1 X-axis: Mon-Sun
  - [ ] 9.3.2 Purple/blue gradient stroke
  - [ ] 9.3.3 Glowing dot on highest point
- [ ] 9.4 Integrate DonutChart on right side
  - [ ] 9.4.1 Center text: "28 Total"
  - [ ] 9.4.2 Segments: Applied (purple), Interviewing (blue), Offer (green), Rejected (red)
  - [ ] 9.4.3 Legend with percentages
- [ ] 9.5 Fetch data from tracker API
- [ ] 9.6 Add loading skeleton state
- [ ] 9.7 Make responsive (stack charts on mobile)

## Task 10: AI Copilot Panel
Create AI assistant panel for dashboard

- [ ] 10.1 Create `AICopilotPanel.tsx` component
- [ ] 10.2 Add header with "AI Copilot" title and sparkle icon
- [ ] 10.3 Add search and close icons (top-right)
- [ ] 10.4 Create AI message bubble with greeting
- [ ] 10.5 Create job recommendation rows
  - [ ] 10.5.1 Company logo circle
  - [ ] 10.5.2 Job title and company + location
  - [ ] 10.5.3 Match percentage badge (green gradient)
- [ ] 10.6 Add "View all recommendations →" link
- [ ] 10.7 Fetch recommendations from jobs API
- [ ] 10.8 Add glass effect styling
- [ ] 10.9 Make sticky on scroll (desktop only)

## Task 11: Floating Copilot Widget
Create floating AI assistant button

- [ ] 11.1 Create `FloatingCopilot.tsx` component
- [ ] 11.2 Position fixed bottom-right (60x60px collapsed)
- [ ] 11.3 Add pulsing gradient circle animation
- [ ] 11.4 Add sparkle icon (Lucide Sparkles)
- [ ] 11.5 Implement expand/collapse functionality
- [ ] 11.6 Create expanded state (320x400px glass card)
- [ ] 11.7 Show 3 top recommendations in expanded state
- [ ] 11.8 Add dismiss/minimize controls
- [ ] 11.9 Make responsive (icon-only on mobile)

## Task 12: Upcoming Deadlines Card
Create deadline tracker card

- [ ] 12.1 Create `DeadlineCard.tsx` component
- [ ] 12.2 Add company logo, job title, subtitle
- [ ] 12.3 Add priority badge with colors
  - [ ] 12.3.1 "Tomorrow" (red gradient)
  - [ ] 12.3.2 "3 days left" (yellow gradient)
  - [ ] 12.3.3 "5 days left" (blue gradient)
- [ ] 12.4 Add countdown timer logic
- [ ] 12.5 Create list view with 3 deadlines
- [ ] 12.6 Add "View all deadlines →" link
- [ ] 12.7 Fetch data from tracker API
- [ ] 12.8 Sort by urgency (closest first)

## Task 13: Skill Progress Card
Create skill visualization card

- [ ] 13.1 Create `SkillProgressCard.tsx` component
- [ ] 13.2 Create skill row layout (icon, name, level label, progress bar, %)
- [ ] 13.3 Add Lucide icons for skills (Code, Brain, Database, Cpu)
- [ ] 13.4 Integrate LinearProgress with color gradients
  - [ ] 13.4.1 Python (green gradient)
  - [ ] 13.4.2 Machine Learning (purple gradient)
  - [ ] 13.4.3 SQL (blue gradient)
  - [ ] 13.4.4 Data Structures (orange gradient)
- [ ] 13.5 Add "View all" link (top-right)
- [ ] 13.6 Fetch skill data from CV RAG API
- [ ] 13.7 Add staggered entrance animation

## Task 14: Weekly Tasks Card
Create task checklist card

- [ ] 14.1 Create `WeeklyTasksCard.tsx` component
- [ ] 14.2 Add "+ Add Task" button (top-right)
- [ ] 14.3 Create checkbox items with labels
- [ ] 14.4 Add status indicators
  - [ ] 14.4.1 Completed (green check icon)
  - [ ] 14.4.2 Progress "5/5" (green text)
  - [ ] 14.4.3 "High Priority" red badge
  - [ ] 14.4.4 "2 days left" yellow badge
- [ ] 14.5 Add checkbox toggle functionality
- [ ] 14.6 Integrate with backend tasks API (create if needed)
- [ ] 14.7 Add task completion animation

## Task 15: Career Roadmap Card
Create progress roadmap visualization

- [ ] 15.1 Create `CareerRoadmapCard.tsx` component
- [ ] 15.2 Add circular progress ring (64%)
  - [ ] 15.2.1 Use CircularProgress component
  - [ ] 15.2.2 Add "Overall Progress" label
- [ ] 15.3 Create vertical timeline on right side
  - [ ] 15.3.1 Foundations → Completed (green check)
  - [ ] 15.3.2 Core Skills → Completed (green check)
  - [ ] 15.3.3 Advanced Skills → In Progress (blue dot, active)
  - [ ] 15.3.4 Job Ready → Locked (grey lock icon)
- [ ] 15.4 Add connecting line between timeline items
- [ ] 15.5 Style active state with glow effect
- [ ] 15.6 Fetch roadmap data from backend

## Task 16: Update Dashboard Page
Integrate all new components into dashboard

- [ ] 16.1 Update `app/page.tsx` layout structure
- [ ] 16.2 Add TopNavbar component
- [ ] 16.3 Add 4-column stat cards grid
- [ ] 16.4 Add ApplicationAnalytics card
- [ ] 16.5 Add AICopilotPanel (right sidebar)
- [ ] 16.6 Add UpcomingDeadlines card
- [ ] 16.7 Add SkillProgress card
- [ ] 16.8 Add WeeklyTasks and CareerRoadmap cards (2-column)
- [ ] 16.9 Add FloatingCopilot widget
- [ ] 16.10 Implement responsive grid layout
- [ ] 16.11 Add page entrance animations (staggered)
- [ ] 16.12 Test all components render correctly

## Task 17: Update Layout Component
Update root layout with new sidebar and fonts

- [ ] 17.1 Update `app/layout.tsx` to include TopNavbar
- [ ] 17.2 Update Sidebar integration (220px fixed left)
- [ ] 17.3 Adjust main content area margin-left
- [ ] 17.4 Add font imports (Inter, Space Grotesk)
- [ ] 17.5 Apply font classes to body (Inter) and headings (Space Grotesk)
- [ ] 17.6 Test layout on different screen sizes
- [ ] 17.7 Ensure sidebar collapses to bottom nav on mobile

## Task 18: Job Hunter Page Redesign
Apply new design to jobs page

- [ ] 18.1 Update `app/jobs/page.tsx` with new colors
- [ ] 18.2 Update `JobCard.tsx` component
  - [ ] 18.2.1 Add gradient border based on match score
  - [ ] 18.2.2 Replace plain text score with CircularProgress
  - [ ] 18.2.3 Update skill badges to use SkillBadge component
  - [ ] 18.2.4 Add glass effect hover state
- [ ] 18.3 Create filter sidebar with glass styling
- [ ] 18.4 Add gradient "Add to Tracker" button
- [ ] 18.5 Add loading skeleton states
- [ ] 18.6 Test job search and scoring still works

## Task 19: AI Assistant Page Redesign
Apply new design to chat page

- [ ] 19.1 Update `app/chat/page.tsx` with new colors
- [ ] 19.2 Update `ChatWindow.tsx` component
  - [ ] 19.2.1 Add glass effect to message bubbles
  - [ ] 19.2.2 Add purple gradient to user messages
  - [ ] 19.2.3 Update AI message styling (darker glass)
  - [ ] 19.2.4 Add gradient typing indicator
- [ ] 19.3 Update suggested prompt chips with gradients
- [ ] 19.4 Add gradient send button
- [ ] 19.5 Update sources display with glass cards
- [ ] 19.6 Test chat functionality still works

## Task 20: Tracker Page Redesign
Apply new design to Kanban board

- [ ] 20.1 Update `app/tracker/page.tsx` with new colors
- [ ] 20.2 Update `KanbanBoard.tsx` component
  - [ ] 20.2.1 Add gradient column headers
  - [ ] 20.2.2 Update card styling with glass effects
  - [ ] 20.2.3 Add gradient drag preview
  - [ ] 20.2.4 Update match score badges
- [ ] 20.3 Update statistics cards with gradients
- [ ] 20.4 Add count-up animations to stats
- [ ] 20.5 Test drag-and-drop still works
- [ ] 20.6 Test statistics calculation

## Task 21: CV Upload Component Redesign
Update upload modal styling

- [ ] 21.1 Update `CVUpload.tsx` with GlassModal
- [ ] 21.2 Add gradient border to drop zone
- [ ] 21.3 Add gradient progress bar
- [ ] 21.4 Update stage indicators with colored icons
- [ ] 21.5 Add upload success animation
- [ ] 21.6 Test upload flow still works

## Task 22: Mobile Responsiveness
Ensure all components work on mobile

- [ ] 22.1 Test dashboard on mobile viewport (<768px)
- [ ] 22.2 Verify stat cards stack vertically
- [ ] 22.3 Verify charts resize appropriately
- [ ] 22.4 Test sidebar transforms to bottom nav
- [ ] 22.5 Test FloatingCopilot icon-only mode
- [ ] 22.6 Reduce blur effects on mobile (performance)
- [ ] 22.7 Test all pages on tablet (768-1023px)
- [ ] 22.8 Fix any layout issues

## Task 23: Performance Optimization
Optimize animations and loading

- [ ] 23.1 Lazy-load Recharts library
- [ ] 23.2 Lazy-load Framer Motion animations
- [ ] 23.3 Add will-change hints to animated elements
- [ ] 23.4 Debounce hover effects (50-100ms)
- [ ] 23.5 Test First Contentful Paint (target <1.8s)
- [ ] 23.6 Test animation frame rate (target 60fps)
- [ ] 23.7 Add loading states for heavy components
- [ ] 23.8 Optimize gradient rendering

## Task 24: Accessibility Testing
Ensure WCAG AA compliance

- [ ] 24.1 Test contrast ratios on all gradient backgrounds
- [ ] 24.2 Add aria-labels to icon-only buttons
- [ ] 24.3 Test keyboard navigation on all interactive elements
- [ ] 24.4 Add visible focus states with gradients
- [ ] 24.5 Test with screen reader (NVDA/VoiceOver)
- [ ] 24.6 Verify prefers-reduced-motion works
- [ ] 24.7 Test with high contrast mode
- [ ] 24.8 Fix any accessibility issues

## Task 25: Testing and Bug Fixes
Comprehensive testing across features

- [ ] 25.1 Test CV upload flow end-to-end
- [ ] 25.2 Test job search and scoring
- [ ] 25.3 Test chat with AI assistant
- [ ] 25.4 Test Kanban drag-and-drop
- [ ] 25.5 Test all animations work smoothly
- [ ] 25.6 Test on Chrome, Firefox, Safari
- [ ] 25.7 Test on Windows, Mac, Linux
- [ ] 25.8 Fix any discovered bugs
- [ ] 25.9 Test with real API data
- [ ] 25.10 Verify data persistence

## Task 26: Documentation
Update documentation for new design

- [ ] 26.1 Update README.md with new design screenshots
- [ ] 26.2 Document new color palette
- [ ] 26.3 Document new component library
- [ ] 26.4 Update TESTING.md with new UI tests
- [ ] 26.5 Create component style guide
- [ ] 26.6 Document animation system
- [ ] 26.7 Update deployment docs if needed

## Task 27: Final Polish
Final touches and refinements

- [ ] 27.1 Review all gradients for consistency
- [ ] 27.2 Review all animations for smoothness
- [ ] 27.3 Review all spacing and typography
- [ ] 27.4 Add micro-interactions where appropriate
- [ ] 27.5 Test entire user journey (CV upload → job search → apply → track)
- [ ] 27.6 Get user feedback on new design
- [ ] 27.7 Make final adjustments based on feedback
- [ ] 27.8 Prepare for production deployment
