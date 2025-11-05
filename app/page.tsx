'use client'

import { useState } from 'react'
import Link from 'next/link'
import PlinkoBoard from '@/components/PlinkoBoard'
import GameControls from '@/components/GameControls'

interface PathDecision {
  row: number
  pegIndex: number
  bias: number
  rnd: number
  direction: 'L' | 'R'
}

export default function Home() {
  const [path, setPath] = useState<PathDecision[]>([])
  const [isPlaying, setIsPlaying] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [roundId, setRoundId] = useState<string>('')

  const handleDrop = async (dropColumn: number, betAmount: number, clientSeed: string) => {
    try {
      setIsPlaying(true)
      setResult(null)
      setPath([])

      const commitRes = await fetch('/api/rounds/commit', { method: 'POST' })
      const commitData = await commitRes.json()
      setRoundId(commitData.roundId)

      const startRes = await fetch(`/api/rounds/${commitData.roundId}/start`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ clientSeed, betCents: betAmount, dropColumn }),
      })
      const startData = await startRes.json()

      setPath(startData.path)
      setResult(startData)

      setTimeout(async () => {
        await fetch(`/api/rounds/${commitData.roundId}/reveal`, { method: 'POST' })
      }, startData.path.length * 100 + 500)
    } catch (error) {
      console.error('Drop error:', error)
      alert('Failed to drop ball')
    } finally {
      setIsPlaying(false)
    }
  }

  return (
    <main style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1e3a8a 0%, #312e81 50%, #1e293b 100%)',
      padding: '16px 12px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '20px' }}>
          <h1 style={{
            fontSize: 'clamp(28px, 5vw, 42px)',
            fontWeight: 'bold',
            background: 'linear-gradient(135deg, #60a5fa 0%, #a78bfa 50%, #f472b6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            margin: 0
          }}>
            🎲 Plinko Lab
          </h1>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '2fr 1fr 1fr',
          gap: '16px',
          alignItems: 'start'
        }}>
          
          {/* COLUMN 1: Plinko Board WITH TITLE */}
          <div style={{
            background: 'rgba(15, 23, 42, 0.6)',
            borderRadius: '16px',
            padding: '16px',
            border: '1px solid rgba(96, 165, 250, 0.2)',
            boxShadow: '0 0 30px rgba(96, 165, 250, 0.1)',
            backdropFilter: 'blur(10px)'
          }}>
            <h2 style={{
              fontSize: '18px',
              fontWeight: '600',
              color: '#60a5fa',
              marginBottom: '12px',
              letterSpacing: '0.3px',
              textAlign: 'center'
            }}>
              🎯 Plinko Board
            </h2>
            <PlinkoBoard path={path} dropColumn={6} />
          </div>

          {/* COLUMN 2: Game Controls */}
          <div style={{
            background: 'rgba(15, 23, 42, 0.7)',
            borderRadius: '12px',
            padding: '20px',
            border: '1px solid rgba(96, 165, 250, 0.2)',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
            backdropFilter: 'blur(10px)'
          }}>
            <h2 style={{
              fontSize: '18px',
              fontWeight: '600',
              color: '#60a5fa',
              marginBottom: '16px',
              letterSpacing: '0.3px'
            }}>
              🎮 Game Controls
            </h2>
            <GameControls onDrop={handleDrop} disabled={isPlaying} />
          </div>

          {/* COLUMN 3: Result */}
          {result && (
            <div style={{
              background: 'rgba(15, 23, 42, 0.7)',
              borderRadius: '12px',
              padding: '20px',
              border: '1px solid rgba(96, 165, 250, 0.2)',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
              backdropFilter: 'blur(10px)'
            }}>
              
              <h2 style={{
                fontSize: '18px',
                fontWeight: '600',
                color: '#60a5fa',
                marginBottom: '16px',
                letterSpacing: '0.3px'
              }}>
                🎉 Result
              </h2>

              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '10px'
              }}>
                
                {/* BIN */}
                <div style={{
                  background: 'rgba(59, 130, 246, 0.15)',
                  borderRadius: '8px',
                  padding: '10px',
                  textAlign: 'center',
                  border: '1px solid rgba(96, 165, 250, 0.2)',
                  minHeight: '60px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center'
                }}>
                  <p style={{ 
                    color: 'rgba(255,255,255,0.5)',
                    fontSize: '11px',
                    marginBottom: '4px',
                    fontWeight: '500'
                  }}>
                    BIN
                  </p>
                  <p style={{
                    fontSize: '24px',
                    fontWeight: 'bold',
                    color: '#60a5fa',
                    margin: 0
                  }}>
                    {result.binIndex}
                  </p>
                </div>

                {/* PAYOUT */}
                <div style={{
                  background: result.payoutMultiplier >= 1 
                    ? 'rgba(34, 197, 94, 0.15)' 
                    : 'rgba(239, 68, 68, 0.15)',
                  borderRadius: '8px',
                  padding: '10px',
                  textAlign: 'center',
                  border: `1px solid ${result.payoutMultiplier >= 1 
                    ? 'rgba(34, 197, 94, 0.3)' 
                    : 'rgba(239, 68, 68, 0.3)'}`,
                  minHeight: '60px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center'
                }}>
                  <p style={{ 
                    color: 'rgba(255,255,255,0.5)',
                    fontSize: '11px',
                    marginBottom: '4px',
                    fontWeight: '500'
                  }}>
                    PAYOUT
                  </p>
                  <p style={{
                    fontSize: '24px',
                    fontWeight: 'bold',
                    color: result.payoutMultiplier >= 1 ? '#22c55e' : '#ef4444',
                    margin: 0
                  }}>
                    {result.payoutMultiplier}x
                  </p>
                </div>

                {/* ROUND ID */}
                <div style={{
                  background: 'rgba(15, 23, 42, 0.5)',
                  borderRadius: '8px',
                  padding: '10px',
                  border: '1px solid rgba(96, 165, 250, 0.1)',
                  minHeight: '60px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center'
                }}>
                  <p style={{ 
                    color: 'rgba(255,255,255,0.5)', 
                    fontSize: '11px',
                    marginBottom: '4px',
                    fontWeight: '500'
                  }}>
                    ROUND ID
                  </p>
                  <p style={{ 
                    color: '#a78bfa',
                    fontFamily: 'monospace',
                    fontSize: '9px',
                    margin: 0,
                    wordBreak: 'break-all',
                    lineHeight: '1.3'
                  }}>
                    {roundId}
                  </p>
                </div>

                {/* Verify Button */}
                <Link
                  href="/verifier"
                  style={{
                    display: 'block',
                    textAlign: 'center',
                    padding: '10px',
                    background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                    color: 'white',
                    textDecoration: 'none',
                    borderRadius: '8px',
                    fontWeight: '600',
                    fontSize: '13px',
                    boxShadow: '0 3px 12px rgba(59, 130, 246, 0.3)'
                  }}
                >
                  ✨ Verify →
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 1024px) {
          main > div > div {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </main>
  )
}
