# ORAAN - Airport Operations Dashboard

A Next.js application for monitoring and reviewing airport radio communications, events, and incidents. Features a Mapbox-powered dashboard for real-time event visualization and a comprehensive history view for detailed event analysis.

## Current Status

**Phase 1-3 - COMPLETE**

- Next.js 15 project setup with TypeScript
- Tailwind CSS configuration with design tokens
- Complete project structure with map-based dashboard
- TypeScript types and interfaces
- Mock data for 4 events (Emergency, Go-Around, Frequency Change, Runway Incursion)
- Mock authentication API with route protection
- Login page with form validation
- Mapbox GL JS integration for event visualization
- Full event history interface with audio playback and transcripts
- Mock audio files for development

## Getting Started

### 1. Installation

```bash
npm install
```

### 2. Environment Setup

The application requires a Mapbox access token for the map visualization:

1. Get a free Mapbox token at [https://account.mapbox.com/access-tokens/](https://account.mapbox.com/access-tokens/)
2. Copy the example environment file:
   ```bash
   cp .env.example .env.local
   ```
3. Edit `.env.local` and add your Mapbox token:
   ```
   NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN=your_actual_token_here
   ```

**Note:** The application will work without the token, but the map will show a setup message instead.

### 3. Generate Mock Audio Files (Optional)

Mock audio files are already included in the repository, but you can regenerate them if needed:

```bash
node generate-mock-audio.js
```

This creates silent WAV files in `public/mock-audio/` to prevent 404 errors.

### 4. Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

### Type Checking

```bash
npm run type-check
```

## Demo Credentials

Use any of these credentials to log in:

- **Admin**: admin@oraan.com / password123
- **Operator**: operator@oraan.com / password123
- **Viewer**: viewer@oraan.com / password123

## Application Routes

- **`/`** - Main dashboard with Mapbox map showing event locations
- **`/history`** - Historical events interface with audio playback and transcripts
- **`/login`** - Authentication page

All routes except `/login` are protected and require authentication.

## Project Structure

```
oraan-frontend/
├── app/
│   ├── (auth)/
│   │   └── login/              # Login page
│   ├── (dashboard)/            # Protected dashboard routes
│   │   ├── page.tsx            # Map-based dashboard
│   │   └── history/
│   │       └── page.tsx        # Events history with audio & transcripts
│   ├── api/mock/               # Mock API endpoints
│   ├── layout.tsx              # Root layout with Inter font
│   └── globals.css             # Tailwind styles
├── components/
│   ├── auth/
│   │   └── LoginForm.tsx       # Login form component
│   ├── Map.tsx                 # Mapbox GL map component
│   ├── Sidebar.tsx             # Navigation sidebar
│   ├── EventsList.tsx          # Event cards list
│   ├── AudioPlayer.tsx         # Audio playback controls
│   ├── Transcription.tsx       # Radio transcript display
│   └── EventDetails.tsx        # Event metadata display
├── lib/
│   ├── types.ts                # TypeScript interfaces
│   ├── mock-data.ts            # Mock data (4 events)
│   ├── auth.ts                 # Client-side auth utilities
│   └── api.ts                  # API client
├── public/
│   └── mock-audio/             # Mock WAV audio files
│       ├── event-1.wav         # 2:26 duration
│       ├── event-2.wav         # 1:45 duration
│       ├── event-3.wav         # 0:58 duration
│       └── event-4.wav         # 3:12 duration
├── middleware.ts               # Auth middleware
├── .env.example                # Environment variables template
└── generate-mock-audio.js      # Script to generate silent audio files
```

## Features Implemented

### Dashboard (Map View)
- Full-screen Mapbox GL JS map
- Dark theme matching app design
- Centered on JFK International Airport
- Color-coded event markers:
  - Red: High priority
  - Orange: Medium priority
  - Blue: Low priority
- Interactive popups with event details
- Navigation controls (zoom, rotate)
- Graceful handling of missing API token

### History Page
- 4-column layout with event management
- Events list with priority indicators and selection
- Audio player with:
  - Play/Pause controls
  - Skip backward/forward (10 seconds)
  - Progress bar with time display
  - Silent WAV file playback
- Transcription viewer with:
  - Timestamped messages
  - Speaker identification (Tower vs Aircraft)
  - Color coding and highlighting
  - Auto-sync with audio playback
- Event details panel with:
  - Aircraft information
  - Event metadata
  - Color-coded tags
  - Action buttons

### Navigation
- Icon-based sidebar
- Active route highlighting
- Navigation items: Dashboard, History, Analytics, Leaderboard, Settings
- Protected routes with authentication

### Authentication
- Login page with form validation (react-hook-form + zod)
- Mock authentication API
- Token-based authentication (cookie-based)
- Protected routes via middleware
- Auto-redirect logic

### Mock Data
- 4 events with complete details:
  1. Emergency Landing (UAL1234) - High priority
  2. Go-Around (AAL567) - Medium priority
  3. Frequency Change (DAL890) - Low priority
  4. Runway Incursion (SWA123) - High priority
- Complete event transcripts with timestamps
- Aircraft information
- Silent audio files (WAV format)
- User accounts (admin, operator, viewer)

## Design System

- **Primary Color**: #16a34a (green-600)
- **Background**: #f3f4f6 (gray-100)
- **Dark Background**: #111827 (gray-900)
- **Border Radius**: 8px
- **Font**: Inter sans-serif
- **Icons**: lucide-react

## Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Maps**: Mapbox GL JS
- **Icons**: lucide-react
- **Forms**: react-hook-form + zod
- **Fonts**: next/font with Inter
- **Audio**: HTML5 Audio API (WAV format)

## API Endpoints

### Implemented
- `POST /api/mock/auth` - Login authentication
- `GET /api/mock/events` - List all events
- `GET /api/mock/events/{id}` - Get event details
- `GET /api/mock/events/{id}/transcript` - Get event transcript

### Mock Audio Files
- Event audio served from `/mock-audio/event-{id}.wav`
- Silent WAV files for development
- Durations match event metadata

## Testing the Application

### 1. Test Authentication
1. Navigate to `http://localhost:3000`
2. Should redirect to `/login`
3. Login with: `admin@oraan.com` / `password123`
4. Should redirect to dashboard with map

### 2. Test Map Dashboard (/)
1. After login, verify map is displayed
2. If no Mapbox token: Should show setup instructions
3. With Mapbox token:
   - Map should center on JFK Airport
   - Green marker at airport center
   - 4 color-coded event markers around airport
   - Click markers to see event popups
   - Test zoom and pan controls

### 3. Test History Page (/history)
1. Click "History" in sidebar (clock icon)
2. Should show 4-column layout:
   - Left: Events list (4 events)
   - Middle: Audio player + Transcription
   - Right: Event details
3. Click on each event to test:
   - Event selection highlighting
   - Audio file loading (no 404 errors)
   - Transcript display
   - Event details update
4. Test audio player:
   - Play/Pause button
   - Skip backward/forward (10s)
   - Progress bar click to seek
   - Time display updates
5. Test transcript:
   - Messages display with timestamps
   - Color coding (blue for Tower, green for Aircraft)
   - Auto-highlight matches audio time

### 4. Test Navigation
1. Click Dashboard icon - returns to map
2. Click History icon - shows events
3. Both routes should be protected (require login)
4. Active route should be highlighted in sidebar

## Troubleshooting

### Map Not Displaying
- Check that `.env.local` exists with `NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN`
- Restart dev server after adding token
- Clear browser cache if needed
- Check browser console for errors

### Audio 404 Errors
- Verify mock audio files exist in `public/mock-audio/`
- Run `node generate-mock-audio.js` to regenerate
- Check that files have correct names (event-1.wav through event-4.wav)

### Build Errors
- Run `npm run type-check` to identify TypeScript issues
- Ensure all dependencies are installed: `npm install`
- Clear Next.js cache: `rm -rf .next`

## Environment Variables

Required:
```bash
NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN=your_token_here
```

Get your token at: [https://account.mapbox.com/access-tokens/](https://account.mapbox.com/access-tokens/)

## Notes

- Authentication uses mock tokens (not JWT) for development
- All routes except `/login` are protected by middleware
- Server Components used where possible
- Client Components only for interactive features (Map, Audio, etc.)
- Mock audio files are silent for development purposes
