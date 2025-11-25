# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

ORAAN Frontend - Airport Operations Dashboard built with Next.js. A web application for monitoring and reviewing airport radio communications, events, and incidents. Features audio playback of recorded communications, event management, and detailed incident reporting.

## Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: lucide-react
- **Fonts**: next/font with Inter
- **Audio**: HTML5 Audio API (WAV format)
- **Authentication**: NextAuth.js or simple JWT
- **Forms**: react-hook-form + zod
- **State Management**: React hooks (no Redux/Zustand for v1)

## Design System

- **Primary color**: #16a34a (green-600)
- **Light background**: #f3f4f6 (gray-100)
- **Dark background**: #111827 (gray-900)
- **Border radius**: 8px default
- **Font**: Inter sans-serif
- **Dark mode**: Supported via Tailwind's class-based system

## Project Structure

```
oraan-frontend/
├── app/
│   ├── (auth)/
│   │   └── login/
│   │       └── page.tsx        # Login page
│   ├── (dashboard)/
│   │   ├── layout.tsx          # Dashboard layout with Sidebar
│   │   └── page.tsx            # Main dashboard page
│   ├── layout.tsx              # Root layout
│   ├── globals.css             # Tailwind + custom styles
│   └── api/                    # Mock API routes
│       └── mock/
│           ├── events/route.ts
│           └── auth/route.ts
├── components/
│   ├── auth/
│   │   └── LoginForm.tsx
│   ├── Sidebar.tsx             # Icon-based navigation
│   ├── EventsList.tsx          # Event cards with selection
│   ├── AudioPlayer.tsx         # WAV audio playback
│   ├── Transcription.tsx       # Radio transcript display
│   └── EventDetails.tsx        # Aircraft & event metadata
├── lib/
│   ├── api.ts                  # API client with auth
│   ├── auth.ts                 # Auth utilities
│   ├── mock-data.ts            # Mock data for development
│   └── types.ts                # TypeScript interfaces
├── middleware.ts               # Auth middleware
└── package.json
```

## Core Components

### 1. Sidebar (`components/Sidebar.tsx`)
- Icon-based vertical navigation
- Navigation items: Dashboard, Analytics, History, Leaderboard
- Settings at bottom
- Active route highlighting

### 2. EventsList (`components/EventsList.tsx`)
- Displays list of events with:
  - Priority indicator (colored dot)
  - Event type and title
  - Callsign and description
  - Date and duration
  - Selected/active state highlighting
- Shows event count
- Click to select event

### 3. AudioPlayer (`components/AudioPlayer.tsx`)
- WAV file playback only (no live streaming)
- Controls: Play/Pause, Skip backward 10s, Skip forward 10s
- Progress bar with current time / total duration
- Loads audio from backend via URL

### 4. Transcription (`components/Transcription.tsx`)
- Timestamped radio messages
- Speaker identification (Tower vs Aircraft callsigns)
- Color coding: Tower in blue, aircraft callsigns in green
- Monospace font for transcript
- Scrollable container
- Auto-highlight current message based on audio timestamp

### 5. EventDetails (`components/EventDetails.tsx`)
- Aircraft information: callsign, registration, type, operator
- Event metadata: type, duration, runway, status
- Tags with color coding (EMERGENCY, runway, frequency)
- Action buttons: Copy Details, Export Report, Playback, Dispatch

## Data Models

```typescript
// User (for authentication)
interface User {
  id: string
  email: string
  name: string
  role: 'admin' | 'operator' | 'viewer'
}

// Event
interface Event {
  id: string
  type: 'emergency' | 'go-around' | 'frequency-change' | 'runway-incursion'
  priority: 'high' | 'medium' | 'low'
  callsign: string
  description: string
  date: string
  duration: string  // "2:26" format (MM:SS)
  status: 'active' | 'resolved'
}

// EventDetails
interface EventDetails {
  id: string
  aircraft: {
    callsign: string
    registration: string
    type: string
    operator: string
  }
  event: {
    type: string
    duration: string
    runway: string
    status: string
  }
  tags: string[]
  audioUrl: string  // WAV file URL
}

// TranscriptMessage
interface TranscriptMessage {
  timestamp: number  // seconds from start
  speaker: string    // "TWR" or aircraft callsign
  message: string
  isTower: boolean
}
```

