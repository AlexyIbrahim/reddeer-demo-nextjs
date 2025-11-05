'use client'
import { RotateCcw, Trophy } from 'lucide-react';
import { useEffect, useState } from 'react';

type Tile = { value: number; id: number; merged: boolean }
type Board = (Tile | null)[][]

export default function Game2048() {
  const [board, setBoard] = useState<Board>([])
  const [score, setScore] = useState(0)
  const [highScore, setHighScore] = useState(0)
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'won' | 'lost'>('idle')

  useEffect(() => {
    const saved = localStorage.getItem('2048-highscore')
    if (saved) setHighScore(parseInt(saved))
  }, [])

  useEffect(() => {
    if (score > highScore) {
      setHighScore(score)
      localStorage.setItem('2048-highscore', score.toString())
    }
  }, [score, highScore])

  const initBoard = (): Board => {
    const newBoard: Board = Array(4).fill(null).map(() => Array(4).fill(null))
    addRandomTile(newBoard)
    addRandomTile(newBoard)
    return newBoard
  }

  const addRandomTile = (board: Board) => {
    const empty: [number, number][] = []
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (!board[r][c]) empty.push([r, c])
      }
    }
    if (empty.length > 0) {
      const [r, c] = empty[Math.floor(Math.random() * empty.length)]
      board[r][c] = { value: Math.random() < 0.9 ? 2 : 4, id: Date.now() + Math.random(), merged: false }
    }
  }

  const startGame = () => {
    setBoard(initBoard())
    setScore(0)
    setGameState('playing')
  }

  const move = (direction: 'up' | 'down' | 'left' | 'right') => {
    if (gameState !== 'playing') return

    const newBoard = board.map(row => row.map(tile => tile ? { ...tile, merged: false } : null))
    let moved = false
    let newScore = score

    const slide = (arr: (Tile | null)[]): (Tile | null)[] => {
      const filtered = arr.filter(tile => tile !== null) as Tile[]
      const result: (Tile | null)[] = []
      
      for (let i = 0; i < filtered.length; i++) {
        if (i < filtered.length - 1 && filtered[i].value === filtered[i + 1].value && !filtered[i].merged) {
          result.push({ value: filtered[i].value * 2, id: Date.now() + i, merged: true })
          newScore += filtered[i].value * 2
          i++
          moved = true
        } else {
          result.push({ ...filtered[i], merged: false })
        }
      }
      
      while (result.length < 4) result.push(null)
      return result
    }

    if (direction === 'left') {
      for (let r = 0; r < 4; r++) {
        const original = [...newBoard[r]]
        newBoard[r] = slide(newBoard[r])
        if (JSON.stringify(original) !== JSON.stringify(newBoard[r])) moved = true
      }
    } else if (direction === 'right') {
      for (let r = 0; r < 4; r++) {
        const original = [...newBoard[r]]
        newBoard[r] = slide([...newBoard[r]].reverse()).reverse()
        if (JSON.stringify(original) !== JSON.stringify(newBoard[r])) moved = true
      }
    } else if (direction === 'up') {
      for (let c = 0; c < 4; c++) {
        const col = [newBoard[0][c], newBoard[1][c], newBoard[2][c], newBoard[3][c]]
        const original = [...col]
        const slid = slide(col)
        for (let r = 0; r < 4; r++) newBoard[r][c] = slid[r]
        if (JSON.stringify(original) !== JSON.stringify(slid)) moved = true
      }
    } else if (direction === 'down') {
      for (let c = 0; c < 4; c++) {
        const col = [newBoard[0][c], newBoard[1][c], newBoard[2][c], newBoard[3][c]]
        const original = [...col]
        const slid = slide([...col].reverse()).reverse()
        for (let r = 0; r < 4; r++) newBoard[r][c] = slid[r]
        if (JSON.stringify(original) !== JSON.stringify(slid)) moved = true
      }
    }

    if (moved) {
      addRandomTile(newBoard)
      setBoard(newBoard)
      setScore(newScore)

      if (newBoard.some(row => row.some(tile => tile?.value === 2048))) {
        setGameState('won')
      }
    }
  }

  useEffect(() => {
    if (gameState !== 'playing') return
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault()
        const dirMap: Record<string, 'up' | 'down' | 'left' | 'right'> = { 
          ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' 
        }
        move(dirMap[e.key])
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [board, gameState])

  const getTileColor = (value: number) => {
    const colors: Record<number, string> = {
      2: 'bg-gradient-to-br from-yellow-100 to-yellow-200 text-gray-700',
      4: 'bg-gradient-to-br from-yellow-200 to-yellow-300 text-gray-700',
      8: 'bg-gradient-to-br from-orange-300 to-orange-400 text-white',
      16: 'bg-gradient-to-br from-orange-400 to-orange-500 text-white',
      32: 'bg-gradient-to-br from-red-400 to-red-500 text-white',
      64: 'bg-gradient-to-br from-red-500 to-red-600 text-white',
      128: 'bg-gradient-to-br from-yellow-400 to-yellow-500 text-white',
      256: 'bg-gradient-to-br from-yellow-500 to-yellow-600 text-white',
      512: 'bg-gradient-to-br from-yellow-600 to-yellow-700 text-white',
      1024: 'bg-gradient-to-br from-yellow-700 to-yellow-800 text-white',
      2048: 'bg-gradient-to-br from-purple-500 to-purple-700 text-white'
    }
    return colors[value] || 'bg-gradient-to-br from-gray-200 to-gray-300 text-gray-700'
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
                <div className="text-sm text-base-content/60">Best</div>
                <div className="text-2xl font-bold text-secondary flex items-center gap-1">
                  <Trophy className="w-5 h-5" />
                  {highScore}
                </div>
              </div>
            </div>
            <button onClick={startGame} className="btn btn-primary gap-2">
              <RotateCcw className="w-5 h-5" />
              {gameState === 'idle' ? 'Start Game' : 'New Game'}
            </button>
          </div>

          {gameState !== 'idle' && (
            <div className="bg-base-300 dark:bg-base-100 p-4 rounded-lg">
              <div className="grid grid-cols-4 gap-3">
                {board.map((row, r) =>
                  row.map((tile, c) => (
                    <div
                      key={`${r}-${c}`}
                      className="aspect-square bg-base-200 dark:bg-base-300 rounded-lg flex items-center justify-center text-2xl font-bold"
                    >
                      {tile && (
                        <div className={`w-full h-full flex items-center justify-center rounded-lg ${getTileColor(tile.value)} transition-all duration-200 transform hover:scale-105`}>
                          {tile.value}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {gameState === 'won' && (
            <div className="alert alert-success">
              <Trophy className="w-6 h-6" />
              <span className="font-bold">You won! You reached 2048!</span>
            </div>
          )}
        </div>
      </div>

      <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
        <div className="card-body">
          <h3 className="text-lg font-bold mb-2">How to Play</h3>
          <ul className="text-sm space-y-1 opacity-90">
            <li>• Use arrow keys to move tiles</li>
            <li>• Tiles with the same number merge when they touch</li>
            <li>• Create a tile with 2048 to win!</li>
            <li>• Keep playing to reach higher scores</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

