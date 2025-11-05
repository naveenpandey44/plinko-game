export class Xorshift32 {
  private state: number

  constructor(seed: number) {
    this.state = seed >>> 0
    if (this.state === 0) this.state = 1
  }

  next(): number {
    let x = this.state
    x ^= x << 13
    x ^= x >>> 17
    x ^= x << 5
    this.state = x >>> 0
    return (x >>> 0) / 0x100000000
  }

  static fromHex(hexSeed: string): Xorshift32 {
    const first8Chars = hexSeed.slice(0, 8)
    const seed = parseInt(first8Chars, 16)
    return new Xorshift32(seed)
  }
}
