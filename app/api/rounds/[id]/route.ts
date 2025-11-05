import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const round = await prisma.round.findUnique({
      where: { id },
    })

    if (!round) {
      return NextResponse.json({ error: 'Round not found' }, { status: 404 })
    }

    return NextResponse.json({
      ...round,
      serverSeed: round.status === 'REVEALED' ? round.serverSeed : null,
    })
  } catch (error) {
    console.error('Get round error:', error)
    return NextResponse.json({ error: 'Failed to fetch round' }, { status: 500 })
  }
}
