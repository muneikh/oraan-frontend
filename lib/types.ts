// User (for authentication)
export interface User {
  id: string
  email: string
  name: string
  role: 'admin' | 'operator' | 'viewer'
}

// Event
export interface Event {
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
export interface EventDetails {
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
export interface TranscriptMessage {
  timestamp: number  // seconds from start
  speaker: string    // "TWR" or aircraft callsign
  message: string
  isTower: boolean
}

// API Response types
export interface LoginResponse {
  token: string
  user: User
}

export interface AuthResponse {
  success: boolean
  message?: string
}
