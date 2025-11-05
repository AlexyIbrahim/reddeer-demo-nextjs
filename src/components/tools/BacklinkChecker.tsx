'use client'
import { ExternalLink, Search } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

interface Backlink {
  url: string
  anchorText: string
  type: 'internal' | 'external'
}

export default function BacklinkChecker() {
  const [html, setHtml] = useState('')
  const [baseUrl, setBaseUrl] = useState('')
  const [backlinks, setBacklinks] = useState<Backlink[]>([])
  const [analyzed, setAnalyzed] = useState(false)

  const analyzeBacklinks = () => {
    if (!html.trim()) return

    const parser = new DOMParser()
    const doc = parser.parseFromString(html, 'text/html')
    const links = doc.querySelectorAll('a[href]')
    
    const foundLinks: Backlink[] = []
    const baseDomain = baseUrl ? new URL(baseUrl).hostname : ''

    links.forEach((link) => {
      const href = link.getAttribute('href') || ''
      const anchorText = link.textContent?.trim() || '[No anchor text]'
      
      if (href && href !== '#' && !href.startsWith('javascript:') && !href.startsWith('mailto:')) {
        try {
          const isInternal = baseDomain && (
            href.startsWith('/') ||
            href.startsWith(baseUrl) ||
            href.includes(baseDomain)
          )
          
          foundLinks.push({
            url: href,
            anchorText,
            type: isInternal ? 'internal' : 'external'
          })
        } catch {
          foundLinks.push({
            url: href,
            anchorText,
            type: 'external'
          })
        }
      }
    })

    setBacklinks(foundLinks)
    setAnalyzed(true)
  }

  const stats = {
    total: backlinks.length,
    internal: backlinks.filter(l => l.type === 'internal').length,
    external: backlinks.filter(l => l.type === 'external').length
  }

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Paste HTML Content</h3>
          
          <div className="space-y-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Base URL (Optional)</span>
              </label>
              <input
                type="url"
                value={baseUrl}
                onChange={(e) => setBaseUrl(e.target.value)}
                className="input input-bordered"
                placeholder="https://example.com"
              />
              <label className="label">
                <span className="label-text-alt">Used to determine internal vs external links</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">HTML Content *</span>
              </label>
              <textarea
                value={html}
                onChange={(e) => setHtml(e.target.value)}
                className="textarea textarea-bordered font-mono text-sm h-48"
                placeholder="<html>...paste your HTML here...</html>"
              />
            </div>

            <button
              onClick={analyzeBacklinks}
              className="btn btn-primary gap-2"
              disabled={!html.trim()}
            >
              <Search className="w-5 h-5" />
              Analyze Backlinks
            </button>
          </div>
        </div>
      </div>

      {analyzed && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="stat bg-base-200 dark:bg-base-300 rounded-lg shadow">
              <div className="stat-title">Total Links</div>
              <div className="stat-value text-primary">{stats.total}</div>
            </div>
            <div className="stat bg-base-200 dark:bg-base-300 rounded-lg shadow">
              <div className="stat-title">Internal Links</div>
              <div className="stat-value text-info">{stats.internal}</div>
            </div>
            <div className="stat bg-base-200 dark:bg-base-300 rounded-lg shadow">
              <div className="stat-title">External Links</div>
              <div className="stat-value text-secondary">{stats.external}</div>
            </div>
          </div>

          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Found Links</h3>
              
              {backlinks.length === 0 ? (
                <p className="text-base-content/60">No links found in the provided HTML</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="table table-zebra">
                    <thead>
                      <tr>
                        <th>Type</th>
                        <th>URL</th>
                        <th>Anchor Text</th>
                      </tr>
                    </thead>
                    <tbody>
                      {backlinks.map((link, index) => (
                        <tr key={index}>
                          <td>
                            <span className={`badge badge-sm ${link.type === 'internal' ? 'badge-info' : 'badge-secondary'}`}>
                              {link.type}
                            </span>
                          </td>
                          <td className="font-mono text-xs max-w-md truncate">
                            <a href={link.url} target="_blank" rel="noopener noreferrer" className="link link-hover gap-1 inline-flex items-center">
                              {link.url}
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          </td>
                          <td className="max-w-xs truncate">{link.anchorText}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </>
      )}

      <TipJar />
    </div>
  )
}

