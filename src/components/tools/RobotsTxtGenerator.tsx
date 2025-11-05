'use client'
import { Download, Trash2 } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function RobotsTxtGenerator() {
  const [config, setConfig] = useState({
    allowAll: true,
    disallowPaths: [] as string[],
    sitemapUrl: '',
    crawlDelay: ''
  })
  const [newPath, setNewPath] = useState('')

  const addPath = () => {
    if (newPath && !config.disallowPaths.includes(newPath)) {
      setConfig({
        ...config,
        disallowPaths: [...config.disallowPaths, newPath]
      })
      setNewPath('')
    }
  }

  const removePath = (path: string) => {
    setConfig({
      ...config,
      disallowPaths: config.disallowPaths.filter(p => p !== path)
    })
  }

  const generateRobotsTxt = () => {
    let content = 'User-agent: *\n'
    
    if (config.allowAll && config.disallowPaths.length === 0) {
      content += 'Allow: /\n'
    } else {
      config.disallowPaths.forEach(path => {
        content += `Disallow: ${path}\n`
      })
    }
    
    if (config.crawlDelay) {
      content += `Crawl-delay: ${config.crawlDelay}\n`
    }
    
    if (config.sitemapUrl) {
      content += `\nSitemap: ${config.sitemapUrl}`
    }
    
    return content
  }

  const downloadRobotsTxt = () => {
    const blob = new Blob([generateRobotsTxt()], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.download = 'robots.txt'
    link.href = url
    link.click()
    URL.revokeObjectURL(url)
  }

  const loadPreset = (type: 'open' | 'restrictive' | 'moderate') => {
    switch (type) {
      case 'open':
        setConfig({ allowAll: true, disallowPaths: [], sitemapUrl: '', crawlDelay: '' })
        break
      case 'restrictive':
        setConfig({ allowAll: false, disallowPaths: ['/admin/', '/private/', '/api/'], sitemapUrl: '', crawlDelay: '10' })
        break
      case 'moderate':
        setConfig({ allowAll: true, disallowPaths: ['/admin/', '/login/'], sitemapUrl: '', crawlDelay: '' })
        break
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-6">
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Configuration</h3>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Sitemap URL</span>
              </label>
              <input
                type="url"
                value={config.sitemapUrl}
                onChange={(e) => setConfig({ ...config, sitemapUrl: e.target.value })}
                className="input input-bordered"
                placeholder="https://example.com/sitemap.xml"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Crawl Delay (seconds)</span>
              </label>
              <input
                type="number"
                value={config.crawlDelay}
                onChange={(e) => setConfig({ ...config, crawlDelay: e.target.value })}
                className="input input-bordered"
                placeholder="Optional (e.g., 10)"
                min="0"
              />
            </div>
          </div>
        </div>

        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Disallow Paths</h3>
            
            <div className="flex gap-2 mb-4">
              <input
                type="text"
                value={newPath}
                onChange={(e) => setNewPath(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addPath()}
                className="input input-bordered flex-1"
                placeholder="/admin/ or /private/"
              />
              <button onClick={addPath} className="btn btn-primary">Add</button>
            </div>

            <div className="space-y-2">
              {config.disallowPaths.map((path, index) => (
                <div key={index} className="flex justify-between items-center bg-base-100 p-2 rounded">
                  <span className="font-mono text-sm">{path}</span>
                  <button
                    onClick={() => removePath(path)}
                    className="btn btn-ghost btn-xs text-error"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
              {config.disallowPaths.length === 0 && (
                <p className="text-sm text-base-content/60 text-center py-4">
                  No paths restricted
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Quick Presets</h3>
            
            <div className="grid grid-cols-3 gap-2">
              <button onClick={() => loadPreset('open')} className="btn btn-outline btn-sm">
                Open
              </button>
              <button onClick={() => loadPreset('moderate')} className="btn btn-outline btn-sm">
                Moderate
              </button>
              <button onClick={() => loadPreset('restrictive')} className="btn btn-outline btn-sm">
                Restrictive
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg sticky top-4">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">robots.txt</h3>
              <button
                onClick={downloadRobotsTxt}
                className="btn btn-primary btn-sm gap-2"
              >
                <Download className="w-4 h-4" />
                Download
              </button>
            </div>

            <div className="form-control">
              <textarea
                value={generateRobotsTxt()}
                readOnly
                className="textarea textarea-bordered font-mono text-sm h-64 bg-base-100"
              />
            </div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
          <div className="card-body">
            <h3 className="text-lg font-bold mb-2">Usage Guide</h3>
            <ul className="text-sm space-y-1 opacity-90">
              <li>• Place robots.txt in your site root directory</li>
              <li>• Test at: yoursite.com/robots.txt</li>
              <li>• Use Allow: / to allow all crawlers</li>
              <li>• Disallow specific paths to protect private content</li>
              <li>• Include sitemap URL for better indexing</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="lg:col-span-2">
        <TipJar />
      </div>
    </div>
  )
}

