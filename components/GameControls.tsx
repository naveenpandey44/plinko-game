'use client'

import { useState } from 'react'

interface GameControlsProps {
  onDrop: (dropColumn: number, betAmount: number, clientSeed: string) => void
  disabled: boolean
}

export default function GameControls({ onDrop, disabled }: GameControlsProps) {
  const [dropColumn, setDropColumn] = useState(6)
  const [betAmount, setBetAmount] = useState(100)
  const [clientSeed, setClientSeed] = useState(Math.random().toString(36).substring(7))

  const handleDrop = () => {
    if (dropColumn < 0 || dropColumn > 12) {
      alert('Drop column must be between 0 and 12')
      return
    }
    if (betAmount <= 0) {
      alert('Bet amount must be greater than 0')
      return
    }
    onDrop(dropColumn, betAmount, clientSeed)
  }

  return (
    <div className="card p-6 space-y-4 bg-white dark:bg-gray-800 rounded-lg shadow-md">
      <h2 className="text-xl font-semibold">Game Controls</h2>

      <div>
        <label htmlFor="dropColumn" className="block text-sm font-medium mb-2">
          Drop Column (0-12)
        </label>
        <input
          id="dropColumn"
          type="number"
          min="0"
          max="12"
          value={dropColumn}
          onChange={(e) => setDropColumn(parseInt(e.target.value))}
          className="w-full px-3 py-2 border rounded-md"
          disabled={disabled}
        />
      </div>

      <div>
        <label htmlFor="betAmount" className="block text-sm font-medium mb-2">
          Bet Amount (cents)
        </label>
        <input
          id="betAmount"
          type="number"
          min="1"
          value={betAmount}
          onChange={(e) => setBetAmount(parseInt(e.target.value))}
          className="w-full px-3 py-2 border rounded-md"
          disabled={disabled}
        />
      </div>

      <div>
        <label htmlFor="clientSeed" className="block text-sm font-medium mb-2">
          Client Seed
        </label>
        <input
          id="clientSeed"
          type="text"
          value={clientSeed}
          onChange={(e) => setClientSeed(e.target.value)}
          className="w-full px-3 py-2 border rounded-md"
          disabled={disabled}
        />
      </div>

      <button
        onClick={handleDrop}
        disabled={disabled}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md disabled:opacity-50"
      >
        {disabled ? 'Dropping...' : 'Drop Ball'}
      </button>
    </div>
  )
}
