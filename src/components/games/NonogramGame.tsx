'use client'
import { RotateCcw, Trophy } from 'lucide-react'
import { useState } from 'react'

type CellState = 'empty' | 'filled' | 'marked'

const PUZZLES = [
  {
    name: 'Heart',
    size: 5,
    solution: [
      [0,1,0,1,0],
      [1,1,1,1,1],
      [1,1,1,1,1],
      [0,1,1,1,0],
      [0,0,1,0,0]
    ],
    rowClues: [[1,1], [5], [5], [3], [1]],
    colClues: [[1], [4], [5], [4], [1]]
  },
  {
    name: 'House',
    size: 5,
    solution: [
      [0,0,1,0,0],
      [0,1,1,1,0],
      [1,1,1,1,1],
      [0,1,1,1,0],
      [0,1,0,1,0]
    ],
    rowClues: [[1], [3], [5], [3], [1,1]],
    colClues: [[1], [4], [5], [4], [1]]
  }
]

export default function NonogramGame() {
  const [puzzleIndex, setPuzzleIndex] = useState(0)
  const [grid, setGrid] = useState<CellState[][]>([])
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'won'>('idle')

  const puzzle = PUZZLES[puzzleIndex]

  const startGame = () => {
    setGrid(Array(puzzle.size).fill(null).map(() => Array(puzzle.size).fill('empty')))
    setGameState('playing')
  }

  const toggleCell = (r: number, c: number) => {
    if (gameState !== 'playing') return
    
    const newGrid = grid.map(row => [...row])
    newGrid[r][c] = newGrid[r][c] === 'filled' ? 'marked' : newGrid[r][c] === 'marked' ? 'empty' : 'filled'
    setGrid(newGrid)

    const solved = grid.every((row, r) => 
      row.every((cell, c) => 
        (puzzle.solution[r][c] === 1 && cell === 'filled') || 
        (puzzle.solution[r][c] === 0 && cell !== 'filled')
      )
    )

    if (solved) setGameState('won')
  }

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">{puzzle.name}</h2>
            <div className="flex gap-2">
              <select value={puzzleIndex} onChange={(e) => setPuzzleIndex(parseInt(e.target.value))} className="select select-bordered select-sm">
                {PUZZLES.map((p, i) => (
                  <option key={i} value={i}>{p.name}</option>
                ))}
              </select>
              <button onClick={startGame} className="btn btn-primary btn-sm gap-2">
                <RotateCcw className="w-4 h-4" />
                {gameState === 'idle' ? 'Start' : 'Restart'}
              </button>
            </div>
          </div>

          {gameState !== 'idle' && (
            <div className="overflow-x-auto">
              <div className="inline-block">
                <div className="flex">
                  <div className="w-12"></div>
                  <div className="flex gap-1">
                    {puzzle.colClues.map((clue, i) => (
                      <div key={i} className="w-10 h-12 flex flex-col items-center justify-end text-xs font-mono text-base-content/60">
                        {clue.map((n, j) => <div key={j}>{n}</div>)}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-1">
                  <div className="space-y-1">
                    {puzzle.rowClues.map((clue, i) => (
                      <div key={i} className="w-12 h-10 flex items-center justify-end gap-1 text-xs font-mono text-base-content/60">
                        {clue.map((n, j) => <div key={j}>{n}</div>)}
                      </div>
                    ))}
                  </div>

                  <div className="space-y-1">
                    {grid.map((row, r) => (
                      <div key={r} className="flex gap-1">
                        {row.map((cell, c) => (
                          <button
                            key={c}
                            onClick={() => toggleCell(r, c)}
                            className={`w-10 h-10 border-2 border-base-300 rounded transition-all ${
                              cell === 'filled' ? 'bg-primary' :
                              cell === 'marked' ? 'bg-error' :
                              'bg-base-100 dark:bg-base-200 hover:bg-base-300'
                            }`}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {gameState === 'won' && (
            <div className="alert alert-success">
              <Trophy className="w-6 h-6" />
              <span className="font-bold">Puzzle solved! Great job!</span>
            </div>
          )}
        </div>
      </div>

      <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
        <div className="card-body">
          <h3 className="text-lg font-bold mb-2">How to Play</h3>
          <ul className="text-sm space-y-1 opacity-90">
            <li>• Click cells to fill them (blue)</li>
            <li>• Click again to mark as empty (red)</li>
            <li>• Numbers show consecutive filled cells in that row/column</li>
            <li>• Complete the picture to win!</li>
          </ul>
        </div>
      </div>
    </div>
  )
}




