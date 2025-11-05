'use client'
import { RotateCcw, Trophy } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

type BubbleColor = 'red' | 'orange' | 'yellow' | 'green' | 'blue' | 'purple'

interface Bubble {
  color: BubbleColor
  x: number
  y: number
}

const BUBBLE_COLORS: BubbleColor[] = ['red', 'orange', 'yellow', 'green', 'blue', 'purple']

export default function BubblePop() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [grid, setGrid] = useState<Bubble[][]>([])
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(0)
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'gameOver'>('idle')
  const [combo, setCombo] = useState(0)

  const GRID_WIDTH = 8
  const GRID_HEIGHT = 8
  const BUBBLE_SIZE = 35
  const CANVAS_WIDTH = GRID_WIDTH * BUBBLE_SIZE
  const CANVAS_HEIGHT = GRID_HEIGHT * BUBBLE_SIZE

  useEffect(() => {
    const saved = localStorage.getItem('bubble-pop-highscore')
    if (saved) setHighScore(parseInt(saved))
  }, [])

  const generateRandomBubble = (): BubbleColor => {
    return BUBBLE_COLORS[Math.floor(Math.random() * BUBBLE_COLORS.length)]
  }

  const initializeGrid = () => {
    const newGrid: Bubble[][] = []
    for (let y = 0; y < GRID_HEIGHT; y++) {
      newGrid[y] = []
      for (let x = 0; x < GRID_WIDTH; x++) {
        newGrid[y][x] = {
          color: generateRandomBubble(),
          x,
          y
        }
      }
    }
    setGrid(newGrid)
  }

  const startGame = () => {
    initializeGrid()
    setScore(0)
    setCombo(0)
    setGameState('playing')
  }

  const getColorValue = (color: BubbleColor): string => {
    const colors = {
      red: '#EF4444',
      orange: '#F97316',
      yellow: '#EAB308',
      green: '#22C55E',
      blue: '#3B82F6',
      purple: '#A855F7'
    }
    return colors[color]
  }

  const findConnectedBubbles = (startX: number, startY: number, targetColor: BubbleColor): Set<string> => {
    const visited = new Set<string>()
    const toVisit: { x: number; y: number }[] = [{ x: startX, y: startY }]
    const connected = new Set<string>()

    while (toVisit.length > 0) {
      const { x, y } = toVisit.pop()!
      const key = `${x},${y}`

      if (visited.has(key) || x < 0 || x >= GRID_WIDTH || y < 0 || y >= GRID_HEIGHT) continue
      if (!grid[y] || !grid[y][x] || grid[y][x].color !== targetColor) continue

      visited.add(key)
      connected.add(key)

      
      toVisit.push({ x: x + 1, y }, { x: x - 1, y }, { x, y: y + 1 }, { x, y: y - 1 })
    }

    return connected
  }

  const applyGravity = (newGrid: Bubble[][]): Bubble[][] => {
    const result = [...newGrid]
    
    
    for (let x = 0; x < GRID_WIDTH; x++) {
      const column: Bubble[] = []
      
      
      for (let y = GRID_HEIGHT - 1; y >= 0; y--) {
        if (result[y] && result[y][x]) {
          column.push(result[y][x])
        }
      }
      
      
      for (let y = 0; y < GRID_HEIGHT; y++) {
        if (!result[y]) result[y] = []
        result[y][x] = null as unknown as Bubble
      }
      
      
      for (let i = 0; i < column.length; i++) {
        const y = GRID_HEIGHT - 1 - i
        result[y][x] = { ...column[i], x, y }
      }
    }
    
    return result
  }

  const refillEmptySpaces = (newGrid: Bubble[][]): Bubble[][] => {
    const result = [...newGrid]
    
    for (let x = 0; x < GRID_WIDTH; x++) {
      for (let y = 0; y < GRID_HEIGHT; y++) {
        if (!result[y]) result[y] = []
        if (!result[y][x]) {
          result[y][x] = {
            color: generateRandomBubble(),
            x,
            y
          }
        }
      }
    }
    
    return result
  }

  const hasValidMoves = (currentGrid: Bubble[][]): boolean => {
    for (let y = 0; y < GRID_HEIGHT; y++) {
      for (let x = 0; x < GRID_WIDTH; x++) {
        const bubble = currentGrid[y]?.[x]
        if (!bubble) continue
        
        const connected = findConnectedBubbles(x, y, bubble.color)
        if (connected.size >= 3) {
          return true
        }
      }
    }
    return false
  }

  const handleBubbleClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
    if (gameState !== 'playing') return

    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = Math.floor((event.clientX - rect.left) / BUBBLE_SIZE)
    const y = Math.floor((event.clientY - rect.top) / BUBBLE_SIZE)

    if (x < 0 || x >= GRID_WIDTH || y < 0 || y >= GRID_HEIGHT) return

    const clickedBubble = grid[y]?.[x]
    if (!clickedBubble) return

    const connected = findConnectedBubbles(x, y, clickedBubble.color)
    
    if (connected.size >= 3) {
      
      const newGrid = grid.map(row => [...row])
      connected.forEach(key => {
        const [bx, by] = key.split(',').map(Number)
        if (newGrid[by] && newGrid[by][bx]) {
          newGrid[by][bx] = null as unknown as Bubble
        }
      })

      
      const baseScore = connected.size * 10
      const comboMultiplier = combo > 0 ? Math.pow(2, combo) : 1
      const finalScore = Math.floor(baseScore * comboMultiplier)
      
      setScore(prev => prev + finalScore)
      setCombo(prev => prev + 1)

      
      let updatedGrid = applyGravity(newGrid)
      
      
      updatedGrid = refillEmptySpaces(updatedGrid)

      
      const checkForCascades = () => {
        let hasMatches = false
        for (let y = 0; y < GRID_HEIGHT; y++) {
          for (let x = 0; x < GRID_WIDTH; x++) {
            const bubble = updatedGrid[y]?.[x]
            if (!bubble) continue
            
            const connected = findConnectedBubbles(x, y, bubble.color)
            if (connected.size >= 3) {
              hasMatches = true
              connected.forEach(key => {
                const [bx, by] = key.split(',').map(Number)
                if (updatedGrid[by] && updatedGrid[by][bx]) {
                  updatedGrid[by][bx] = null as unknown as Bubble
                }
              })
              break
            }
          }
          if (hasMatches) break
        }
        
        if (hasMatches) {
          updatedGrid = applyGravity(updatedGrid)
          updatedGrid = refillEmptySpaces(updatedGrid)
          checkForCascades() 
        }
      }

      checkForCascades()
      setGrid(updatedGrid)

      
      setTimeout(() => {
        if (!hasValidMoves(updatedGrid)) {
          setGameState('gameOver')
          if (score > highScore) {
            setHighScore(score)
            localStorage.setItem('bubble-pop-highscore', score.toString())
          }
        }
      }, 500)
    } else {
      
      setCombo(0)
    }
  }

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    
    ctx.fillStyle = '#1e293b'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    
    ctx.strokeStyle = '#374151'
    ctx.lineWidth = 1
    for (let x = 0; x <= GRID_WIDTH; x++) {
      ctx.beginPath()
      ctx.moveTo(x * BUBBLE_SIZE, 0)
      ctx.lineTo(x * BUBBLE_SIZE, canvas.height)
      ctx.stroke()
    }
    for (let y = 0; y <= GRID_HEIGHT; y++) {
      ctx.beginPath()
      ctx.moveTo(0, y * BUBBLE_SIZE)
      ctx.lineTo(canvas.width, y * BUBBLE_SIZE)
      ctx.stroke()
    }

    
    grid.forEach((row, y) => {
      row.forEach((bubble, x) => {
        if (!bubble) return

        const centerX = x * BUBBLE_SIZE + BUBBLE_SIZE / 2
        const centerY = y * BUBBLE_SIZE + BUBBLE_SIZE / 2
        const radius = BUBBLE_SIZE / 2 - 2

        
        const gradient = ctx.createRadialGradient(
          centerX - radius * 0.3, centerY - radius * 0.3, 0,
          centerX, centerY, radius
        )
        gradient.addColorStop(0, getColorValue(bubble.color))
        gradient.addColorStop(1, getColorValue(bubble.color) + '80')

        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2)
        ctx.fill()

        
        const highlightGradient = ctx.createRadialGradient(
          centerX - radius * 0.4, centerY - radius * 0.4, 0,
          centerX - radius * 0.4, centerY - radius * 0.4, radius * 0.3
        )
        highlightGradient.addColorStop(0, '#ffffff40')
        highlightGradient.addColorStop(1, 'transparent')

        ctx.fillStyle = highlightGradient
        ctx.beginPath()
        ctx.arc(centerX - radius * 0.4, centerY - radius * 0.4, radius * 0.3, 0, Math.PI * 2)
        ctx.fill()
      })
    })
  }, [grid])

  return (
    <div className="flex flex-col items-center space-y-6 p-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Bubble Pop</h2>
        <p className="text-base-content/70 mb-4">Click bubbles to pop matching groups of 3 or more!</p>
      </div>

      <div className="flex items-center space-x-6 mb-4">
        <div className="flex items-center space-x-2">
          <Trophy className="w-5 h-5 text-yellow-500" />
          <span className="font-semibold">High Score: {highScore}</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="font-semibold">Score: {score}</span>
        </div>
        {combo > 0 && (
          <div className="flex items-center space-x-2">
            <span className="font-semibold text-orange-500">Combo: {combo}x</span>
          </div>
        )}
      </div>

      <div className="relative">
        <canvas
          ref={canvasRef}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          className="border-2 border-base-300 rounded-lg cursor-pointer"
          onClick={handleBubbleClick}
        />
        
        {gameState === 'idle' && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg">
            <button
              onClick={startGame}
              className="btn btn-primary btn-lg"
            >
              Start Game
            </button>
          </div>
        )}
        
        {gameState === 'gameOver' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 rounded-lg">
            <div className="text-center mb-4">
              <h3 className="text-2xl font-bold text-white mb-2">Game Over!</h3>
              <p className="text-white/80">Final Score: {score}</p>
            </div>
            <button
              onClick={startGame}
              className="btn btn-primary"
            >
              Play Again
            </button>
          </div>
        )}
      </div>

      <button
        onClick={startGame}
        className="btn btn-outline"
        disabled={gameState === 'playing'}
      >
        <RotateCcw className="w-4 h-4 mr-2" />
        Restart
      </button>

      <div className="text-sm text-base-content/60 text-center max-w-md">
        <p><strong>How to play:</strong></p>
        <p>• Click on groups of 3 or more same-colored bubbles</p>
        <p>• Create combos for bonus points!</p>
        <p>• Game ends when no more matches are possible</p>
      </div>
    </div>
  )
}
