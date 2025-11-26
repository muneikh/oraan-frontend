'use client'

import { useEffect, useRef, useState } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'
import { mockEvents } from '@/lib/mock-data'

// Airport coordinates (JFK International Airport)
const DEFAULT_CENTER: [number, number] = [-73.7781, 40.6413]
const DEFAULT_ZOOM = 11

export default function Map() {
  const mapContainer = useRef<HTMLDivElement>(null)
  const map = useRef<mapboxgl.Map | null>(null)
  const [mapError, setMapError] = useState<string | null>(null)

  useEffect(() => {
    // Check if Mapbox token is available
    const accessToken = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN

    if (!accessToken) {
      setMapError('Mapbox access token is not configured. Please add NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN to your .env.local file.')
      return
    }

    if (map.current) return // Initialize map only once

    // Set the access token
    mapboxgl.accessToken = accessToken

    try {
      // Initialize the map
      map.current = new mapboxgl.Map({
        container: mapContainer.current!,
        style: 'mapbox://styles/mapbox/dark-v11', // Dark theme to match app
        center: DEFAULT_CENTER,
        zoom: DEFAULT_ZOOM,
        attributionControl: true,
      })

      // Add navigation controls (zoom, rotate)
      map.current.addControl(new mapboxgl.NavigationControl(), 'top-right')

      // Add markers for events when map loads
      map.current.on('load', () => {
        // Add a marker for the airport center
        new mapboxgl.Marker({ color: '#16a34a' })
          .setLngLat(DEFAULT_CENTER)
          .setPopup(
            new mapboxgl.Popup({ offset: 25 }).setHTML(
              '<h3 style="font-weight: bold; margin-bottom: 4px;">JFK International Airport</h3><p style="margin: 0; font-size: 12px;">Monitoring active events</p>'
            )
          )
          .addTo(map.current!)

        // Add event markers (example positions around the airport)
        mockEvents.forEach((event, index) => {
          // Generate positions around the airport for demonstration
          const offsetLng = (Math.random() - 0.5) * 0.1
          const offsetLat = (Math.random() - 0.5) * 0.1
          const position: [number, number] = [
            DEFAULT_CENTER[0] + offsetLng,
            DEFAULT_CENTER[1] + offsetLat
          ]

          // Color based on priority
          const markerColor = event.priority === 'high' ? '#ef4444' :
                             event.priority === 'medium' ? '#f59e0b' :
                             '#3b82f6'

          new mapboxgl.Marker({ color: markerColor, scale: 0.8 })
            .setLngLat(position)
            .setPopup(
              new mapboxgl.Popup({ offset: 25 }).setHTML(
                `<div style="min-width: 200px;">
                  <h4 style="font-weight: bold; margin-bottom: 4px;">${event.callsign}</h4>
                  <p style="margin: 0; font-size: 12px; color: #666;">${event.type.toUpperCase()}</p>
                  <p style="margin: 4px 0 0 0; font-size: 12px;">${event.description}</p>
                  <p style="margin: 4px 0 0 0; font-size: 11px; color: #999;">Duration: ${event.duration}</p>
                </div>`
              )
            )
            .addTo(map.current!)
        })
      })
    } catch (error) {
      console.error('Error initializing map:', error)
      setMapError('Failed to initialize map. Please check your Mapbox configuration.')
    }

    // Cleanup on unmount
    return () => {
      if (map.current) {
        map.current.remove()
        map.current = null
      }
    }
  }, [])

  if (mapError) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-100 dark:bg-gray-900">
        <div className="max-w-md p-6 bg-white dark:bg-gray-800 rounded-lg shadow-lg text-center">
          <div className="mb-4">
            <svg
              className="w-16 h-16 mx-auto text-yellow-500"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            Mapbox Configuration Required
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {mapError}
          </p>
          <div className="bg-gray-50 dark:bg-gray-900 p-4 rounded text-left">
            <p className="text-sm text-gray-700 dark:text-gray-300 mb-2 font-semibold">
              To set up Mapbox:
            </p>
            <ol className="text-sm text-gray-600 dark:text-gray-400 space-y-1 list-decimal list-inside">
              <li>Get a free token at <a href="https://account.mapbox.com/access-tokens/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">mapbox.com</a></li>
              <li>Create a <code className="bg-gray-200 dark:bg-gray-800 px-1 rounded">.env.local</code> file in the project root</li>
              <li>Add: <code className="bg-gray-200 dark:bg-gray-800 px-1 rounded text-xs">NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN=your_token</code></li>
              <li>Restart the development server</li>
            </ol>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 relative">
      <div ref={mapContainer} className="absolute inset-0" />
    </div>
  )
}
