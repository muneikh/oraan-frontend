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
- **Maps**: Mapbox GL JS (mapbox-gl)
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
│   │   ├── page.tsx            # Main dashboard page (Map view)
│   │   └── history/
│   │       └── page.tsx        # History page (Events list, audio, transcript)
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
│   ├── Map.tsx                 # Mapbox GL map component
│   ├── EventsList.tsx          # Event cards with selection
│   ├── AudioPlayer.tsx         # WAV audio playback
│   ├── Transcription.tsx       # Radio transcript display
│   └── EventDetails.tsx        # Aircraft & event metadata
├── lib/
│   ├── api.ts                  # API client with auth
│   ├── auth.ts                 # Auth utilities
│   ├── mock-data.ts            # Mock data for development
│   └── types.ts                # TypeScript interfaces
├── public/
│   └── mock-audio/             # Mock WAV audio files
│       ├── event-1.wav
│       ├── event-2.wav
│       ├── event-3.wav
│       └── event-4.wav
├── middleware.ts               # Auth middleware
├── .env.example                # Environment variables template
└── package.json
```

## Core Components

### 1. Sidebar (`components/Sidebar.tsx`)
- Icon-based vertical navigation
- Navigation items: Dashboard (Map), Analytics, History (Events), Leaderboard
- Settings at bottom
- Active route highlighting

### 2. Map (`components/Map.tsx`)
- Full-screen Mapbox GL JS map
- Dark theme styling to match app
- Centered on JFK International Airport by default
- Event markers with color-coded priorities:
  - Red: High priority events
  - Orange: Medium priority events
  - Blue: Low priority events
- Popup details showing event information
- Navigation controls (zoom, rotate)
- Graceful handling when Mapbox token is not configured
- Requires NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN environment variable

### 3. EventsList (`components/EventsList.tsx`)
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

### 5. Transcription (`components/Transcription.tsx`)
- Timestamped radio messages
- Speaker identification (Tower vs Aircraft callsigns)
- Color coding: Tower in blue, aircraft callsigns in green
- Monospace font for transcript
- Scrollable container
- Auto-highlight current message based on audio timestamp

### 6. EventDetails (`components/EventDetails.tsx`)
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

## Application Routes

### Dashboard Routes (Protected)
- **`/`** - Main dashboard with Mapbox map view showing real-time event locations
- **`/history`** - Historical events view with 4-column layout:
  - Events list (column 1)
  - Audio player + Transcription (columns 2-3)
  - Event details (column 4)
- **`/analytics`** - Analytics page (placeholder)
- **`/leaderboard`** - Leaderboard page (placeholder)
- **`/settings`** - Settings page (placeholder)

### Authentication Routes (Public)
- **`/login`** - User login page

All dashboard routes are protected by middleware and require authentication.

## Environment Variables

The application requires the following environment variables:

```bash
# .env.local
NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN=your_mapbox_token_here
```

To set up:
1. Get a free Mapbox access token from https://account.mapbox.com/access-tokens/
2. Copy `.env.example` to `.env.local`
3. Replace `your_mapbox_token_here` with your actual token
4. Restart the development server

The Map component will display a helpful error message with setup instructions if the token is missing.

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

### Map View (Dashboard)
```
User visits dashboard (/)
  → Load Mapbox map centered on JFK Airport
  → Fetch active events from mock data
  → Display event markers on map with color-coded priorities
  → User can click markers to view event popup details
  → User can navigate map, zoom, and rotate
```

### Event Selection (History Page)
```
User visits /history page
  → Display events list in left column
  → User clicks event in EventsList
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
- **mockUsers**: Test user accounts for authentication

Mock audio files are located in `public/mock-audio/`:
- `event-1.wav` - 2:26 duration (146s) - Emergency landing
- `event-2.wav` - 1:45 duration (105s) - Go-around
- `event-3.wav` - 0:58 duration (58s) - Frequency change
- `event-4.wav` - 3:12 duration (192s) - Runway incursion

These are silent WAV files generated using the `generate-mock-audio.js` script to prevent 404 errors during development.

## Development Commands

```bash
# Install dependencies
npm install

# Generate mock audio files (if needed)
node generate-mock-audio.js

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

## Initial Setup

1. **Clone and install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   # Edit .env.local and add your Mapbox token
   ```

3. **Generate mock audio files (already included):**
   ```bash
   node generate-mock-audio.js
   ```

4. **Start development server:**
   ```bash
   npm run dev
   ```

5. **Access the application:**
   - Navigate to http://localhost:3000
   - Login with mock credentials:
     - Email: `admin@oraan.com` or `operator@oraan.com` or `viewer@oraan.com`
     - Password: `password123`

## Implementation Notes

### Map Integration
- Uses Mapbox GL JS v3.x
- Requires NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN environment variable
- Dark theme (`mapbox://styles/mapbox/dark-v11`) matches app design
- Markers use app's color scheme (green primary, red/orange/blue for priorities)
- Component gracefully handles missing API token with helpful setup message
- Map container must have explicit height (uses flex-1 to fill available space)

### Audio Handling
- Backend serves WAV files from `public/mock-audio/`
- Use HTML5 `<audio>` element
- No streaming required - files are fully loaded
- Sync transcript highlighting with `audio.currentTime`
- Mock audio files are silent WAV files for development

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