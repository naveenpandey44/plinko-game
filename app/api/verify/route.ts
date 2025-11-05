import { NextResponse } from 'next/server'
import { generateCommit, generateCombinedSeed } from '@/lib/crypto'
import { runPlinkoEngine } from '@/lib/engine'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const serverSeed = searchParams.get('serverSeed')
    const clientSeed = searchParams.get('clientSeed')
    const nonce = searchParams.get('nonce')
    const dropColumn = searchParams.get('dropColumn')

    if (!serverSeed || !clientSeed || !nonce || !dropColumn) {
      return NextResponse.json({ error: 'Missing parameters' }, { status: 400 })
    }

    const dropCol = parseInt(dropColumn)
    if (isNaN(dropCol) || dropCol < 0 || dropCol > 12) {
      return NextResponse.json({ error: 'Invalid dropColumn' }, { status: 400 })
    }

    const commitHex = generateCommit(serverSeed, nonce)
    const combinedSeed = generateCombinedSeed(serverSeed, clientSeed, nonce)
    const result = runPlinkoEngine(combinedSeed, dropCol)

    return NextResponse.json({
      commitHex,
      combinedSeed,
      pegMapHash: result.pegMapHash,
      binIndex: result.binIndex,
      path: result.path,
    })
  } catch (error) {
    console.error('Verify error:', error)
    return NextResponse.json({ error: 'Verification failed' }, { status: 500 })
  }
}
