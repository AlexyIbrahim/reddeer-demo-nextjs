'use client'
import { Heart, RotateCcw } from 'lucide-react'
import { useEffect, useState } from 'react'

const COLORS = [
  { name: 'Red', value: '#EF4444' },
  { name: 'Blue', value: '#3B82F6' },
  { name: 'Green', value: '#10B981' },
  { name: 'Yellow', value: '#F59E0B' }
]

type FallingColor = { id: number; color: typeof COLORS[0]; y: number }

export default function ColorMatch() {
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(0)
  const [lives, setLives] = useState(3)
  const [fallingColors, setFallingColors] = useState<FallingColor[]>([])
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'lost'>('idle')

  useEffect(() => {
    const saved = localStorage.getItem('colormatch-highscore')
    if (saved) setHighScore(parseInt(saved))
  }, [])

  const startGame = () => {
    setScore(0)
    setLives(3)
    setFallingColors([{ id: Date.now(), color: COLORS[Math.floor(Math.random() * COLORS.length)], y: 0 }])
    setGameState('playing')
  }

  useEffect(() => {
    if (gameState !== 'playing') return

    const interval = setInterval(() => {
      setFallingColors(prev => {
        const updated = prev.map(fc => ({ ...fc, y: fc.y + 5 }))
        
        const lost = updated.filter(fc => fc.y >= 400)
        if (lost.length > 0) {
          setLives(l => l - lost.length)
        }

        const remaining = updated.filter(fc => fc.y < 400)
        
        if (Math.random() < 0.02) {
          remaining.push({ id: Date.now(), color: COLORS[Math.floor(Math.random() * COLORS.length)], y: 0 })
        }

        return remaining
      })
    }, 50)

    return () => clearInterval(interval)
  }, [gameState])

  useEffect(() => {
    if (lives <= 0) {
      setGameState('lost')
      if (score > highScore) {
        setHighScore(score)
        localStorage.setItem('colormatch-highscore', score.toString())
      }
    }
  }, [lives, score, highScore])

  const catchColor = (colorName: string) => {
    setFallingColors(prev => {
      const caught = prev.find(fc => fc.color.name === colorName && fc.y >= 300)
      if (caught) {
        setScore(s => s + 10)
        return prev.filter(fc => fc.id !== caught.id)
      }
      return prev
    })
  }

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <div className="flex justify-between items-center mb-4">
            <div className="flex gap-4">
              <div className="text-center">
                <div className="text-sm text-base-content/60">Score</div>
                <div className="text-2xl font-bold text-primary">{score}</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-base-content/60">Lives</div>
                <div className="text-2xl font-bold text-error flex items-center gap-1">
                  {Array(lives).fill(0).map((_, i) => <Heart key={i} className="w-5 h-5 fill-current" />)}
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm text-base-content/60">Best</div>
                <div className="text-2xl font-bold text-secondary">{highScore}</div>
              </div>
            </div>
            <button onClick={startGame} className="btn btn-primary gap-2">
              <RotateCcw className="w-5 h-5" />
              {gameState === 'idle' ? 'Start' : 'Restart'}
            </button>
          </div>

          {gameState !== 'idle' && (
            <div className="relative bg-base-100 dark:bg-base-200 rounded-lg overflow-hidden" style={{ height: 400 }}>
              {fallingColors.map(fc => (
                <div
                  key={fc.id}
                  className="absolute w-12 h-12 rounded-full transition-all duration-100"
                  style={{ backgroundColor: fc.color.value, top: fc.y, left: '50%', transform: 'translateX(-50%)' }}
                />
              ))}
            </div>
          )}

          {gameState !== 'idle' && (
            <div className="grid grid-cols-4 gap-2 mt-4">
              {COLORS.map(color => (
                <button
                  key={color.name}
                  onClick={() => catchColor(color.name)}
                  className="btn btn-lg"
                  style={{ backgroundColor: color.value, color: 'white' }}
                  disabled={gameState !== 'playing'}
                >
                  {color.name}
                </button>
              ))}
            </div>
          )}

          {gameState === 'lost' && (
            <div className="alert alert-error">
              <span className="font-bold">Game Over! Final Score: {score}</span>
            </div>
          )}
        </div>
      </div>

      <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
        <div className="card-body">
          <h3 className="text-lg font-bold mb-2">How to Play</h3>
          <ul className="text-sm space-y-1 opacity-90">
            <li>• Click the matching color button when colors reach the bottom</li>
            <li>• Don&apos;t let colors reach the bottom unmatched</li>
            <li>• You have 3 lives</li>
            <li>• Speed increases as you score more!</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

