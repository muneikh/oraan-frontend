'use client'

import { EventDetails as EventDetailsType } from '@/lib/types'
import { Copy, FileText, PlayCircle, Radio } from 'lucide-react'

interface EventDetailsProps {
  eventDetails: EventDetailsType | null
  isLoading?: boolean
}

const tagColors: Record<string, string> = {
  'EMERGENCY': 'bg-red-500/20 text-red-700 dark:text-red-300',
  'GO-AROUND': 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-300',
  'INCURSION': 'bg-red-500/20 text-red-700 dark:text-red-300',
  'HIGH-PRIORITY': 'bg-orange-500/20 text-orange-700 dark:text-orange-300',
}

export default function EventDetails({ eventDetails, isLoading }: EventDetailsProps) {
  const handleCopyDetails = () => {
    if (!eventDetails) return

    const details = `
Aircraft:
- Callsign: ${eventDetails.aircraft.callsign}
- Registration: ${eventDetails.aircraft.registration}
- Type: ${eventDetails.aircraft.type}
- Operator: ${eventDetails.aircraft.operator}

Event:
- Type: ${eventDetails.event.type}
- Duration: ${eventDetails.event.duration}
- Runway: ${eventDetails.event.runway}
- Status: ${eventDetails.event.status}

Tags: ${eventDetails.tags.join(', ')}
    `.trim()

    navigator.clipboard.writeText(details)
  }

  const handleExportReport = () => {
    if (!eventDetails) return
    console.log('Exporting report for event:', eventDetails.id)
    // TODO: Implement report export functionality
  }

  const handlePlayback = () => {
    if (!eventDetails) return
    console.log('Starting playback for event:', eventDetails.id)
    // TODO: Implement playback functionality
  }

  const handleDispatch = () => {
    if (!eventDetails) return
    console.log('Dispatching event:', eventDetails.id)
    // TODO: Implement dispatch functionality
  }

  if (isLoading) {
    return (
      <div className="col-span-1 bg-gray-50 dark:bg-gray-800 p-6 rounded-lg flex flex-col">
        <h2 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">Event Details</h2>
        <div className="flex items-center justify-center h-full">
          <p className="text-gray-500 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    )
  }

  if (!eventDetails) {
    return (
      <div className="col-span-1 bg-gray-50 dark:bg-gray-800 p-6 rounded-lg flex flex-col">
        <h2 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">Event Details</h2>
        <div className="flex items-center justify-center h-full">
          <p className="text-gray-500 dark:text-gray-400">Select an event to view details</p>
        </div>
      </div>
    )
  }

  return (
    <div className="col-span-1 bg-gray-50 dark:bg-gray-800 p-6 rounded-lg flex flex-col">
      <h2 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">Event Details</h2>

      {/* Aircraft Information */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Aircraft</h3>
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          <span className="text-gray-500 dark:text-gray-400">Callsign:</span>
          <span className="text-gray-800 dark:text-gray-200 font-medium">{eventDetails.aircraft.callsign}</span>

          <span className="text-gray-500 dark:text-gray-400">Registration:</span>
          <span className="text-gray-800 dark:text-gray-200 font-medium">{eventDetails.aircraft.registration}</span>

          <span className="text-gray-500 dark:text-gray-400">Type:</span>
          <span className="text-gray-800 dark:text-gray-200 font-medium">{eventDetails.aircraft.type}</span>

          <span className="text-gray-500 dark:text-gray-400">Operator:</span>
          <span className="text-gray-800 dark:text-gray-200 font-medium">{eventDetails.aircraft.operator}</span>
        </div>
      </div>

      {/* Event Information */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Event</h3>
        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
          <span className="text-gray-500 dark:text-gray-400">Type:</span>
          <span className="text-gray-800 dark:text-gray-200 font-medium">{eventDetails.event.type}</span>

          <span className="text-gray-500 dark:text-gray-400">Duration:</span>
          <span className="text-gray-800 dark:text-gray-200 font-medium">{eventDetails.event.duration}</span>

          <span className="text-gray-500 dark:text-gray-400">Runway:</span>
          <span className="text-gray-800 dark:text-gray-200 font-medium">{eventDetails.event.runway}</span>

          <span className="text-gray-500 dark:text-gray-400">Status:</span>
          <span className={`font-medium ${
            eventDetails.event.status.toLowerCase() === 'resolved'
              ? 'text-green-500 dark:text-green-400'
              : 'text-yellow-500 dark:text-yellow-400'
          }`}>
            {eventDetails.event.status}
          </span>
        </div>
      </div>

      {/* Tags */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Tags</h3>
        <div className="flex flex-wrap gap-2">
          {eventDetails.tags.map((tag, index) => (
            <span
              key={index}
              className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                tagColors[tag] || 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-auto">
        <h3 className="text-lg font-semibold mb-3 text-gray-900 dark:text-white">Actions</h3>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handleCopyDetails}
            className="flex items-center justify-center gap-2 w-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-semibold py-2 px-4 rounded-lg text-sm transition"
          >
            <Copy className="w-4 h-4" />
            Copy Details
          </button>

          <button
            onClick={handleExportReport}
            className="flex items-center justify-center gap-2 w-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-semibold py-2 px-4 rounded-lg text-sm transition"
          >
            <FileText className="w-4 h-4" />
            Export Report
          </button>

          <button
            onClick={handlePlayback}
            className="flex items-center justify-center gap-2 w-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 font-semibold py-2 px-4 rounded-lg text-sm col-span-2 transition"
          >
            <PlayCircle className="w-4 h-4" />
            Playback
          </button>

          <button
            onClick={handleDispatch}
            className="flex items-center justify-center gap-2 w-full bg-primary hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg text-sm col-span-2 transition"
          >
            <Radio className="w-4 h-4" />
            Dispatch
          </button>
        </div>
      </div>
    </div>
  )
}
