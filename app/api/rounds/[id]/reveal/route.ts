import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const round = await prisma.round.findUnique({
      where: { id },
    })

    if (!round || round.status !== 'STARTED') {
      return NextResponse.json({ error: 'Invalid round' }, { status: 400 })
    }

    await prisma.round.update({
      where: { id },
      data: {
        status: 'REVEALED',
        revealedAt: new Date(),
      },
    })

    return NextResponse.json({
      serverSeed: round.serverSeed,
    })
  } catch (error) {
    console.error('Reveal error:', error)
    return NextResponse.json({ error: 'Failed to reveal round' }, { status: 500 })
  }
}
