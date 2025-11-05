import crypto from 'crypto'

export function sha256(input: string): string {
  return crypto.createHash('sha256').update(input, 'utf8').digest('hex')
}

export function randomHex(bytes: number = 32): string {
  return crypto.randomBytes(bytes).toString('hex')
}

export function generateCommit(serverSeed: string, nonce: string): string {
  return sha256(`${serverSeed}:${nonce}`)
}

export function generateCombinedSeed(
  serverSeed: string,
  clientSeed: string,
  nonce: string
): string {
  return sha256(`${serverSeed}:${clientSeed}:${nonce}`)
}
