'use client'
import { AlertTriangle, CheckCircle, Search } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

interface LinkIssue {
  url: string
  issue: string
  severity: 'error' | 'warning'
  anchorText: string
}

export default function BrokenLinkChecker() {
  const [html, setHtml] = useState('')
  const [issues, setIssues] = useState<LinkIssue[]>([])
  const [analyzed, setAnalyzed] = useState(false)

  const checkLinks = () => {
    if (!html.trim()) return

    const parser = new DOMParser()
    const doc = parser.parseFromString(html, 'text/html')
    const links = doc.querySelectorAll('a[href]')
    
    const foundIssues: LinkIssue[] = []

    links.forEach((link) => {
      const href = link.getAttribute('href') || ''
      const anchorText = link.textContent?.trim() || '[No anchor text]'
      
      if (!href || href === '#') {
        foundIssues.push({
          url: href || '(empty)',
          issue: 'Empty or placeholder link',
          severity: 'warning',
          anchorText
        })
      } else if (href.startsWith('javascript:')) {
        foundIssues.push({
          url: href,
          issue: 'JavaScript link (non-crawlable)',
          severity: 'warning',
          anchorText
        })
      } else if (!href.startsWith('http') && !href.startsWith('/') && !href.startsWith('#')) {
        foundIssues.push({
          url: href,
          issue: 'Malformed URL (missing protocol)',
          severity: 'error',
          anchorText
        })
      } else if (href.includes(' ')) {
        foundIssues.push({
          url: href,
          issue: 'URL contains spaces',
          severity: 'error',
          anchorText
        })
      }

      if (!link.getAttribute('rel') && href.startsWith('http') && !href.includes(window.location.hostname)) {
        foundIssues.push({
          url: href,
          issue: 'External link without rel attribute',
          severity: 'warning',
          anchorText
        })
      }

      if (!anchorText || anchorText === href) {
        foundIssues.push({
          url: href,
          issue: 'Missing or poor anchor text',
          severity: 'warning',
          anchorText
        })
      }
    })

    setIssues(foundIssues)
    setAnalyzed(true)
  }

  const stats = {
    total: issues.length,
    errors: issues.filter(i => i.severity === 'error').length,
    warnings: issues.filter(i => i.severity === 'warning').length
  }

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Paste HTML Content</h3>
          
          <div className="space-y-4">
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
              <label className="label">
                <span className="label-text-alt">Paste your page HTML to check for link issues</span>
              </label>
            </div>

            <button
              onClick={checkLinks}
              className="btn btn-primary gap-2"
              disabled={!html.trim()}
            >
              <Search className="w-5 h-5" />
              Check Links
            </button>
          </div>
        </div>
      </div>

      {analyzed && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="stat bg-base-200 dark:bg-base-300 rounded-lg shadow">
              <div className="stat-title">Total Issues</div>
              <div className="stat-value text-primary">{stats.total}</div>
            </div>
            <div className="stat bg-base-200 dark:bg-base-300 rounded-lg shadow">
              <div className="stat-title">Errors</div>
              <div className="stat-value text-error">{stats.errors}</div>
            </div>
            <div className="stat bg-base-200 dark:bg-base-300 rounded-lg shadow">
              <div className="stat-title">Warnings</div>
              <div className="stat-value text-warning">{stats.warnings}</div>
            </div>
          </div>

          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Link Issues</h3>
              
              {issues.length === 0 ? (
                <div className="alert alert-success">
                  <CheckCircle className="w-5 h-5" />
                  <span>No issues found! All links appear to be properly formatted.</span>
                </div>
              ) : (
                <div className="space-y-3">
                  {issues.map((issue, index) => (
                    <div 
                      key={index}
                      className={`p-4 rounded-lg border-l-4 ${
                        issue.severity === 'error' 
                          ? 'bg-error/10 border-error' 
                          : 'bg-warning/10 border-warning'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <AlertTriangle 
                          className={`w-5 h-5 mt-0.5 ${
                            issue.severity === 'error' ? 'text-error' : 'text-warning'
                          }`} 
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`badge badge-sm ${
                              issue.severity === 'error' ? 'badge-error' : 'badge-warning'
                            }`}>
                              {issue.severity}
                            </span>
                            <span className="font-semibold">{issue.issue}</span>
                          </div>
                          <div className="text-sm text-base-content/70 font-mono break-all mb-1">
                            URL: {issue.url}
                          </div>
                          <div className="text-sm text-base-content/60">
                            Anchor: {issue.anchorText}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}

      <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
        <div className="card-body">
          <h3 className="text-lg font-bold mb-2">What This Tool Checks</h3>
          <ul className="text-sm space-y-1 opacity-90">
            <li>• Empty or placeholder links (#)</li>
            <li>• Malformed URLs (missing protocol, spaces, etc.)</li>
            <li>• JavaScript links (non-crawlable by search engines)</li>
            <li>• External links without rel attributes</li>
            <li>• Missing or poor anchor text</li>
            <li>• Note: Actual HTTP status (404, 500) requires server requests</li>
          </ul>
        </div>
      </div>

      <TipJar />
    </div>
  )
}



