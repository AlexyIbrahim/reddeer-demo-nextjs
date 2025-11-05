'use client'
import { Clock, RotateCcw, Trophy, Zap } from 'lucide-react'
import { useEffect, useState } from 'react'

const TEXTS = [
  "The quick brown fox jumps over the lazy dog near the riverbank.",
  "Technology is best when it brings people together and solves problems.",
  "Design is not just what it looks like, design is how it works effectively.",
  "Practice makes perfect, and typing speed improves with consistency.",
  "Web development combines creativity with technical skills beautifully."
]

export default function TypingSpeedTest() {
  const [targetText, setTargetText] = useState('')
  const [typed, setTyped] = useState('')
  const [startTime, setStartTime] = useState(0)
  const [wpm, setWpm] = useState(0)
  const [accuracy, setAccuracy] = useState(100)
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'finished'>('idle')
  const [bestWpm, setBestWpm] = useState(0)

  useEffect(() => {
    const saved = localStorage.getItem('typing-best-wpm')
    if (saved) setBestWpm(parseInt(saved))
  }, [])

  const startTest = () => {
    const text = TEXTS[Math.floor(Math.random() * TEXTS.length)]
    setTargetText(text)
    setTyped('')
    setStartTime(Date.now())
    setGameState('playing')
  }

  useEffect(() => {
    if (gameState !== 'playing' || typed.length === 0) return

    const elapsed = (Date.now() - startTime) / 1000 / 60
    const words = typed.trim().split(' ').length
    const calculatedWpm = Math.round(words / elapsed)
    setWpm(calculatedWpm)

    let correct = 0
    for (let i = 0; i < typed.length; i++) {
      if (typed[i] === targetText[i]) correct++
    }
    setAccuracy(Math.round((correct / typed.length) * 100))

    if (typed === targetText) {
      setGameState('finished')
      if (calculatedWpm > bestWpm) {
        setBestWpm(calculatedWpm)
        localStorage.setItem('typing-best-wpm', calculatedWpm.toString())
      }
    }
  }, [typed, gameState, startTime, targetText, bestWpm])

  const getCharClass = (index: number) => {
    if (index >= typed.length) return 'text-base-content/40'
    if (typed[index] === targetText[index]) return 'text-success'
    return 'text-error bg-error/20'
  }

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <div className="flex justify-between items-center mb-4">
            <div className="flex gap-4">
              <div className="text-center">
                <div className="text-sm text-base-content/60">WPM</div>
                <div className="text-2xl font-bold text-primary flex items-center gap-1">
                  <Zap className="w-5 h-5" />
                  {wpm}
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm text-base-content/60">Accuracy</div>
                <div className="text-2xl font-bold text-secondary">{accuracy}%</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-base-content/60">Best WPM</div>
                <div className="text-2xl font-bold text-accent flex items-center gap-1">
                  <Trophy className="w-5 h-5" />
                  {bestWpm}
                </div>
              </div>
            </div>
            <button onClick={startTest} className="btn btn-primary gap-2">
              <RotateCcw className="w-5 h-5" />
              {gameState === 'idle' ? 'Start Test' : 'New Test'}
            </button>
          </div>

          {gameState !== 'idle' && (
            <>
              <div className="bg-base-100 dark:bg-base-200 p-6 rounded-lg mb-4 font-mono text-lg leading-relaxed">
                {targetText.split('').map((char, i) => (
                  <span key={i} className={getCharClass(i)}>
                    {char}
                  </span>
                ))}
              </div>

              <textarea
                value={typed}
                onChange={(e) => setTyped(e.target.value)}
                className="textarea textarea-bordered w-full h-32 font-mono text-lg"
                placeholder="Start typing here..."
                autoFocus
                disabled={gameState === 'finished'}
              />

              <div className="flex justify-between text-sm text-base-content/60">
                <span>{typed.length} / {targetText.length} characters</span>
                <span>{Math.round((typed.length / targetText.length) * 100)}% complete</span>
              </div>
            </>
          )}

          {gameState === 'finished' && (
            <div className="alert alert-success">
              <Trophy className="w-6 h-6" />
              <div>
                <div className="font-bold">Test Complete!</div>
                <div className="text-sm">WPM: {wpm} | Accuracy: {accuracy}%</div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
        <div className="card-body">
          <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
            <Clock className="w-5 h-5" />
            How It Works
          </h3>
          <ul className="text-sm space-y-1 opacity-90">
            <li>• Type the text as fast and accurately as possible</li>
            <li>• Green letters are correct, red are mistakes</li>
            <li>• WPM (Words Per Minute) measures your speed</li>
            <li>• Accuracy shows percentage of correct characters</li>
            <li>• Try to improve both speed and accuracy!</li>
          </ul>
        </div>
      </div>
    </div>
  )
}