## API Endpoints

### Authentication
```
POST /api/auth/login          → { token: string, user: User }
POST /api/auth/logout         → { success: boolean }
GET  /api/auth/me             → User
```

### Events (Protected Routes)
```
GET  /api/events                    → Event[]
GET  /api/events/{id}               → EventDetails
GET  /api/events/{id}/audio         → WAV audio file or URL
GET  /api/events/{id}/transcript    → TranscriptMessage[]
POST /api/events/{id}/dispatch      → { success: boolean }
GET  /api/events/{id}/export        → PDF/CSV file
```

## Authentication Flow

1. User visits any protected route
2. Middleware checks for auth token
3. No token → redirect to `/login`
4. User submits login form → `POST /api/auth/login`
5. Store token (httpOnly cookie or localStorage)
6. Redirect to `/dashboard`
7. All subsequent API calls include auth token in headers
8. Logout → clear token → redirect to `/login`

## Key Features Flow

### Event Selection
```
User clicks event in EventsList
  → Update selectedEventId state
  → Fetch event details: GET /api/events/{id}
  → Fetch transcript: GET /api/events/{id}/transcript
  → Load audio: GET /api/events/{id}/audio
  → Render EventDetails + AudioPlayer + Transcription
```

### Audio Playback
```
User clicks play
  → Load WAV file into HTML5 Audio element
  → Update progress bar as audio plays
  → Sync transcript highlighting with current timestamp
  → Support skip forward/backward 10 seconds
```

### Export Report
```
User clicks "Export Report"
  → POST/GET /api/events/{id}/export
  → Download PDF or CSV file
  → Show success notification
```

### Dispatch Action
```
User clicks "Dispatch"
  → POST /api/events/{id}/dispatch
  → Show confirmation modal
  → Update event status if needed
  → Show success notification
```

## Mock Data Structure

During development, `lib/mock-data.ts` contains:

- **mockEvents**: Array of 4 events from prototype (Emergency, Go-Around, Frequency Change, Runway Incursion)
- **mockEventDetails**: Map of event IDs to detailed information
- **mockTranscripts**: Map of event IDs to transcript messages
- **mockAudioUrls**: Map of event IDs to public WAV file paths
- **mockUsers**: Test user accounts for authentication

## Development Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint

# Run type checking
npm run type-check
```

## Implementation Notes

### Audio Handling
- Backend serves WAV files
- Use HTML5 `<audio>` element
- No streaming required - files are fully loaded
- Sync transcript highlighting with `audio.currentTime`

### Authentication
- Use NextAuth.js for flexibility
- Mock auth during development
- Easy to swap to real backend authentication later
- Middleware protects all `/dashboard` routes

### State Management
- Use React hooks (useState, useEffect) for component state
- Selected event ID managed at page level
- No global state management needed for v1
- Server Components fetch data directly where possible

### Responsive Design
- Desktop-first (dashboard application)
- Sidebar remains visible on desktop
- Consider collapsible sidebar for tablet/mobile

### Dark Mode
- Tailwind's class-based dark mode
- Theme toggle in settings (future)
- Default to system preference

## Common Development Patterns

### Making API Calls
```typescript
// Use lib/api.ts for all API calls
import { apiClient } from '@/lib/api'

const events = await apiClient.get('/events')
const details = await apiClient.get(`/events/${id}`)
```

### Protected Components
```typescript
// Components in (dashboard) route group are auto-protected by middleware
// No need to check auth in individual components
```

### Form Validation
```typescript
// Use react-hook-form + zod for forms
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
})
```