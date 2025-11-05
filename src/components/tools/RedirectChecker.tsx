'use client'
import { AlertCircle, CheckCircle, ExternalLink } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function RedirectChecker() {
  const [url, setUrl] = useState('')

  const statusCodes = [
    { code: 200, name: 'OK', description: 'Request successful, no redirect', type: 'success' },
    { code: 301, name: 'Moved Permanently', description: 'Permanent redirect, SEO-friendly', type: 'info' },
    { code: 302, name: 'Found (Temporary Redirect)', description: 'Temporary redirect, not ideal for SEO', type: 'warning' },
    { code: 303, name: 'See Other', description: 'Redirect to different URI', type: 'info' },
    { code: 307, name: 'Temporary Redirect', description: 'Temporary redirect, preserves request method', type: 'warning' },
    { code: 308, name: 'Permanent Redirect', description: 'Permanent redirect, preserves request method', type: 'info' },
    { code: 404, name: 'Not Found', description: 'Page does not exist', type: 'error' },
    { code: 410, name: 'Gone', description: 'Page permanently removed', type: 'error' },
    { code: 500, name: 'Internal Server Error', description: 'Server error', type: 'error' },
    { code: 503, name: 'Service Unavailable', description: 'Server temporarily unavailable', type: 'error' }
  ]

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Check URL Redirect</h3>
          
          <div className="space-y-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text">URL to Check</span>
              </label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="input input-bordered"
                placeholder="https://example.com/old-page"
              />
            </div>

            {url && (
              <div className="alert alert-info">
                <AlertCircle className="w-5 h-5" />
                <div className="text-sm">
                  <p className="font-semibold mb-1">How to check redirects:</p>
                  <ol className="list-decimal list-inside space-y-1">
                    <li>Use browser DevTools (Network tab)</li>
                    <li>Use curl command: <code className="bg-base-100 px-2 py-1 rounded">curl -I {url}</code></li>
                    <li>Use online tools like redirect-checker.org</li>
                    <li>Check HTTP response headers for Location field</li>
                  </ol>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">HTTP Status Codes Reference</h3>
          
          <div className="space-y-3">
            {statusCodes.map((status) => (
              <div 
                key={status.code}
                className={`p-4 rounded-lg border-l-4 ${
                  status.type === 'success' ? 'bg-success/10 border-success' :
                  status.type === 'info' ? 'bg-info/10 border-info' :
                  status.type === 'warning' ? 'bg-warning/10 border-warning' :
                  'bg-error/10 border-error'
                }`}
              >
                <div className="flex items-start gap-3">
                  {status.type === 'success' ? (
                    <CheckCircle className="w-5 h-5 text-success mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-base-content/60 mt-0.5" />
                  )}
                  <div>
                    <div className="font-bold">
                      {status.code} - {status.name}
                    </div>
                    <div className="text-sm text-base-content/70">{status.description}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
        <div className="card-body">
          <h3 className="text-lg font-bold mb-2">Best Practices</h3>
          <ul className="text-sm space-y-1 opacity-90">
            <li>• Use 301 redirects for permanent changes (better for SEO)</li>
            <li>• Avoid redirect chains (multiple redirects)</li>
            <li>• Update internal links instead of relying on redirects</li>
            <li>• Test redirects after implementation</li>
            <li>• Monitor 404 errors and set up proper redirects</li>
          </ul>
        </div>
      </div>

      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Useful Tools</h3>
          <div className="space-y-2">
            <a 
              href="https://redirect-checker.org/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm gap-2"
            >
              <ExternalLink className="w-4 h-4" />
              Redirect Checker
            </a>
            <a 
              href="https://httpstatus.io/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn btn-outline btn-sm gap-2"
            >
              <ExternalLink className="w-4 h-4" />
              HTTP Status Checker
            </a>
          </div>
        </div>
      </div>

      <TipJar />
    </div>
  )
}




