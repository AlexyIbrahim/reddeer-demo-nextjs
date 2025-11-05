'use client'
import { Download, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

interface URLEntry {
  id: string
  loc: string
  changefreq: string
  priority: string
}

export default function SitemapGenerator() {
  const [urls, setUrls] = useState<URLEntry[]>([
    { id: '1', loc: '', changefreq: 'weekly', priority: '0.8' }
  ])

  const addURL = () => {
    setUrls([...urls, {
      id: Date.now().toString(),
      loc: '',
      changefreq: 'weekly',
      priority: '0.8'
    }])
  }

  const removeURL = (id: string) => {
    if (urls.length > 1) {
      setUrls(urls.filter(url => url.id !== id))
    }
  }

  const updateURL = (id: string, field: keyof URLEntry, value: string) => {
    setUrls(urls.map(url => url.id === id ? { ...url, [field]: value } : url))
  }

  const generateSitemap = () => {
    const today = new Date().toISOString().split('T')[0]
    
    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
    xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    
    urls.filter(u => u.loc).forEach(url => {
      xml += '  <url>\n'
      xml += `    <loc>${url.loc}</loc>\n`
      xml += `    <lastmod>${today}</lastmod>\n`
      xml += `    <changefreq>${url.changefreq}</changefreq>\n`
      xml += `    <priority>${url.priority}</priority>\n`
      xml += '  </url>\n'
    })
    
    xml += '</urlset>'
    return xml
  }

  const downloadSitemap = () => {
    const blob = new Blob([generateSitemap()], { type: 'application/xml' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.download = 'sitemap.xml'
    link.href = url
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-6">
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">URLs</h3>
              <button onClick={addURL} className="btn btn-primary btn-sm gap-2">
                <Plus className="w-4 h-4" />
                Add URL
              </button>
            </div>

            <div className="space-y-4 max-h-[600px] overflow-y-auto">
              {urls.map((url, index) => (
                <div key={url.id} className="card bg-base-100 shadow">
                  <div className="card-body p-4">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-semibold">URL {index + 1}</span>
                      {urls.length > 1 && (
                        <button
                          onClick={() => removeURL(url.id)}
                          className="btn btn-ghost btn-xs btn-circle text-error"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    
                    <div className="form-control">
                      <input
                        type="url"
                        value={url.loc}
                        onChange={(e) => updateURL(url.id, 'loc', e.target.value)}
                        className="input input-bordered input-sm"
                        placeholder="https://example.com/page"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="form-control">
                        <label className="label py-1">
                          <span className="label-text text-xs">Change Frequency</span>
                        </label>
                        <select
                          value={url.changefreq}
                          onChange={(e) => updateURL(url.id, 'changefreq', e.target.value)}
                          className="select select-bordered select-sm"
                        >
                          <option value="always">Always</option>
                          <option value="hourly">Hourly</option>
                          <option value="daily">Daily</option>
                          <option value="weekly">Weekly</option>
                          <option value="monthly">Monthly</option>
                          <option value="yearly">Yearly</option>
                          <option value="never">Never</option>
                        </select>
                      </div>

                      <div className="form-control">
                        <label className="label py-1">
                          <span className="label-text text-xs">Priority</span>
                        </label>
                        <select
                          value={url.priority}
                          onChange={(e) => updateURL(url.id, 'priority', e.target.value)}
                          className="select select-bordered select-sm"
                        >
                          <option value="1.0">1.0 (Highest)</option>
                          <option value="0.9">0.9</option>
                          <option value="0.8">0.8</option>
                          <option value="0.7">0.7</option>
                          <option value="0.6">0.6</option>
                          <option value="0.5">0.5</option>
                          <option value="0.4">0.4</option>
                          <option value="0.3">0.3</option>
                          <option value="0.2">0.2</option>
                          <option value="0.1">0.1 (Lowest)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg sticky top-4">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Sitemap XML</h3>
              <button
                onClick={downloadSitemap}
                className="btn btn-primary btn-sm gap-2"
                disabled={!urls.some(u => u.loc)}
              >
                <Download className="w-4 h-4" />
                Download
              </button>
            </div>

            <div className="form-control">
              <textarea
                value={generateSitemap()}
                readOnly
                className="textarea textarea-bordered font-mono text-xs h-96 bg-base-100"
              />
            </div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
          <div className="card-body">
            <h3 className="text-lg font-bold mb-2">Sitemap Guide</h3>
            <ul className="text-sm space-y-1 opacity-90">
              <li>• Submit to Google Search Console after deployment</li>
              <li>• Place sitemap.xml in your site root directory</li>
              <li>• Update regularly when adding new pages</li>
              <li>• Use priority to indicate page importance</li>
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

