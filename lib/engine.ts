import { sha256 } from './crypto'
import { Xorshift32 } from './prng'

export interface PegMap {
  [row: number]: number[]
}

export interface PathDecision {
  row: number
  pegIndex: number
  bias: number
  rnd: number
  direction: 'L' | 'R'
}

export interface EngineResult {
  pegMap: PegMap
  pegMapHash: string
  path: PathDecision[]
  binIndex: number
}

const ROWS = 12

function generatePegMap(prng: Xorshift32): PegMap {
  const pegMap: PegMap = {}
  for (let r = 0; r < ROWS; r++) {
    pegMap[r] = []
    for (let p = 0; p <= r; p++) {
      const rand = prng.next()
      const leftBias = 0.5 + (rand - 0.5) * 0.2
      pegMap[r].push(parseFloat(leftBias.toFixed(6)))
    }
  }
  return pegMap
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value))
}

export function runPlinkoEngine(
  combinedSeed: string,
  dropColumn: number
): EngineResult {
  const prng = Xorshift32.fromHex(combinedSeed)
  const pegMap = generatePegMap(prng)
  const pegMapHash = sha256(JSON.stringify(pegMap))
  
  const centerColumn = Math.floor(ROWS / 2)
  const adj = (dropColumn - centerColumn) * 0.01
  
  const path: PathDecision[] = []
  let pos = 0
  
  for (let r = 0; r < ROWS; r++) {
    const pegIndex = Math.min(pos, r)
    const leftBias = pegMap[r][pegIndex]
    const biasAdjusted = clamp(leftBias + adj, 0, 1)
    const rnd = prng.next()
    const direction = rnd < biasAdjusted ? 'L' : 'R'
    
    path.push({
      row: r,
      pegIndex,
      bias: parseFloat(biasAdjusted.toFixed(6)),
      rnd: parseFloat(rnd.toFixed(6)),
      direction,
    })
    
    if (direction === 'R') pos++
  }
  
  return { pegMap, pegMapHash, path, binIndex: pos }
}

export function calculatePayout(binIndex: number): number {
  const payoutTable = [16.0, 9.0, 2.0, 1.4, 1.1, 1.0, 0.5, 1.0, 1.1, 1.4, 2.0, 9.0, 16.0]
  return payoutTable[binIndex] || 1.0
}
