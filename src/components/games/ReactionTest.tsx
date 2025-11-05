'use client'
import { RotateCcw, Trophy, Zap } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function ReactionTest() {
  const [gameState, setGameState] = useState<'idle' | 'waiting' | 'ready' | 'clicked' | 'tooEarly'>('idle')
  const [times, setTimes] = useState<number[]>([])
  const [currentTime, setCurrentTime] = useState(0)
  const [bestTime, setBestTime] = useState<number>(Infinity)
  const [startTime, setStartTime] = useState(0)

  useEffect(() => {
    const saved = localStorage.getItem('reaction-best')
    if (saved) setBestTime(parseInt(saved))
  }, [])

  const startTest = () => {
    setGameState('waiting')
    setTimes([])
    
    const delay = 2000 + Math.random() * 3000
    setTimeout(() => {
      setGameState('ready')
      setStartTime(Date.now())
    }, delay)
  }

  const handleClick = () => {
    if (gameState === 'waiting') {
      setGameState('tooEarly')
      setTimeout(() => setGameState('idle'), 2000)
    } else if (gameState === 'ready') {
      const reactionTime = Date.now() - startTime
      setCurrentTime(reactionTime)
      const newTimes = [...times, reactionTime]
      setTimes(newTimes)
      setGameState('clicked')
      
      if (reactionTime < bestTime) {
        setBestTime(reactionTime)
        localStorage.setItem('reaction-best', reactionTime.toString())
      }

      if (newTimes.length < 5) {
        setTimeout(() => {
          setGameState('waiting')
          const delay = 2000 + Math.random() * 3000
          setTimeout(() => {
            setGameState('ready')
            setStartTime(Date.now())
          }, delay)
        }, 1000)
      }
    }
  }

  const avgTime = times.length > 0 ? Math.round(times.reduce((a, b) => a + b, 0) / times.length) : 0

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <div className="flex justify-between items-center mb-4">
            <div className="flex gap-4">
              <div className="text-center">
                <div className="text-sm text-base-content/60">Round</div>
                <div className="text-2xl font-bold">{times.length}/5</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-base-content/60">Average</div>
                <div className="text-2xl font-bold text-primary">{avgTime}ms</div>
              </div>
              <div className="text-center">
                <div className="text-sm text-base-content/60">Best</div>
                <div className="text-2xl font-bold text-secondary flex items-center gap-1">
                  <Trophy className="w-5 h-5" />
                  {bestTime === Infinity ? '-' : `${bestTime}ms`}
                </div>
              </div>
            </div>
            <button onClick={startTest} className="btn btn-primary gap-2">
              <RotateCcw className="w-5 h-5" />
              {gameState === 'idle' ? 'Start Test' : 'Restart'}
            </button>
          </div>

          <button
            onClick={handleClick}
            className={`w-full h-96 rounded-lg text-2xl font-bold transition-all duration-300 ${
              gameState === 'idle' ? 'bg-base-100 dark:bg-base-200 cursor-default' :
              gameState === 'waiting' ? 'bg-error text-error-content' :
              gameState === 'ready' ? 'bg-success text-success-content' :
              gameState === 'tooEarly' ? 'bg-warning text-warning-content' :
              'bg-primary text-primary-content'
            }`}
            disabled={gameState === 'idle'}
          >
            {gameState === 'idle' && 'Click "Start Test" to begin'}
            {gameState === 'waiting' && 'Wait for green...'}
            {gameState === 'ready' && 'CLICK NOW!'}
            {gameState === 'clicked' && `${currentTime}ms`}
            {gameState === 'tooEarly' && 'Too early! Wait for green!'}
          </button>

          {times.length === 5 && (
            <div className="mt-4">
              <h3 className="font-bold mb-2">Your Times:</h3>
              <div className="flex gap-2 flex-wrap">
                {times.map((time, i) => (
                  <div key={i} className="badge badge-lg">{time}ms</div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
        <div className="card-body">
          <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
            <Zap className="w-5 h-5" />
            How to Play
          </h3>
          <ul className="text-sm space-y-1 opacity-90">
            <li>• Click &quot;Start Test&quot; to begin</li>
            <li>• Wait for the red screen to turn green</li>
            <li>• Click as fast as possible when it turns green</li>
            <li>• Complete 5 rounds for average score</li>
            <li>• Don&apos;t click too early or you&apos;ll have to restart!</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

