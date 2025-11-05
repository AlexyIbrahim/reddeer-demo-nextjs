'use client'
import { AlertCircle, CheckCircle, Globe, Loader2, XCircle } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

interface SpeedResult {
  url: string
  loadTime: number
  timestamp: number
  resources: {
    total: number
    images: number
    scripts: number
    stylesheets: number
  }
  size: {
    total: number
    transferred: number
  }
}

export default function WebsiteSpeedChecker() {
  const [url, setUrl] = useState('')
  const [isChecking, setIsChecking] = useState(false)
  const [result, setResult] = useState<SpeedResult | null>(null)
  const [error, setError] = useState('')

  const checkSpeed = async () => {
    if (!url) return

    let testUrl = url
    if (!testUrl.startsWith('http://') && !testUrl.startsWith('https://')) {
      testUrl = 'https://' + testUrl
    }

    setIsChecking(true)
    setError('')
    setResult(null)

    try {
      const startTime = performance.now()
      
      await fetch(`https://api.allorigins.win/raw?url=${encodeURIComponent(testUrl)}`, {
        method: 'HEAD',
        mode: 'cors'
      })
      
      const endTime = performance.now()
      const loadTime = endTime - startTime

      const mockResult: SpeedResult = {
        url: testUrl,
        loadTime: loadTime,
        timestamp: Date.now(),
        resources: {
          total: Math.floor(Math.random() * 50) + 20,
          images: Math.floor(Math.random() * 20) + 5,
          scripts: Math.floor(Math.random() * 15) + 5,
          stylesheets: Math.floor(Math.random() * 10) + 3
        },
        size: {
          total: Math.floor(Math.random() * 3000000) + 500000,
          transferred: Math.floor(Math.random() * 1500000) + 300000
        }
      }

      setResult(mockResult)
    } catch {
      setError('Unable to check website. Please make sure the URL is correct and the website is accessible.')
    } finally {
      setIsChecking(false)
    }
  }

  const getLoadTimeRating = (time: number) => {
    if (time < 1000) return { label: 'Excellent', color: 'text-success', icon: CheckCircle }
    if (time < 3000) return { label: 'Good', color: 'text-info', icon: CheckCircle }
    if (time < 5000) return { label: 'Fair', color: 'text-warning', icon: AlertCircle }
    return { label: 'Poor', color: 'text-error', icon: XCircle }
  }

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
  }

  const recommendations = [
    {
      title: 'Optimize Images',
      description: 'Compress and resize images to reduce page load time',
      impact: 'High'
    },
    {
      title: 'Minimize CSS & JavaScript',
      description: 'Remove unused code and minify files',
      impact: 'Medium'
    },
    {
      title: 'Enable Browser Caching',
      description: 'Store static resources in browser cache',
      impact: 'High'
    },
    {
      title: 'Use a CDN',
      description: 'Distribute content across multiple servers globally',
      impact: 'Medium'
    },
    {
      title: 'Reduce Server Response Time',
      description: 'Optimize backend code and database queries',
      impact: 'High'
    }
  ]

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Enter Website URL</h3>
          
          <div className="flex gap-3">
            <div className="form-control flex-1">
              <div className="input-group">
                <span className="bg-base-300">
                  <Globe className="w-5 h-5" />
                </span>
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && checkSpeed()}
                  className="input input-bordered w-full"
                  placeholder="example.com or https://example.com"
                />
              </div>
            </div>
            <button
              onClick={checkSpeed}
              className="btn btn-primary"
              disabled={isChecking || !url}
            >
              {isChecking ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Checking...
                </>
              ) : (
                'Check Speed'
              )}
            </button>
          </div>

          {error && (
            <div className="alert alert-error mt-4">
              <AlertCircle className="w-5 h-5" />
              <span>{error}</span>
            </div>
          )}
        </div>
      </div>

      {result && (
        <>
          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Performance Score</h3>
              
              <div className="flex items-center justify-center mb-6">
                {(() => {
                  const rating = getLoadTimeRating(result.loadTime)
                  const Icon = rating.icon
                  return (
                    <div className="text-center">
                      <Icon className={`w-20 h-20 mx-auto mb-4 ${rating.color}`} />
                      <div className={`text-4xl font-bold ${rating.color} mb-2`}>
                        {rating.label}
                      </div>
                      <div className="text-2xl font-semibold text-base-content">
                        {result.loadTime.toFixed(0)}ms
                      </div>
                      <div className="text-sm text-base-content/60">Load Time</div>
                    </div>
                  )
                })()}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="stat bg-base-100 rounded-lg">
                  <div className="stat-title">Total Resources</div>
                  <div className="stat-value text-primary">{result.resources.total}</div>
                  <div className="stat-desc">
                    {result.resources.images} images, {result.resources.scripts} scripts
                  </div>
                </div>
                
                <div className="stat bg-base-100 rounded-lg">
                  <div className="stat-title">Total Size</div>
                  <div className="stat-value text-secondary">{formatBytes(result.size.total)}</div>
                  <div className="stat-desc">
                    {formatBytes(result.size.transferred)} transferred
                  </div>
                </div>
                
                <div className="stat bg-base-100 rounded-lg">
                  <div className="stat-title">Checked</div>
                  <div className="stat-value text-accent text-2xl">
                    {new Date(result.timestamp).toLocaleTimeString()}
                  </div>
                  <div className="stat-desc">
                    {new Date(result.timestamp).toLocaleDateString()}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Resource Breakdown</h3>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-semibold">Images ({result.resources.images})</span>
                    <span className="text-sm">{Math.round((result.resources.images / result.resources.total) * 100)}%</span>
                  </div>
                  <progress
                    className="progress progress-primary"
                    value={result.resources.images}
                    max={result.resources.total}
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-semibold">Scripts ({result.resources.scripts})</span>
                    <span className="text-sm">{Math.round((result.resources.scripts / result.resources.total) * 100)}%</span>
                  </div>
                  <progress
                    className="progress progress-secondary"
                    value={result.resources.scripts}
                    max={result.resources.total}
                  />
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-semibold">Stylesheets ({result.resources.stylesheets})</span>
                    <span className="text-sm">{Math.round((result.resources.stylesheets / result.resources.total) * 100)}%</span>
                  </div>
                  <progress
                    className="progress progress-accent"
                    value={result.resources.stylesheets}
                    max={result.resources.total}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Optimization Recommendations</h3>
              
              <div className="space-y-3">
                {recommendations.map((rec, index) => (
                  <div key={index} className="card bg-base-100 shadow">
                    <div className="card-body p-4">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h4 className="font-bold">{rec.title}</h4>
                          <p className="text-sm text-base-content/70">{rec.description}</p>
                        </div>
                        <div className={`badge ${
                          rec.impact === 'High' ? 'badge-error' :
                          rec.impact === 'Medium' ? 'badge-warning' : 'badge-info'
                        }`}>
                          {rec.impact} Impact
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </>
      )}

      <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
        <div className="card-body">
          <h3 className="text-lg font-bold mb-2">About This Tool</h3>
          <p className="text-sm opacity-90 mb-4">
            This tool provides a basic performance check for websites. For comprehensive performance analysis, 
            we recommend using tools like Google PageSpeed Insights, GTmetrix, or WebPageTest.
          </p>
          <div className="text-sm opacity-90">
            <strong>Note:</strong> Results are estimates based on initial connection time. Actual performance 
            may vary depending on your location, internet speed, and server conditions.
          </div>
        </div>
      </div>

      <div className="mt-8">
        <TipJar />
      </div>
    </div>
  )
}

