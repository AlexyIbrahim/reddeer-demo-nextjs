'use client'
import { Check, Copy, Download } from 'lucide-react'
import { useEffect, useState } from 'react'
import TipJar from '../TipJar'

export default function CountdownTimerGenerator() {
  const [targetDate, setTargetDate] = useState('')
  const [title, setTitle] = useState('Countdown')
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!targetDate) return

    const interval = setInterval(() => {
      const now = new Date().getTime()
      const target = new Date(targetDate).getTime()
      const difference = target - now

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        })
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [targetDate])

  const generateHTML = () => {
    return `<!DOCTYPE html>
<html>
<head>
  <title>${title}</title>
  <style>
    body {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      margin: 0;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
    }
    .countdown {
      text-align: center;
      color: white;
    }
    .countdown h1 {
      font-size: 2.5rem;
      margin-bottom: 2rem;
    }
    .timer {
      display: flex;
      gap: 2rem;
    }
    .time-unit {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      padding: 2rem;
      border-radius: 1rem;
      border: 1px solid rgba(255, 255, 255, 0.2);
    }
    .time-value {
      font-size: 3rem;
      font-weight: bold;
      display: block;
    }
    .time-label {
      font-size: 0.875rem;
      opacity: 0.8;
      text-transform: uppercase;
    }
  </style>
</head>
<body>
  <div class="countdown">
    <h1>${title}</h1>
    <div class="timer">
      <div class="time-unit">
        <span class="time-value" id="days">0</span>
        <span class="time-label">Days</span>
      </div>
      <div class="time-unit">
        <span class="time-value" id="hours">0</span>
        <span class="time-label">Hours</span>
      </div>
      <div class="time-unit">
        <span class="time-value" id="minutes">0</span>
        <span class="time-label">Minutes</span>
      </div>
      <div class="time-unit">
        <span class="time-value" id="seconds">0</span>
        <span class="time-label">Seconds</span>
      </div>
    </div>
  </div>
  <script>
    const targetDate = new Date('${targetDate}').getTime();
    
    function updateCountdown() {
      const now = new Date().getTime();
      const distance = targetDate - now;
      
      if (distance > 0) {
        document.getElementById('days').textContent = Math.floor(distance / (1000 * 60 * 60 * 24));
        document.getElementById('hours').textContent = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        document.getElementById('minutes').textContent = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        document.getElementById('seconds').textContent = Math.floor((distance % (1000 * 60)) / 1000);
      } else {
        document.getElementById('days').textContent = '0';
        document.getElementById('hours').textContent = '0';
        document.getElementById('minutes').textContent = '0';
        document.getElementById('seconds').textContent = '0';
      }
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
  </script>
</body>
</html>`
  }

  const copyHTML = async () => {
    await navigator.clipboard.writeText(generateHTML())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const downloadHTML = () => {
    const blob = new Blob([generateHTML()], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.download = 'countdown-timer.html'
    link.href = url
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
        <div className="card-body">
          <h2 className="text-3xl font-bold mb-6 text-center">{title}</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="stat bg-base-100/20 rounded-lg">
              <div className="stat-value text-4xl">{timeLeft.days}</div>
              <div className="stat-title text-primary-content/80">Days</div>
            </div>
            <div className="stat bg-base-100/20 rounded-lg">
              <div className="stat-value text-4xl">{timeLeft.hours}</div>
              <div className="stat-title text-primary-content/80">Hours</div>
            </div>
            <div className="stat bg-base-100/20 rounded-lg">
              <div className="stat-value text-4xl">{timeLeft.minutes}</div>
              <div className="stat-title text-primary-content/80">Minutes</div>
            </div>
            <div className="stat bg-base-100/20 rounded-lg">
              <div className="stat-value text-4xl">{timeLeft.seconds}</div>
              <div className="stat-title text-primary-content/80">Seconds</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Timer Settings</h3>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Event Title</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="input input-bordered"
                placeholder="Product Launch, Sale Ends, etc."
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Target Date & Time</span>
              </label>
              <input
                type="datetime-local"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="input input-bordered"
              />
            </div>
          </div>
        </div>

        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Export</h3>
              <div className="flex gap-2">
                <button
                  onClick={copyHTML}
                  className="btn btn-sm btn-ghost gap-2"
                  disabled={!targetDate}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-success" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy HTML
                    </>
                  )}
                </button>
                <button
                  onClick={downloadHTML}
                  className="btn btn-sm btn-ghost gap-2"
                  disabled={!targetDate}
                >
                  <Download className="w-4 h-4" />
                  Download
                </button>
              </div>
            </div>

            <div className="bg-base-100 rounded-lg p-4 max-h-48 overflow-y-auto">
              <pre className="text-xs font-mono">
                {targetDate ? generateHTML().substring(0, 500) + '...' : 'Set a target date to generate HTML code'}
              </pre>
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
        <div className="card-body">
          <h3 className="text-lg font-bold mb-2">Usage</h3>
          <ul className="text-sm space-y-1 opacity-90">
            <li>• Download the HTML file and upload to your website</li>
            <li>• Perfect for product launches, sales, events</li>
            <li>• Fully responsive and works on all devices</li>
            <li>• Automatically updates every second</li>
            <li>• Embed in your website or use as standalone page</li>
          </ul>
        </div>
      </div>

      <TipJar />
    </div>
  )
}

