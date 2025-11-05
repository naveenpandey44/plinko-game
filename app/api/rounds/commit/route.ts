import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { randomHex, generateCommit } from '@/lib/crypto'

export async function POST() {
  try {
    const serverSeed = randomHex(32)
    const nonce = Math.floor(Math.random() * 1000000).toString()
    const commitHex = generateCommit(serverSeed, nonce)

    const round = await prisma.round.create({
      data: {
        status: 'CREATED',
        nonce,
        commitHex,
        serverSeed,
      },
    })

    return NextResponse.json({
      roundId: round.id,
      commitHex: round.commitHex,
      nonce: round.nonce,
    })
  } catch (error) {
    console.error('Commit error:', error)
    return NextResponse.json({ error: 'Failed to create round' }, { status: 500 })
  }
}
