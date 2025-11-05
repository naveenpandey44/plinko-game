'use client'

import { useEffect, useRef, useState } from 'react'

interface PathDecision {
  row: number
  pegIndex: number
  bias: number
  rnd: number
  direction: 'L' | 'R'
}

interface PlinkoProps {
  path: PathDecision[]
  onComplete?: () => void
  dropColumn: number
}

export default function PlinkoBoard({ path, onComplete, dropColumn }: PlinkoProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isAnimating, setIsAnimating] = useState(false)

  const config = {
    rows: 12,
    pegRadius: 2,           // Smaller pegs
    ballRadius: 6,          // Smaller ball
    horizontalSpacing: 28,  // Tighter
    verticalSpacing: 32,    // Much tighter (was 48)
  }

  useEffect(() => {
    if (path.length === 0) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    setIsAnimating(true)

    const totalWidth = (config.rows + 2) * config.horizontalSpacing
    const totalHeight = (config.rows + 2.5) * config.verticalSpacing  // Reduced

    canvas.width = totalWidth
    canvas.height = totalHeight

    function drawPegs() {
      if (!ctx) return
      ctx.fillStyle = '#64748b'
      ctx.shadowColor = 'rgba(100, 116, 139, 0.4)'
      ctx.shadowBlur = 2
      
      for (let r = 0; r < config.rows; r++) {
        for (let p = 0; p <= r; p++) {
          const x = totalWidth / 2 + (p - r / 2) * config.horizontalSpacing
          const y = config.verticalSpacing * 0.8 + r * config.verticalSpacing
          ctx.beginPath()
          ctx.arc(x, y, config.pegRadius, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      ctx.shadowBlur = 0
    }

    function drawBins() {
      if (!ctx) return
      ctx.strokeStyle = '#475569'
      ctx.lineWidth = 1.5

      for (let b = 0; b <= config.rows; b++) {
        const x = totalWidth / 2 + (b - config.rows / 2) * config.horizontalSpacing
        const y = totalHeight - 2 * config.verticalSpacing

        ctx.strokeRect(
          x - config.horizontalSpacing / 2,
          y,
          config.horizontalSpacing,
          config.verticalSpacing * 0.8  // Shorter bins
        )

        ctx.fillStyle = '#94a3b8'
        ctx.font = '10px monospace'
        ctx.textAlign = 'center'
        ctx.fillText(b.toString(), x, y + config.verticalSpacing * 0.5)
      }
    }

    async function animateBall() {
      if (!ctx) return
      let pos = 0

      for (const decision of path) {
        const pegX = totalWidth / 2 + (decision.pegIndex - decision.row / 2) * config.horizontalSpacing
        const pegY = config.verticalSpacing * 0.8 + decision.row * config.verticalSpacing

        const targetX = pegX + (decision.direction === 'L' ? -config.horizontalSpacing / 2 : config.horizontalSpacing / 2)
        const targetY = pegY + config.verticalSpacing / 2

        ctx.clearRect(0, 0, totalWidth, totalHeight)
        drawPegs()
        drawBins()

        ctx.fillStyle = '#3b82f6'
        ctx.shadowColor = 'rgba(59, 130, 246, 0.8)'
        ctx.shadowBlur = 8
        ctx.beginPath()
        ctx.arc(targetX, targetY, config.ballRadius, 0, Math.PI * 2)
        ctx.fill()
        ctx.shadowBlur = 0

        await new Promise((resolve) => setTimeout(resolve, 200))  // Faster

        if (decision.direction === 'R') pos++
      }

      const finalX = totalWidth / 2 + (pos - config.rows / 2) * config.horizontalSpacing
      const finalY = totalHeight - 1.6 * config.verticalSpacing

      ctx.clearRect(0, 0, totalWidth, totalHeight)
      drawPegs()
      drawBins()

      ctx.fillStyle = '#22c55e'
      ctx.shadowColor = 'rgba(34, 197, 94, 0.8)'
      ctx.shadowBlur = 12
      ctx.beginPath()
      ctx.arc(finalX, finalY, config.ballRadius, 0, Math.PI * 2)
      ctx.fill()
      ctx.shadowBlur = 0

      setIsAnimating(false)
      if (onComplete) onComplete()
    }

    drawPegs()
    drawBins()
    animateBall()
  }, [path, dropColumn])

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      padding: '8px',
      background: 'rgba(15, 23, 42, 0.5)',
      borderRadius: '12px'
    }}>
      <canvas
        ref={canvasRef}
        style={{
          maxWidth: '100%',
          height: 'auto',
          borderRadius: '8px',
          background: '#0f172a',
          border: '1px solid rgba(71, 85, 105, 0.3)'
        }}
      />
    </div>
  )
}
