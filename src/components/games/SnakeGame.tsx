'use client'
import { RotateCcw, Trophy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

type Position = { x: number; y: number }

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [snake, setSnake] = useState<Position[]>([{ x: 10, y: 10 }])
  const [food, setFood] = useState<Position>({ x: 15, y: 15 })
  const [direction, setDirection] = useState<Position>({ x: 1, y: 0 })
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(0)
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'lost'>('idle')

  const gridSize = 20
  const cellSize = 20

  useEffect(() => {
    const saved = localStorage.getItem('snake-highscore')
    if (saved) setHighScore(parseInt(saved))
  }, [])

  const startGame = () => {
    setSnake([{ x: 10, y: 10 }])
    setFood({ x: 15, y: 15 })
    setDirection({ x: 1, y: 0 })
    setScore(0)
    setGameState('playing')
  }

  useEffect(() => {
    if (gameState !== 'playing') return

    const interval = setInterval(() => {
      setSnake(prev => {
        const head = prev[0]
        const newHead = { x: head.x + direction.x, y: head.y + direction.y }

        if (newHead.x < 0 || newHead.x >= gridSize || newHead.y < 0 || newHead.y >= gridSize || 
            prev.some(seg => seg.x === newHead.x && seg.y === newHead.y)) {
          setGameState('lost')
          if (score > highScore) {
            setHighScore(score)
            localStorage.setItem('snake-highscore', score.toString())
          }
          return prev
        }

        const newSnake = [newHead, ...prev]

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10)
          setFood({
            x: Math.floor(Math.random() * gridSize),
            y: Math.floor(Math.random() * gridSize)
          })
        } else {
          newSnake.pop()
        }

        return newSnake
      })
    }, 150)

    return () => clearInterval(interval)
  }, [direction, food, gameState, score, highScore])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.fillStyle = '#1e293b'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    snake.forEach((seg, i) => {
      const gradient = ctx.createLinearGradient(seg.x * cellSize, seg.y * cellSize, (seg.x + 1) * cellSize, (seg.y + 1) * cellSize)
      gradient.addColorStop(0, i === 0 ? '#FBBF24' : '#0F766E')
      gradient.addColorStop(1, i === 0 ? '#F59E0B' : '#115E59')
      ctx.fillStyle = gradient
      ctx.fillRect(seg.x * cellSize + 1, seg.y * cellSize + 1, cellSize - 2, cellSize - 2)
    })

    ctx.fillStyle = '#EF4444'
    ctx.fillRect(food.x * cellSize + 1, food.y * cellSize + 1, cellSize - 2, cellSize - 2)
  }, [snake, food])

  useEffect(() => {
    if (gameState !== 'playing') return

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key
      if (key === 'ArrowUp' && direction.y === 0) setDirection({ x: 0, y: -1 })
      else if (key === 'ArrowDown' && direction.y === 0) setDirection({ x: 0, y: 1 })
      else if (key === 'ArrowLeft' && direction.x === 0) setDirection({ x: -1, y: 0 })
      else if (key === 'ArrowRight' && direction.x === 0) setDirection({ x: 1, y: 0 })
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [direction, gameState])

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
                <div className="text-sm text-base-content/60">Best</div>
                <div className="text-2xl font-bold text-secondary flex items-center gap-1">
                  <Trophy className="w-5 h-5" />
                  {highScore}
                </div>
              </div>
            </div>
            <button onClick={startGame} className="btn btn-primary gap-2">
              <RotateCcw className="w-5 h-5" />
              {gameState === 'idle' ? 'Start' : 'Restart'}
            </button>
          </div>

          <div className="flex justify-center">
            <canvas
              ref={canvasRef}
              width={gridSize * cellSize}
              height={gridSize * cellSize}
              className="border-4 border-base-300 rounded-lg"
            />
          </div>

          {gameState === 'lost' && (
            <div className="alert alert-error">
              <span className="font-bold">Game Over! Final Score: {score}</span>
            </div>
          )}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            <button onClick={() => direction.y === 0 && setDirection({ x: 0, y: -1 })} className="btn btn-ghost btn-sm">↑</button>
            <button onClick={() => direction.x === 0 && setDirection({ x: -1, y: 0 })} className="btn btn-ghost btn-sm">←</button>
            <button onClick={() => direction.y === 0 && setDirection({ x: 0, y: 1 })} className="btn btn-ghost btn-sm">↓</button>
            <button onClick={() => direction.x === 0 && setDirection({ x: 1, y: 0 })} className="btn btn-ghost btn-sm">→</button>
          </div>
        </div>
      </div>

      <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
        <div className="card-body">
          <h3 className="text-lg font-bold mb-2">How to Play</h3>
          <ul className="text-sm space-y-1 opacity-90">
            <li>• Use arrow keys or buttons to control</li>
            <li>• Eat the red food to grow</li>
            <li>• Don&apos;t hit walls or yourself</li>
            <li>• Score increases as you grow!</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

