import { NextResponse } from 'next/server'
import { mockEventDetails } from '@/lib/mock-data'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const eventDetails = mockEventDetails[id]

  if (!eventDetails) {
    return NextResponse.json(
      { error: 'Event not found' },
      { status: 404 }
    )
  }

  return NextResponse.json(eventDetails)
}
