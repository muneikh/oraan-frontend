'use client'

import { Event } from '@/lib/types'
import { CheckCircle } from 'lucide-react'

interface EventsListProps {
  events: Event[]
  selectedEventId: string | null
  onSelectEvent: (eventId: string) => void
}

const priorityColors = {
  high: 'bg-red-500',
  medium: 'bg-yellow-500',
  low: 'bg-blue-500',
}

const typeLabels = {
  'emergency': 'Emergency',
  'go-around': 'Go-Around',
  'frequency-change': 'Frequency Change',
  'runway-incursion': 'Runway Incursion',
}

export default function EventsList({ events, selectedEventId, onSelectEvent }: EventsListProps) {
  return (
    <div className="col-span-1 bg-gray-50 dark:bg-gray-800 p-6 rounded-lg flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Events</h2>
        <span className="text-sm text-gray-500 dark:text-gray-400">{events.length} found</span>
      </div>

      <div className="space-y-4">
        {events.map((event) => {
          const isSelected = event.id === selectedEventId
          const isResolved = event.status === 'resolved'

          return (
            <div
              key={event.id}
              onClick={() => onSelectEvent(event.id)}
              className={`p-4 rounded-lg cursor-pointer transition ${
                isSelected
                  ? 'bg-primary/20 dark:bg-primary/20 border border-primary'
                  : 'bg-white dark:bg-gray-900/50 hover:bg-gray-100 dark:hover:bg-gray-900'
              }`}
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <span className={`h-2.5 w-2.5 rounded-full ${priorityColors[event.priority]}`}></span>
                    <h3 className="font-semibold text-gray-900 dark:text-white flex items-center">
                      {typeLabels[event.type]}
                      {isResolved && (
                        <CheckCircle className="text-primary text-sm ml-1 w-4 h-4" />
                      )}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                    {event.callsign} - {event.description}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {new Date(event.date).toLocaleDateString()}
                  </p>
                </div>
                <span className="text-sm text-gray-500 dark:text-gray-400 ml-2">
                  {event.duration}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
