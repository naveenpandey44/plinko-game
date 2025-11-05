import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { generateCombinedSeed } from '@/lib/crypto'
import { runPlinkoEngine, calculatePayout } from '@/lib/engine'

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const { clientSeed, betCents, dropColumn } = await request.json()

    if (!clientSeed || typeof betCents !== 'number' || typeof dropColumn !== 'number') {
      return NextResponse.json({ error: 'Invalid input' }, { status: 400 })
    }

    if (dropColumn < 0 || dropColumn > 12) {
      return NextResponse.json({ error: 'dropColumn must be 0-12' }, { status: 400 })
    }

    const round = await prisma.round.findUnique({
      where: { id },
    })

    if (!round || round.status !== 'CREATED') {
      return NextResponse.json({ error: 'Invalid round' }, { status: 400 })
    }

    const combinedSeed = generateCombinedSeed(round.serverSeed!, clientSeed, round.nonce)
    const result = runPlinkoEngine(combinedSeed, dropColumn)
    const payoutMultiplier = calculatePayout(result.binIndex)

    await prisma.round.update({
      where: { id },
      data: {
        status: 'STARTED',
        clientSeed,
        combinedSeed,
        pegMapHash: result.pegMapHash,
        dropColumn,
        binIndex: result.binIndex,
        payoutMultiplier,
        betCents,
        pathJson: JSON.stringify(result.path),
      },
    })

    return NextResponse.json({
      roundId: round.id,
      pegMapHash: result.pegMapHash,
      rows: 12,
      path: result.path,
      binIndex: result.binIndex,
      payoutMultiplier,
    })
  } catch (error) {
    console.error('Start error:', error)
    return NextResponse.json({ error: 'Failed to start round' }, { status: 500 })
  }
}
