'use client'
import { Check, Copy, Download, Globe, RefreshCw } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function OpenGraphPreview() {
  const [url, setUrl] = useState('')
  const [ogData, setOgData] = useState({
    title: 'Your Page Title',
    description: 'Your page description will appear here. Make it compelling!',
    image: '/logo.png',
    siteName: 'Your Site',
    url: 'https://example.com'
  })
  const [isLoading, setIsLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const fetchOGData = async () => {
    if (!url) return
    
    setIsLoading(true)
    setOgData({
      title: 'Example: How to Build Amazing Websites',
      description: 'Learn professional web development with our comprehensive guide. Covers React, Next.js, TypeScript, and modern best practices.',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200',
      siteName: 'Tech Blog',
      url: url
    })
    setIsLoading(false)
  }

  const generateMetaTags = () => {
    return `<!-- Open Graph / Facebook -->
<meta property="og:type" content="website">
<meta property="og:url" content="${ogData.url}">
<meta property="og:title" content="${ogData.title}">
<meta property="og:description" content="${ogData.description}">
<meta property="og:image" content="${ogData.image}">
<meta property="og:site_name" content="${ogData.siteName}">

<!-- Twitter -->
<meta property="twitter:card" content="summary_large_image">
<meta property="twitter:url" content="${ogData.url}">
<meta property="twitter:title" content="${ogData.title}">
<meta property="twitter:description" content="${ogData.description}">
<meta property="twitter:image" content="${ogData.image}">`
  }

  const copyMetaTags = async () => {
    await navigator.clipboard.writeText(generateMetaTags())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const downloadMetaTags = () => {
    const blob = new Blob([generateMetaTags()], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.download = 'og-meta-tags.html'
    link.href = url
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Enter URL to Preview</h3>
          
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
                  className="input input-bordered w-full"
                  placeholder="https://example.com"
                />
              </div>
            </div>
            <button
              onClick={fetchOGData}
              className="btn btn-primary gap-2"
              disabled={isLoading || !url}
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Loading...
                </>
              ) : (
                'Preview'
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Facebook/LinkedIn Preview</h3>
            
            <div className="bg-white rounded-lg overflow-hidden shadow-lg">
              {ogData.image && (
                <img src={ogData.image} alt="Preview" className="w-full h-64 object-cover" />
              )}
              <div className="p-4">
                <div className="text-xs text-gray-500 uppercase mb-1">{new URL(ogData.url).hostname}</div>
                <h4 className="font-bold text-gray-900 text-lg mb-1">{ogData.title}</h4>
                <p className="text-sm text-gray-600">{ogData.description}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Twitter Preview</h3>
            
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-200">
              {ogData.image && (
                <img src={ogData.image} alt="Preview" className="w-full h-64 object-cover" />
              )}
              <div className="p-4">
                <div className="text-sm text-gray-900 font-semibold mb-1">{ogData.title}</div>
                <p className="text-sm text-gray-600 mb-2">{ogData.description}</p>
                <div className="flex items-center gap-1 text-xs text-gray-500">
                  <Globe className="w-3 h-3" />
                  {new URL(ogData.url).hostname}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Custom Preview Data</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Title</span>
              </label>
              <input
                type="text"
                value={ogData.title}
                onChange={(e) => setOgData({ ...ogData, title: e.target.value })}
                className="input input-bordered input-sm"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text">Site Name</span>
              </label>
              <input
                type="text"
                value={ogData.siteName}
                onChange={(e) => setOgData({ ...ogData, siteName: e.target.value })}
                className="input input-bordered input-sm"
              />
            </div>

            <div className="form-control md:col-span-2">
              <label className="label">
                <span className="label-text">Description</span>
              </label>
              <textarea
                value={ogData.description}
                onChange={(e) => setOgData({ ...ogData, description: e.target.value })}
                className="textarea textarea-bordered textarea-sm"
                rows={2}
              />
            </div>

            <div className="form-control md:col-span-2">
              <label className="label">
                <span className="label-text">Image URL</span>
              </label>
              <input
                type="url"
                value={ogData.image}
                onChange={(e) => setOgData({ ...ogData, image: e.target.value })}
                className="input input-bordered input-sm"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold">Generated Meta Tags</h3>
            <div className="flex gap-2">
              <button
                onClick={copyMetaTags}
                className="btn btn-sm btn-ghost gap-2"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-success" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy
                  </>
                )}
              </button>
              <button
                onClick={downloadMetaTags}
                className="btn btn-sm btn-ghost gap-2"
              >
                <Download className="w-4 h-4" />
                Download
              </button>
            </div>
          </div>

          <textarea
            value={generateMetaTags()}
            readOnly
            className="textarea textarea-bordered font-mono text-xs h-64 bg-base-100"
          />
          
          <div className="text-xs text-base-content/60 mt-2">
            Add these tags to the &lt;head&gt; section of your HTML
          </div>
        </div>
      </div>

      <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
        <div className="card-body">
          <h3 className="text-lg font-bold mb-2">Testing Tools</h3>
          <ul className="text-sm space-y-1 opacity-90">
            <li>• Facebook Debugger: facebook.com/sharing/debugger</li>
            <li>• Twitter Card Validator: cards-dev.twitter.com/validator</li>
            <li>• LinkedIn Inspector: linkedin.com/post-inspector</li>
          </ul>
        </div>
      </div>

      <TipJar />
    </div>
  )
}

