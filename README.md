# GitVibe 🔥

AI-powered humorous roasts and professional insights for GitHub profiles and repositories.

## Features

- **GitHub OAuth Integration** - Sign in with your GitHub account using Clerk
- **Profile Analysis** - Get roasted on your commit frequency, bio, repo naming, and more
- **Repository Roasting** - Individual repo analysis with README and code quality assessment
- **Vibe Score** - A fun 0-100 score measuring your developer presence
- **Pro Tips** - Actionable advice to improve your GitHub game
- **BYOK Security** - Bring Your Own Gemini API Key - your keys, your data

## Tech Stack

- **Frontend**: React + Vite + Tailwind CSS + Framer Motion
- **Backend**: Convex (Serverless)
- **Authentication**: Clerk with GitHub OAuth
- **AI**: Google Gemini API

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- A Clerk account (free)
- A Google AI Studio account for Gemini API key

### Installation

1. **Clone the repository**
   ```bash
   cd gitvibe
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

4. **Configure Clerk**
   - Go to [Clerk Dashboard](https://clerk.com)
   - Create a new application
   - Enable GitHub OAuth
   - Copy your Publishable Key to `.env`

5. **Start Convex**
   ```bash
   npx convex dev
   ```
   This will start the Convex development server and create your `.env` with the deployment URL.

6. **Start the development server**
   ```bash
   npm run dev
   ```

### Configuration

#### Clerk Setup

1. Create an application at [clerk.com](https://clerk.com)
2. Navigate to **User & Authentication → Social Providers**
3. Enable GitHub and configure with your GitHub OAuth credentials
4. Copy your **Publishable Key** to `VITE_CLERK_PUBLISHABLE_KEY`

#### Gemini API Key

1. Get an API key from [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Enter it in the GitVibe Settings panel (or set `GEMINI_API_KEY` in `.env`)

## Project Structure

```
gitvibe/
├── convex/                 # Convex backend
│   ├── schema.ts          # Database schema
│   ├── users.ts           # User management
│   ├── roasts.ts          # AI roast generation
│   └── promptTemplates.ts # LLM prompt engineering
├── src/
│   ├── components/        # React components
│   │   ├── BentoCard.tsx
│   │   ├── VibeScoreRing.tsx
│   │   ├── RoastSection.tsx
│   │   ├── RepoCard.tsx
│   │   ├── SkeletonCard.tsx
│   │   └── LoadingScreen.tsx
│   ├── pages/
│   │   ├── LandingPage.tsx
│   │   ├── Dashboard.tsx
│   │   └── Settings.tsx
│   ├── types/
│   │   └── index.ts
│   ├── App.tsx
│   └── main.tsx
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── convex.json
```

## Design System

- **Background**: Deep obsidian (#000000)
- **Accents**: Muted indigo (#818cf8), pure white highlights
- **Typography**: Inter / Geist / SF Pro
- **Cards**: 12px border radius, subtle glass effect, border beam on hover

## Security

- API keys are stored encrypted in Convex
- All key access happens server-side
- Users retain full control of their keys

## License

MIT

---

Built with 🔥 by developers, for developers.
