'use client'

import { useState, useEffect } from 'react'
import { EventDetails as EventDetailsType, TranscriptMessage } from '@/lib/types'
import { mockEvents } from '@/lib/mock-data'
import EventsList from '@/components/EventsList'
import AudioPlayer from '@/components/AudioPlayer'
import Transcription from '@/components/Transcription'
import EventDetails from '@/components/EventDetails'

export default function DashboardPage() {
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null)
  const [eventDetails, setEventDetails] = useState<EventDetailsType | null>(null)
  const [transcript, setTranscript] = useState<TranscriptMessage[]>([])
  const [currentTime, setCurrentTime] = useState(0)
  const [isLoadingDetails, setIsLoadingDetails] = useState(false)
  const [isLoadingTranscript, setIsLoadingTranscript] = useState(false)

  useEffect(() => {
    if (!selectedEventId) {
      setEventDetails(null)
      setTranscript([])
      setCurrentTime(0)
      return
    }

    // Fetch event details
    const fetchEventDetails = async () => {
      setIsLoadingDetails(true)
      try {
        const response = await fetch(`/api/mock/events/${selectedEventId}`)
        if (response.ok) {
          const data = await response.json()
          setEventDetails(data)
        }
      } catch (error) {
        console.error('Failed to fetch event details:', error)
      } finally {
        setIsLoadingDetails(false)
      }
    }

    // Fetch transcript
    const fetchTranscript = async () => {
      setIsLoadingTranscript(true)
      try {
        const response = await fetch(`/api/mock/events/${selectedEventId}/transcript`)
        if (response.ok) {
          const data = await response.json()
          setTranscript(data)
        }
      } catch (error) {
        console.error('Failed to fetch transcript:', error)
      } finally {
        setIsLoadingTranscript(false)
      }
    }

    fetchEventDetails()
    fetchTranscript()
  }, [selectedEventId])

  const handleTimeUpdate = (time: number) => {
    setCurrentTime(time)
  }

  return (
    <main className="flex-1 p-6 grid grid-cols-4 grid-rows-1 gap-6 overflow-hidden">
      {/* Column 1: Events List */}
      <EventsList
        events={mockEvents}
        selectedEventId={selectedEventId}
        onSelectEvent={setSelectedEventId}
      />

      {/* Columns 2-3: Audio Player + Transcription */}
      <div className="col-span-2 flex flex-col gap-6 overflow-hidden">
        {/* Audio Player */}
        <AudioPlayer
          audioUrl={eventDetails?.audioUrl || null}
          onTimeUpdate={handleTimeUpdate}
        />

        {/* Transcription */}
        <Transcription
          messages={transcript}
          currentTime={currentTime}
          isLoading={isLoadingTranscript}
        />
      </div>

      {/* Column 4: Event Details */}
      <EventDetails
        eventDetails={eventDetails}
        isLoading={isLoadingDetails}
      />
    </main>
  )
}
