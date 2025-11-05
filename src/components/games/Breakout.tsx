'use client'
import { RotateCcw, Trophy } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'

interface Ball {
  x: number
  y: number
  dx: number
  dy: number
  radius: number
}

interface Paddle {
  x: number
  y: number
  width: number
  height: number
}

interface Brick {
  x: number
  y: number
  width: number
  height: number
  color: string
  health: number
  maxHealth: number
  points: number
}

export default function Breakout() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'paused' | 'gameOver' | 'levelComplete'>('idle')
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(0)
  const [lives, setLives] = useState(3)
  const [level, setLevel] = useState(1)
  const [ball, setBall] = useState<Ball>({ x: 0, y: 0, dx: 0, dy: 0, radius: 8 })
  const [paddle, setPaddle] = useState<Paddle>({ x: 0, y: 0, width: 80, height: 12 })
  const [bricks, setBricks] = useState<Brick[]>([])
  const [mouseX, setMouseX] = useState(0)
  const [ballLaunched, setBallLaunched] = useState(false)

  const CANVAS_WIDTH = 800
  const CANVAS_HEIGHT = 600
  const BRICK_ROWS = 8
  const BRICK_COLS = 10
  const BRICK_WIDTH = 70
  const BRICK_HEIGHT = 20
  const BRICK_PADDING = 5
  const BRICK_OFFSET_TOP = 50
  const BRICK_OFFSET_LEFT = 35

  const BRICK_COLORS = [
    '#EF4444', 
    '#F97316', 
    '#EAB308', 
    '#22C55E', 
    '#3B82F6', 
    '#8B5CF6', 
    '#EC4899', 
    '#06B6D4'  
  ]

  useEffect(() => {
    const saved = localStorage.getItem('breakout-highscore')
    if (saved) setHighScore(parseInt(saved))
  }, [])

  const createBricks = useCallback((levelNum: number): Brick[] => {
    const newBricks: Brick[] = []
    
    for (let row = 0; row < BRICK_ROWS; row++) {
      for (let col = 0; col < BRICK_COLS; col++) {
        const x = col * (BRICK_WIDTH + BRICK_PADDING) + BRICK_OFFSET_LEFT
        const y = row * (BRICK_HEIGHT + BRICK_PADDING) + BRICK_OFFSET_TOP
        
        
        let health = 1
        let points = 10
        
        if (levelNum >= 3 && row < 2) {
          health = 2 
          points = 30
        } else if (levelNum >= 2 && row < 4) {
          health = 2 
          points = 20
        }
        
        newBricks.push({
          x,
          y,
          width: BRICK_WIDTH,
          height: BRICK_HEIGHT,
          color: BRICK_COLORS[row % BRICK_COLORS.length],
          health,
          maxHealth: health,
          points
        })
      }
    }
    
    return newBricks
  }, [BRICK_COLORS])

  const resetGame = useCallback(() => {
    setBall({
      x: CANVAS_WIDTH / 2,
      y: CANVAS_HEIGHT - 50,
      dx: 0,
      dy: 0,
      radius: 8
    })
    setPaddle({
      x: CANVAS_WIDTH / 2 - 40,
      y: CANVAS_HEIGHT - 25,
      width: 80,
      height: 12
    })
    setBricks(createBricks(level))
    setBallLaunched(false)
    setLives(3)
    setScore(0)
    setLevel(1)
    setGameState('idle')
  }, [level, createBricks])

  const startGame = useCallback(() => {
    resetGame()
    setGameState('playing')
  }, [resetGame])

  const launchBall = useCallback(() => {
    if (ballLaunched || gameState !== 'playing') return
    
    setBall(prev => ({
      ...prev,
      dx: (Math.random() - 0.5) * 8, 
      dy: -6 
    }))
    setBallLaunched(true)
  }, [ballLaunched, gameState])

  const resetBall = useCallback(() => {
    setBall({
      x: paddle.x + paddle.width / 2,
      y: CANVAS_HEIGHT - 50,
      dx: 0,
      dy: 0,
      radius: 8
    })
    setBallLaunched(false)
  }, [paddle])

  const updateGame = useCallback(() => {
    if (gameState !== 'playing' || !ballLaunched) return

    setBall(prev => {
      const newBall = { ...prev }
      
      
      newBall.x += newBall.dx
      newBall.y += newBall.dy

      
      if (newBall.x - newBall.radius <= 0 || newBall.x + newBall.radius >= CANVAS_WIDTH) {
        newBall.dx = -newBall.dx
        newBall.x = newBall.x <= newBall.radius ? newBall.radius : CANVAS_WIDTH - newBall.radius
      }
      
      if (newBall.y - newBall.radius <= 0) {
        newBall.dy = -newBall.dy
        newBall.y = newBall.radius
      }

      
      if (newBall.y + newBall.radius >= paddle.y &&
          newBall.x >= paddle.x &&
          newBall.x <= paddle.x + paddle.width &&
          newBall.dy > 0) {
        
        
        const hitPos = (newBall.x - (paddle.x + paddle.width / 2)) / (paddle.width / 2)
        newBall.dx = hitPos * 8
        newBall.dy = -Math.abs(newBall.dy)
        newBall.y = paddle.y - newBall.radius
      }

      
      if (newBall.y > CANVAS_HEIGHT) {
        setLives(prev => {
          const newLives = prev - 1
          if (newLives <= 0) {
            setGameState('gameOver')
            if (score > highScore) {
              setHighScore(score)
              localStorage.setItem('breakout-highscore', score.toString())
            }
          } else {
            setTimeout(resetBall, 1000)
          }
          return newLives
        })
      }

      return newBall
    })

    
    setPaddle(prev => ({
      ...prev,
      x: Math.max(0, Math.min(CANVAS_WIDTH - prev.width, mouseX - prev.width / 2))
    }))

    
    setBricks(prev => {
      const newBricks = [...prev]
      
      newBricks.forEach((brick, index) => {
        if (brick.health <= 0) return

        
        if (ball.x + ball.radius >= brick.x &&
            ball.x - ball.radius <= brick.x + brick.width &&
            ball.y + ball.radius >= brick.y &&
            ball.y - ball.radius <= brick.y + brick.height) {
          
          
          newBricks[index] = { ...brick, health: brick.health - 1 }
          
          
          setScore(prevScore => prevScore + brick.points)
          
          
          setBall(prevBall => {
            const newBall = { ...prevBall }
            
            
            const ballCenterX = newBall.x
            const ballCenterY = newBall.y
            const brickCenterX = brick.x + brick.width / 2
            const brickCenterY = brick.y + brick.height / 2
            
            const deltaX = ballCenterX - brickCenterX
            const deltaY = ballCenterY - brickCenterY
            
            if (Math.abs(deltaX) > Math.abs(deltaY)) {
              
              newBall.dx = -newBall.dx
              newBall.x = deltaX > 0 ? brick.x + brick.width + newBall.radius : brick.x - newBall.radius
            } else {
              
              newBall.dy = -newBall.dy
              newBall.y = deltaY > 0 ? brick.y + brick.height + newBall.radius : brick.y - newBall.radius
            }
            
            return newBall
          })
        }
      })
      
      return newBricks
    })

    
    setBricks(prev => {
      const aliveBricks = prev.filter(brick => brick.health > 0)
      if (aliveBricks.length === 0) {
        setGameState('levelComplete')
        setTimeout(() => {
          setLevel(prevLevel => prevLevel + 1)
          setBricks(createBricks(level + 1))
          resetBall()
          setGameState('playing')
        }, 2000)
      }
      return prev
    })
  }, [gameState, ballLaunched, ball, paddle, mouseX, score, highScore, resetBall, level, createBricks])

  const handleMouseMove = useCallback((event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const rect = canvas.getBoundingClientRect()
    setMouseX((event.clientX - rect.left) * (CANVAS_WIDTH / rect.width))
  }, [])

  const handleCanvasClick = useCallback(() => {
    if (gameState === 'idle') {
      startGame()
    } else if (gameState === 'playing' && !ballLaunched) {
      launchBall()
    } else if (gameState === 'gameOver') {
      resetGame()
    }
  }, [gameState, ballLaunched, startGame, launchBall, resetGame])

  useEffect(() => {
    const interval = setInterval(updateGame, 1000 / 60) 
    return () => clearInterval(interval)
  }, [updateGame])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    
    ctx.fillStyle = '#1e293b'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    
    bricks.forEach(brick => {
      if (brick.health <= 0) return
      
      
      const gradient = ctx.createLinearGradient(
        brick.x, brick.y,
        brick.x + brick.width, brick.y + brick.height
      )
      
      const alpha = brick.health / brick.maxHealth
      gradient.addColorStop(0, brick.color + Math.floor(alpha * 255).toString(16).padStart(2, '0'))
      gradient.addColorStop(1, brick.color + Math.floor(alpha * 180).toString(16).padStart(2, '0'))
      
      ctx.fillStyle = gradient
      ctx.fillRect(brick.x, brick.y, brick.width, brick.height)
      
      
      ctx.strokeStyle = '#ffffff20'
      ctx.lineWidth = 1
      ctx.strokeRect(brick.x, brick.y, brick.width, brick.height)
    })

    
    const paddleGradient = ctx.createLinearGradient(
      paddle.x, paddle.y,
      paddle.x + paddle.width, paddle.y + paddle.height
    )
    paddleGradient.addColorStop(0, '#FBBF24')
    paddleGradient.addColorStop(1, '#F59E0B')
    
    ctx.fillStyle = paddleGradient
    ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height)

    
    const ballGradient = ctx.createRadialGradient(
      ball.x - ball.radius * 0.3, ball.y - ball.radius * 0.3, 0,
      ball.x, ball.y, ball.radius
    )
    ballGradient.addColorStop(0, '#ffffff')
    ballGradient.addColorStop(0.7, '#22C55E')
    ballGradient.addColorStop(1, '#16A34A')
    
    ctx.fillStyle = ballGradient
    ctx.beginPath()
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2)
    ctx.fill()

    
    ctx.fillStyle = '#ffffff'
    ctx.font = '16px Arial'
    ctx.fillText(`Score: ${score}`, 10, 25)
    ctx.fillText(`Lives: ${lives}`, 10, 45)
    ctx.fillText(`Level: ${level}`, 10, 65)

    if (!ballLaunched && gameState === 'playing') {
      ctx.fillStyle = '#ffffff80'
      ctx.font = '14px Arial'
      ctx.textAlign = 'center'
      ctx.fillText('Click to launch ball!', CANVAS_WIDTH / 2, CANVAS_HEIGHT - 50)
      ctx.textAlign = 'left'
    }
  }, [bricks, paddle, ball, score, lives, level, ballLaunched, gameState])

  return (
    <div className="flex flex-col items-center space-y-6 p-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold mb-2">Breakout</h2>
        <p className="text-base-content/70 mb-4">Click to launch the ball and break all the bricks!</p>
      </div>

      <div className="flex items-center space-x-6 mb-4">
        <div className="flex items-center space-x-2">
          <Trophy className="w-5 h-5 text-yellow-500" />
          <span className="font-semibold">High Score: {highScore}</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="font-semibold">Score: {score}</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="font-semibold">Lives: {lives}</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="font-semibold">Level: {level}</span>
        </div>
      </div>

      <div className="relative">
        <canvas
          ref={canvasRef}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          className="border-2 border-base-300 rounded-lg cursor-pointer"
          onMouseMove={handleMouseMove}
          onClick={handleCanvasClick}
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
              <p className="text-white/80">Level Reached: {level}</p>
            </div>
            <button
              onClick={resetGame}
              className="btn btn-primary"
            >
              Play Again
            </button>
          </div>
        )}

        {gameState === 'levelComplete' && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-white mb-2">Level Complete!</h3>
              <p className="text-white/80">Preparing next level...</p>
            </div>
          </div>
        )}
      </div>

      <button
        onClick={resetGame}
        className="btn btn-outline"
      >
        <RotateCcw className="w-4 h-4 mr-2" />
        Restart
      </button>

      <div className="text-sm text-base-content/60 text-center max-w-md">
        <p><strong>How to play:</strong></p>
        <p>• Move mouse to control paddle</p>
        <p>• Click to launch ball</p>
        <p>• Break all bricks to advance levels</p>
        <p>• Some bricks take multiple hits!</p>
      </div>
    </div>
  )
}
