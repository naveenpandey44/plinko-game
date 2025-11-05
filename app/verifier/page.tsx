'use client'

import { useState } from 'react'

export default function VerifierPage() {
  const [serverSeed, setServerSeed] = useState('')
  const [clientSeed, setClientSeed] = useState('')
  const [nonce, setNonce] = useState('')
  const [dropColumn, setDropColumn] = useState('6')
  const [result, setResult] = useState<any>(null)

  const handleVerify = async () => {
    if (!serverSeed || !clientSeed || !nonce) {
      alert('Fill all fields')
      return
    }

    const params = new URLSearchParams({
      serverSeed,
      clientSeed,
      nonce,
      dropColumn,
    })

    const res = await fetch('/api/verify?' + params)
    const data = await res.json()
    setResult(data)
  }

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        
        <h1 style={{ 
          fontSize: 'clamp(32px, 6vw, 42px)', 
          fontWeight: 'bold',
          color: 'white',
          marginBottom: '8px',
          textAlign: 'center'
        }}>
          🎲 Plinko Verifier
        </h1>
        
        <p style={{ 
          color: 'rgba(255,255,255,0.9)', 
          textAlign: 'center',
          fontSize: '15px',
          marginBottom: '30px'
        }}>
          Independently verify any game round
        </p>

        <div style={{ 
          background: 'white', 
          padding: 'clamp(24px, 5vw, 40px)', 
          borderRadius: '16px',
          boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
        }}>
          
          <div style={{ marginBottom: '20px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '600',
              color: '#333',
              fontSize: '14px'
            }}>
              🔐 Server Seed
            </label>
            <input
              type="text"
              value={serverSeed}
              onChange={(e) => setServerSeed(e.target.value)}
              placeholder="Enter server seed"
              style={{ 
                width: '100%', 
                padding: '12px 14px', 
                fontSize: '14px', 
                border: '2px solid #e5e7eb', 
                borderRadius: '8px',
                outline: 'none',
                backgroundColor: '#f9fafb',
                color: '#1f2937',
                fontFamily: 'monospace'
              }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '600',
              color: '#333',
              fontSize: '14px'
            }}>
              👤 Client Seed
            </label>
            <input
              type="text"
              value={clientSeed}
              onChange={(e) => setClientSeed(e.target.value)}
              placeholder="Enter your client seed"
              style={{ 
                width: '100%', 
                padding: '12px 14px', 
                fontSize: '14px', 
                border: '2px solid #e5e7eb', 
                borderRadius: '8px',
                outline: 'none',
                backgroundColor: '#f9fafb',
                color: '#1f2937',
                fontFamily: 'monospace'
              }}
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '600',
              color: '#333',
              fontSize: '14px'
            }}>
              🎯 Nonce
            </label>
            <input
              type="text"
              value={nonce}
              onChange={(e) => setNonce(e.target.value)}
              placeholder="Enter nonce"
              style={{ 
                width: '100%', 
                padding: '12px 14px', 
                fontSize: '14px', 
                border: '2px solid #e5e7eb', 
                borderRadius: '8px',
                outline: 'none',
                backgroundColor: '#f9fafb',
                color: '#1f2937',
                fontFamily: 'monospace'
              }}
            />
          </div>

          <div style={{ marginBottom: '24px' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontWeight: '600',
              color: '#333',
              fontSize: '14px'
            }}>
              📍 Drop Column (0-12)
            </label>
            <input
              type="number"
              min="0"
              max="12"
              value={dropColumn}
              onChange={(e) => setDropColumn(e.target.value)}
              style={{ 
                width: '100%', 
                padding: '12px 14px', 
                fontSize: '16px', 
                border: '2px solid #e5e7eb', 
                borderRadius: '8px',
                outline: 'none',
                backgroundColor: '#f9fafb',
                color: '#1f2937',
                fontWeight: 'bold'
              }}
            />
          </div>

          <button
            onClick={handleVerify}
            style={{ 
              width: '100%', 
              padding: '14px', 
              fontSize: '16px',
              fontWeight: '600',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white', 
              border: 'none', 
              borderRadius: '10px',
              cursor: 'pointer',
              transition: 'transform 0.2s',
              boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
            }}
            onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.98)'}
            onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            ✨ Verify Round
          </button>
        </div>

        {result && (
          <div style={{ 
            marginTop: '24px', 
            background: 'white', 
            padding: 'clamp(20px, 4vw, 30px)', 
            borderRadius: '16px',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
          }}>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '10px',
              marginBottom: '20px',
              paddingBottom: '12px',
              borderBottom: '2px solid #f3f4f6'
            }}>
              <span style={{ fontSize: '28px' }}>✅</span>
              <h3 style={{ fontSize: '22px', fontWeight: 'bold', color: '#10b981', margin: 0 }}>
                Verified!
              </h3>
            </div>
            
            <div style={{ marginBottom: '16px' }}>
              <p style={{ fontSize: '12px', fontWeight: '600', color: '#6b7280', marginBottom: '6px' }}>
                COMMIT HASH
              </p>
              <div style={{ 
                fontSize: '11px', 
                fontFamily: 'monospace',
                background: '#f9fafb', 
                padding: '10px', 
                borderRadius: '6px',
                border: '1px solid #e5e7eb',
                wordBreak: 'break-all',
                color: '#374151',
                lineHeight: '1.5'
              }}>
                {result.commitHex}
              </div>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <p style={{ fontSize: '12px', fontWeight: '600', color: '#6b7280', marginBottom: '6px' }}>
                COMBINED SEED
              </p>
              <div style={{ 
                fontSize: '11px', 
                fontFamily: 'monospace',
                background: '#f9fafb', 
                padding: '10px', 
                borderRadius: '6px',
                border: '1px solid #e5e7eb',
                wordBreak: 'break-all',
                color: '#374151',
                lineHeight: '1.5'
              }}>
                {result.combinedSeed}
              </div>
            </div>

            <div style={{ 
              textAlign: 'center',
              padding: '20px',
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '10px',
              marginTop: '16px'
            }}>
              <p style={{ 
                fontSize: '13px', 
                fontWeight: '600', 
                color: 'rgba(255,255,255,0.9)',
                marginBottom: '6px',
                letterSpacing: '1px'
              }}>
                FINAL BIN INDEX
              </p>
              <p style={{ 
                fontSize: '48px', 
                fontWeight: 'bold', 
                color: 'white',
                margin: 0,
                textShadow: '0 2px 10px rgba(0,0,0,0.2)'
              }}>
                {result.binIndex}
              </p>
            </div>
          </div>
        )}

        <div style={{ marginTop: '24px', textAlign: 'center' }}>
          <a 
            href="/" 
            style={{ 
              color: 'white', 
              textDecoration: 'none',
              fontSize: '15px',
              fontWeight: '500',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '10px 20px',
              background: 'rgba(255,255,255,0.2)',
              borderRadius: '8px',
              transition: 'background 0.3s'
            }}
          >
            ← Back to Game
          </a>
        </div>
      </div>
    </div>
  )
}
