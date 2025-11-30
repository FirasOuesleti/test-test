# Study Assistant - AI-Powered Learning Platform

## Project Overview
- **Name**: Study Assistant (StudyAI)
- **Goal**: Transform study experience by generating summaries, quizzes, exercises, and more from course materials using advanced AI engines
- **Features**: 
  - Collapsible sidebar navigation
  - Course information configuration (Speciality, Subject, Chapter)
  - File upload with drag-and-drop support (PDF, DOCX, TXT)
  - Multiple AI engine selection (Deepseek, GPT, Gemini, Grok)
  - Tool selection (Summarize, Quizzes, Projects, Videos, Exams)
  - Results panel (60% width, resizable from left edge)
  - HTML export/download functionality
  - Social sharing (WhatsApp, Messenger, Telegram, Discord, Twitter, LinkedIn, Email)

## URLs
- **Development**: https://3000-i7n7w2rsuoo1gwrt1jgke-5c13a017.sandbox.novita.ai
- **Production**: (Deploy to Cloudflare Pages)

## Pages
1. **Home**: Landing page with hero section and feature highlights
2. **Study**: Main functional page with:
   - Section 1: Course Information (Speciality, Subject, Chapter)
   - Section 2: File Upload (Drag & Drop zone)
   - Section 3: AI Engine & Tools selection
   - Action buttons (Start Processing, New Task, Install, Share)
3. **Community**: Coming soon page with notification signup

## User Guide

### Getting Started
1. Click "Study" in the sidebar or "Get Started" on the home page
2. Fill in your course information (Speciality, Subject, Chapter)
3. Optionally upload a course file (PDF, DOCX, or TXT)
4. Select your preferred AI Engine
5. Choose which tools you want to use
6. Click "Start Processing" to generate your study pack

### Using the Results Panel
- Results appear in a 60% width panel from the right side
- Drag the left edge to resize the panel
- Switch between tabs: Summary, Videos, Projects, Quizzes, Exams, Roadmap, Debug
- Click "Install" to download the study pack as an HTML file
- Click "Share" to share via social media platforms

### Sidebar Navigation
- Click the chevron icon to collapse/expand the sidebar
- Navigate between Home, Study, and Community pages

## Tech Stack
- **Framework**: Hono (Edge-first web framework)
- **Styling**: Tailwind CSS (CDN)
- **Icons**: Font Awesome 6
- **Build Tool**: Vite
- **Deployment**: Cloudflare Pages

## Development

```bash
# Install dependencies
npm install

# Build the project
npm run build

# Start development server
npm run dev

# Preview with Wrangler
npm run preview

# Deploy to Cloudflare Pages
npm run deploy
```

## Project Structure
```
webapp/
├── src/
│   ├── index.tsx      # Main Hono application
│   └── renderer.tsx   # JSX renderer with Tailwind config
├── public/
│   └── static/
│       └── style.css  # Custom CSS styles
├── ecosystem.config.cjs # PM2 configuration
├── package.json
├── vite.config.ts
├── wrangler.jsonc
└── README.md
```

## Features Completed
- [x] Collapsible sidebar with navigation
- [x] Home landing page with feature cards
- [x] Study page with 3 configuration sections
- [x] File upload with drag-and-drop
- [x] AI Engine selection with status indicators
- [x] Tools multi-select with icons
- [x] Guide mode toggle
- [x] Start Processing with loading animation
- [x] Results sidebar panel (60% default width)
- [x] Resizable results panel
- [x] Tab navigation for results
- [x] HTML download/install functionality
- [x] Share modal with 8 platforms
- [x] Toast notifications
- [x] Dark theme matching original design

## Deployment Status
- **Platform**: Cloudflare Pages
- **Status**: Ready for deployment
- **Last Updated**: 2025-11-30
