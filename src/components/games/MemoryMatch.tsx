'use client'
import { Clock, RotateCcw, Trophy } from 'lucide-react';
import { useEffect, useState } from 'react';

type Card = { id: number; symbol: string; matched: boolean }

const SYMBOLS = ['🎨', '🎭', '🎪', '🎬', '🎮', '🎯', '🎲', '🎸', '🎺', '🎻', '🎼', '🎹', '🚀', '🚁', '🚂', '🚗']

export default function MemoryMatch() {
  const [cards, setCards] = useState<Card[]>([])
  const [flipped, setFlipped] = useState<number[]>([])
  const [moves, setMoves] = useState(0)
  const [matches, setMatches] = useState(0)
  const [time, setTime] = useState(0)
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'won'>('idle')
  const [difficulty, setDifficulty] = useState(8)

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (gameState === 'playing') {
      interval = setInterval(() => setTime(t => t + 1), 1000)
    }
    return () => clearInterval(interval)
  }, [gameState])

  const startGame = () => {
    const symbols = SYMBOLS.slice(0, difficulty)
    const deck = [...symbols, ...symbols]
      .sort(() => Math.random() - 0.5)
      .map((symbol, i) => ({ id: i, symbol, matched: false }))
    
    setCards(deck)
    setFlipped([])
    setMoves(0)
    setMatches(0)
    setTime(0)
    setGameState('playing')
  }

  const flipCard = (id: number) => {
    if (flipped.length === 2 || flipped.includes(id) || cards[id].matched || gameState !== 'playing') return

    const newFlipped = [...flipped, id]
    setFlipped(newFlipped)

    if (newFlipped.length === 2) {
      setMoves(moves + 1)
      const [first, second] = newFlipped
      
      if (cards[first].symbol === cards[second].symbol) {
        const newCards = [...cards]
        newCards[first].matched = true
        newCards[second].matched = true
        setCards(newCards)
        setMatches(matches + 1)
        setFlipped([])
        
        if (matches + 1 === difficulty) {
          setGameState('won')
        }
      } else {
        setTimeout(() => setFlipped([]), 800)
      }
    }
  }

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <div className="flex justify-between items-center mb-4">
            <div className="flex gap-4">
              <div className="text-center">
                <div className="text-sm text-base-content/60">Moves</div>
                <div className="text-2xl font-bold">{moves}</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-base-content/60">Matches</div>
                <div className="text-2xl font-bold text-success">{matches}/{difficulty}</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-base-content/60">Time</div>
                <div className="text-2xl font-bold flex items-center gap-1">
                  <Clock className="w-5 h-5" />
                  {time}s
                </div>
              </div>
            </div>
            <button onClick={startGame} className="btn btn-primary gap-2">
              <RotateCcw className="w-5 h-5" />
              {gameState === 'idle' ? 'Start' : 'Restart'}
            </button>
          </div>

          {gameState === 'idle' && (
            <div className="space-y-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Difficulty</span>
                </label>
                <select value={difficulty} onChange={(e) => setDifficulty(parseInt(e.target.value))} className="select select-bordered">
                  <option value={6}>Easy (6 pairs)</option>
                  <option value={8}>Medium (8 pairs)</option>
                  <option value={12}>Hard (12 pairs)</option>
                </select>
              </div>
            </div>
          )}

          {gameState !== 'idle' && (
            <div className={`grid gap-3 ${difficulty === 6 ? 'grid-cols-4' : difficulty === 8 ? 'grid-cols-4' : 'grid-cols-6'}`}>
              {cards.map((card) => (
                <button
                  key={card.id}
                  onClick={() => flipCard(card.id)}
                  className={`aspect-square text-4xl rounded-lg transition-all duration-300 ${
                    flipped.includes(card.id) || card.matched
                      ? 'bg-gradient-to-br from-primary to-secondary text-primary-content scale-95'
                      : 'bg-base-100 dark:bg-base-200 hover:scale-105'
                  }`}
                  disabled={card.matched}
                >
                  {(flipped.includes(card.id) || card.matched) ? card.symbol : '?'}
                </button>
              ))}
            </div>
          )}

          {gameState === 'won' && (
            <div className="alert alert-success">
              <Trophy className="w-6 h-6" />
              <span className="font-bold">You won in {moves} moves and {time} seconds!</span>
            </div>
          )}
        </div>
      </div>

      <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
        <div className="card-body">
          <h3 className="text-lg font-bold mb-2">How to Play</h3>
          <ul className="text-sm space-y-1 opacity-90">
            <li>• Click cards to reveal symbols</li>
            <li>• Find matching pairs</li>
            <li>• Complete in fewest moves for best score</li>
            <li>• Try to beat your time!</li>
          </ul>
        </div>
      </div>
    </div>
  )
}




