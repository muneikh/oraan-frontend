# ORAAN - Airport Operations Dashboard

A Next.js application for monitoring and reviewing airport radio communications, events, and incidents.

## Current Status

**Phase 1 (Foundation) and Phase 2 (Authentication) - COMPLETE**

- Next.js 15 project setup with TypeScript
- Tailwind CSS configuration with design tokens
- Complete project structure
- TypeScript types and interfaces
- Mock data for 4 events (Emergency, Go-Around, Frequency Change, Runway Incursion)
- Mock authentication API
- Auth middleware for route protection
- Login page with form validation
- API client utilities

## Getting Started

### Installation

```bash
npm install
```

### Development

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

## Project Structure

```
oraan-frontend/
├── app/
│   ├── (auth)/
│   │   └── login/              # Login page
│   ├── (dashboard)/            # Protected dashboard routes
│   ├── api/mock/               # Mock API endpoints
│   ├── layout.tsx              # Root layout with Inter font
│   └── globals.css             # Tailwind styles
├── components/
│   └── auth/
│       └── LoginForm.tsx       # Login form component
├── lib/
│   ├── types.ts                # TypeScript interfaces
│   ├── mock-data.ts            # Mock data (4 events)
│   ├── auth.ts                 # Client-side auth utilities
│   └── api.ts                  # API client
└── middleware.ts               # Auth middleware
```

## Features Implemented

### Authentication
- Login page with form validation (react-hook-form + zod)
- Mock authentication API
- Token-based authentication (cookie-based)
- Protected routes via middleware
- Auto-redirect logic

### Mock Data
- 4 events with complete details:
  1. Emergency Landing (UAL1234)
  2. Go-Around (AAL567)
  3. Frequency Change (DAL890)
  4. Runway Incursion (SWA123)
- Event transcripts with timestamps
- Aircraft information
- User accounts (admin, operator, viewer)

## Next Steps - Phase 3 (Dashboard Components)

The following components need to be implemented:

1. **Sidebar Component** (`components/Sidebar.tsx`)
   - Icon-based vertical navigation
   - Navigation items: Dashboard, Analytics, History, Leaderboard
   - Settings at bottom
   - Active route highlighting

2. **EventsList Component** (`components/EventsList.tsx`)
   - Display list of events with priority indicators
   - Event cards with callsign, description, date, duration
   - Selection/active state highlighting
   - Event count display

3. **AudioPlayer Component** (`components/AudioPlayer.tsx`)
   - WAV file playback controls
   - Play/Pause, Skip backward 10s, Skip forward 10s
   - Progress bar with time display
   - Load audio from mock URLs

4. **Transcription Component** (`components/Transcription.tsx`)
   - Timestamped radio messages
   - Speaker identification (Tower vs Aircraft)
   - Color coding (Tower blue, Aircraft green)
   - Auto-highlight based on audio timestamp
   - Scrollable container

5. **EventDetails Component** (`components/EventDetails.tsx`)
   - Aircraft information display
   - Event metadata
   - Color-coded tags
   - Action buttons (Copy, Export, Playback, Dispatch)

6. **Dashboard Layout** (`app/(dashboard)/layout.tsx`)
   - Integrate Sidebar
   - Main content area layout

7. **Dashboard Page** (`app/(dashboard)/page.tsx`)
   - Three-column layout
   - Event selection state management
   - Integrate all components

## Design System

- **Primary Color**: #16a34a (green-600)
- **Background**: #f3f4f6 (gray-100)
- **Dark Background**: #111827 (gray-900)
- **Border Radius**: 8px
- **Font**: Inter sans-serif
- **Icons**: lucide-react

## Technology Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- lucide-react (icons)
- react-hook-form + zod (forms)
- next/font with Inter

## API Endpoints

### Implemented
- `POST /api/mock/auth` - Login authentication
- `GET /api/mock/events` - List all events

### To Be Implemented
- `GET /api/events/{id}` - Get event details
- `GET /api/events/{id}/transcript` - Get event transcript
- `GET /api/events/{id}/audio` - Get audio file URL
- `POST /api/events/{id}/dispatch` - Dispatch event
- `GET /api/events/{id}/export` - Export report

## Notes

- Authentication uses mock tokens (not JWT) for development
- All routes under `/dashboard` are protected
- Middleware handles automatic redirects
- Server Components used where possible
- Client Components only for interactive features
