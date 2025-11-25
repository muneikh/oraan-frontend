import { NextResponse } from 'next/server'
import { mockTranscripts } from '@/lib/mock-data'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const transcript = mockTranscripts[id]

  if (!transcript) {
    return NextResponse.json(
      { error: 'Transcript not found' },
      { status: 404 }
    )
  }

  return NextResponse.json(transcript)
}
