'use client'
import { RotateCcw, Share2 } from 'lucide-react'
import { useEffect, useState } from 'react'

const WORDS = ['REACT', 'SWIFT', 'PIXEL', 'BRAND', 'CHESS', 'FLAME', 'GLOBE', 'HOUSE', 'MUSIC', 'PEACE', 'QUEST', 'ROBOT', 'SPACE', 'TRUCK', 'VOICE', 'WATER', 'YOUTH', 'ZEBRA']

export default function WordleGame() {
  const [target, setTarget] = useState('')
  const [guesses, setGuesses] = useState<string[]>([])
  const [current, setCurrent] = useState('')
  const [gameState, setGameState] = useState<'playing' | 'won' | 'lost'>('playing')

  useEffect(() => {
    startNewGame()
  }, [])

  const startNewGame = () => {
    setTarget(WORDS[Math.floor(Math.random() * WORDS.length)])
    setGuesses([])
    setCurrent('')
    setGameState('playing')
  }

  const submitGuess = () => {
    if (current.length !== 5 || gameState !== 'playing') return
    
    const newGuesses = [...guesses, current.toUpperCase()]
    setGuesses(newGuesses)
    
    if (current.toUpperCase() === target) {
      setGameState('won')
    } else if (newGuesses.length >= 6) {
      setGameState('lost')
    }
    
    setCurrent('')
  }

  const handleKey = (key: string) => {
    if (gameState !== 'playing') return
    
    if (key === 'ENTER') {
      submitGuess()
    } else if (key === 'BACK') {
      setCurrent(current.slice(0, -1))
    } else if (current.length < 5 && /^[A-Z]$/.test(key)) {
      setCurrent(current + key)
    }
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameState !== 'playing') return
      
      if (e.key === 'Enter') handleKey('ENTER')
      else if (e.key === 'Backspace') handleKey('BACK')
      else if (/^[a-zA-Z]$/.test(e.key)) handleKey(e.key.toUpperCase())
    }
    
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [current, gameState, guesses])

  const getCellColor = (guess: string, index: number) => {
    const letter = guess[index]
    if (letter === target[index]) return 'bg-success text-success-content'
    if (target.includes(letter)) return 'bg-warning text-warning-content'
    return 'bg-base-300 dark:bg-base-100 text-base-content/60'
  }

  const keyboard = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACK']
  ]

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Wordle</h2>
            <button onClick={startNewGame} className="btn btn-primary btn-sm gap-2">
              <RotateCcw className="w-4 h-4" />
              New Game
            </button>
          </div>

          <div className="space-y-2 mb-6">
            {Array(6).fill(null).map((_, i) => (
              <div key={i} className="flex gap-2 justify-center">
                {Array(5).fill(null).map((_, j) => {
                  const guess = guesses[i]
                  const letter = guess ? guess[j] : (i === guesses.length ? current[j] : '')
                  const color = guess ? getCellColor(guess, j) : 'bg-base-100 dark:bg-base-200'
                  
                  return (
                    <div
                      key={j}
                      className={`w-14 h-14 border-2 border-base-300 rounded flex items-center justify-center text-2xl font-bold ${color} transition-all duration-300`}
                    >
                      {letter}
                    </div>
                  )
                })}
              </div>
            ))}
          </div>

          {gameState === 'won' && (
            <div className="alert alert-success">
              <Share2 className="w-5 h-5" />
              <span className="font-bold">Congratulations! You guessed it in {guesses.length} tries!</span>
            </div>
          )}

          {gameState === 'lost' && (
            <div className="alert alert-error">
              <span className="font-bold">Game Over! The word was: {target}</span>
            </div>
          )}

          <div className="space-y-2">
            {keyboard.map((row, i) => (
              <div key={i} className="flex gap-1 justify-center">
                {row.map((key) => (
                  <button
                    key={key}
                    onClick={() => handleKey(key)}
                    className={`btn btn-sm ${key.length > 1 ? 'px-2' : 'btn-square'} ${gameState !== 'playing' ? 'btn-disabled' : 'btn-ghost'}`}
                    disabled={gameState !== 'playing'}
                  >
                    {key === 'BACK' ? '⌫' : key}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
        <div className="card-body">
          <h3 className="text-lg font-bold mb-2">How to Play</h3>
          <ul className="text-sm space-y-1 opacity-90">
            <li>• Guess the 5-letter word in 6 tries</li>
            <li>• Green: correct letter in correct position</li>
            <li>• Yellow: correct letter, wrong position</li>
            <li>• Gray: letter not in word</li>
          </ul>
        </div>
      </div>
    </div>
  )
}




