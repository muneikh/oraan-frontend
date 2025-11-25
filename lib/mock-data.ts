import { User, Event, EventDetails, TranscriptMessage } from './types'

// Mock users for authentication
export const mockUsers: User[] = [
  {
    id: '1',
    email: 'admin@oraan.com',
    name: 'Admin User',
    role: 'admin'
  },
  {
    id: '2',
    email: 'operator@oraan.com',
    name: 'Operator User',
    role: 'operator'
  },
  {
    id: '3',
    email: 'viewer@oraan.com',
    name: 'Viewer User',
    role: 'viewer'
  }
]

// Mock password for all users (for development)
export const mockPassword = 'password123'

// Mock events list (4 events from prototype)
export const mockEvents: Event[] = [
  {
    id: '1',
    type: 'emergency',
    priority: 'high',
    callsign: 'UAL1234',
    description: 'Engine fire emergency landing',
    date: '2024-01-15T14:23:00Z',
    duration: '2:26',
    status: 'resolved'
  },
  {
    id: '2',
    type: 'go-around',
    priority: 'medium',
    callsign: 'AAL567',
    description: 'Go-around due to runway obstruction',
    date: '2024-01-15T13:45:00Z',
    duration: '1:45',
    status: 'resolved'
  },
  {
    id: '3',
    type: 'frequency-change',
    priority: 'low',
    callsign: 'DAL890',
    description: 'Frequency change coordination',
    date: '2024-01-15T12:30:00Z',
    duration: '0:58',
    status: 'resolved'
  },
  {
    id: '4',
    type: 'runway-incursion',
    priority: 'high',
    callsign: 'SWA123',
    description: 'Unauthorized runway crossing',
    date: '2024-01-15T11:15:00Z',
    duration: '3:12',
    status: 'active'
  }
]

// Mock event details
export const mockEventDetails: Record<string, EventDetails> = {
  '1': {
    id: '1',
    aircraft: {
      callsign: 'UAL1234',
      registration: 'N12345',
      type: 'Boeing 737-800',
      operator: 'United Airlines'
    },
    event: {
      type: 'Emergency Landing',
      duration: '2:26',
      runway: '28R',
      status: 'Resolved'
    },
    tags: ['EMERGENCY', '28R', '119.1 MHz', 'ENGINE FIRE'],
    audioUrl: '/mock-audio/event-1.wav'
  },
  '2': {
    id: '2',
    aircraft: {
      callsign: 'AAL567',
      registration: 'N67890',
      type: 'Airbus A320',
      operator: 'American Airlines'
    },
    event: {
      type: 'Go-Around',
      duration: '1:45',
      runway: '10L',
      status: 'Resolved'
    },
    tags: ['GO-AROUND', '10L', '119.1 MHz', 'OBSTRUCTION'],
    audioUrl: '/mock-audio/event-2.wav'
  },
  '3': {
    id: '3',
    aircraft: {
      callsign: 'DAL890',
      registration: 'N54321',
      type: 'Boeing 757-200',
      operator: 'Delta Air Lines'
    },
    event: {
      type: 'Frequency Change',
      duration: '0:58',
      runway: 'N/A',
      status: 'Resolved'
    },
    tags: ['FREQ-CHANGE', '119.1 MHz', '121.9 MHz'],
    audioUrl: '/mock-audio/event-3.wav'
  },
  '4': {
    id: '4',
    aircraft: {
      callsign: 'SWA123',
      registration: 'N98765',
      type: 'Boeing 737-700',
      operator: 'Southwest Airlines'
    },
    event: {
      type: 'Runway Incursion',
      duration: '3:12',
      runway: '28R',
      status: 'Active'
    },
    tags: ['INCURSION', '28R', '119.1 MHz', 'HIGH-PRIORITY'],
    audioUrl: '/mock-audio/event-4.wav'
  }
}

// Mock transcripts
export const mockTranscripts: Record<string, TranscriptMessage[]> = {
  '1': [
    {
      timestamp: 0,
      speaker: 'UAL1234',
      message: 'Tower, United 1234, we have an engine fire indication, declaring emergency',
      isTower: false
    },
    {
      timestamp: 8,
      speaker: 'TWR',
      message: 'United 1234, roger, emergency declared. Cleared immediate landing runway 28R, winds 270 at 12',
      isTower: true
    },
    {
      timestamp: 18,
      speaker: 'UAL1234',
      message: 'Cleared immediate landing 28R, United 1234',
      isTower: false
    },
    {
      timestamp: 25,
      speaker: 'TWR',
      message: 'All aircraft, hold short all runways. Emergency aircraft landing runway 28R',
      isTower: true
    },
    {
      timestamp: 35,
      speaker: 'UAL1234',
      message: 'United 1234, fire suppressed, continuing approach',
      isTower: false
    },
    {
      timestamp: 42,
      speaker: 'TWR',
      message: 'United 1234, emergency equipment standing by, cleared to land',
      isTower: true
    }
  ],
  '2': [
    {
      timestamp: 0,
      speaker: 'AAL567',
      message: 'Tower, American 567, going around, vehicle on runway',
      isTower: false
    },
    {
      timestamp: 5,
      speaker: 'TWR',
      message: 'American 567, roger go-around, fly runway heading, climb maintain 3000',
      isTower: true
    },
    {
      timestamp: 12,
      speaker: 'AAL567',
      message: 'Runway heading, 3000, American 567',
      isTower: false
    },
    {
      timestamp: 20,
      speaker: 'TWR',
      message: 'American 567, turn left heading 280, cleared visual approach runway 10L',
      isTower: true
    },
    {
      timestamp: 28,
      speaker: 'AAL567',
      message: 'Left 280, visual 10L, American 567',
      isTower: false
    }
  ],
  '3': [
    {
      timestamp: 0,
      speaker: 'DAL890',
      message: 'Tower, Delta 890, ready for departure',
      isTower: false
    },
    {
      timestamp: 4,
      speaker: 'TWR',
      message: 'Delta 890, contact departure 121.9',
      isTower: true
    },
    {
      timestamp: 8,
      speaker: 'DAL890',
      message: '121.9, Delta 890, good day',
      isTower: false
    }
  ],
  '4': [
    {
      timestamp: 0,
      speaker: 'TWR',
      message: 'Southwest 123, hold short runway 28R, traffic on final',
      isTower: true
    },
    {
      timestamp: 6,
      speaker: 'SWA123',
      message: 'Holding short 28R, Southwest 123',
      isTower: false
    },
    {
      timestamp: 15,
      speaker: 'TWR',
      message: 'Southwest 123, you are crossing the hold short line! Stop immediately!',
      isTower: true
    },
    {
      timestamp: 22,
      speaker: 'SWA123',
      message: 'Sorry Tower, stopping now, Southwest 123',
      isTower: false
    },
    {
      timestamp: 28,
      speaker: 'TWR',
      message: 'United 456 on final, go around, go around! Traffic on runway!',
      isTower: true
    },
    {
      timestamp: 35,
      speaker: 'UAL456',
      message: 'Going around, United 456',
      isTower: false
    },
    {
      timestamp: 42,
      speaker: 'TWR',
      message: 'Southwest 123, taxi clear of runway, contact ground 121.7',
      isTower: true
    },
    {
      timestamp: 50,
      speaker: 'SWA123',
      message: '121.7, Southwest 123',
      isTower: false
    }
  ]
}
