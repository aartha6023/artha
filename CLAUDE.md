# CLAUDE.md - Project Context & Guidelines

## 1. Project Overview
* **Name:** Artha
* **Core Mission:** An education-first fintech platform designed to teach users financial literacy and market dynamics through gamified simulation.
* **Target Focus:** Indian Stock Markets (NSE / BSE). 
* **Core Rule:** Strictly virtual currency / paper trading only. **No real money integrations.**

## 2. Tech Stack
* **Frontend:** React (Vite, JavaScript), Tailwind CSS v4
* **Backend/Database:** Supabase (PostgreSQL, Auth, Realtime)
* **Market Data API:** Yahoo Finance via RapidAPI (fetching NSE/BSE tickers, unconfirmed source yet)
* **AI Engine:** Anthropic Claude API (for automated financial quizzes, portfolio insights, and educational guidance)

## 3. Repository Directory Structure
```text
artha/
├── frontend/             # React application (Vite + Tailwind v4)
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Main application views (Dashboard, Contest, Quiz)
│   │   └── context/      # Global state management
├── supabase/             # Database migrations, seed scripts, and configuration
├── docs/                 # Product specs, wireframes, and API documentation
├── CLAUDE.md             # This file (AI Context)
└── .gitignore            # Node.js default ignore rules