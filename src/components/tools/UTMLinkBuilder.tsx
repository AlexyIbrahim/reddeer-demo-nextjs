'use client'
import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function UTMLinkBuilder() {
  const [baseUrl, setBaseUrl] = useState('')
  const [params, setParams] = useState({
    source: '',
    medium: '',
    campaign: '',
    term: '',
    content: ''
  })
  const [copied, setCopied] = useState(false)

  const buildURL = () => {
    if (!baseUrl) return ''
    
    const url = new URL(baseUrl.startsWith('http') ? baseUrl : `https://${baseUrl}`)
    
    if (params.source) url.searchParams.set('utm_source', params.source)
    if (params.medium) url.searchParams.set('utm_medium', params.medium)
    if (params.campaign) url.searchParams.set('utm_campaign', params.campaign)
    if (params.term) url.searchParams.set('utm_term', params.term)
    if (params.content) url.searchParams.set('utm_content', params.content)
    
    return url.toString()
  }

  const copyURL = async () => {
    const url = buildURL()
    if (url) {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const presets = [
    {
      name: 'Email Campaign',
      data: { source: 'email', medium: 'email', campaign: 'newsletter', term: '', content: '' }
    },
    {
      name: 'Social Media',
      data: { source: 'facebook', medium: 'social', campaign: 'product-launch', term: '', content: '' }
    },
    {
      name: 'Paid Ads',
      data: { source: 'google', medium: 'cpc', campaign: 'summer-sale', term: 'running-shoes', content: 'ad1' }
    }
  ]

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Base URL</h3>
          
          <div className="form-control">
            <input
              type="text"
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
              className="input input-bordered"
              placeholder="https://example.com/page"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Required Parameters</h3>
              
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Campaign Source *</span>
                </label>
                <input
                  type="text"
                  value={params.source}
                  onChange={(e) => setParams({ ...params, source: e.target.value })}
                  className="input input-bordered"
                  placeholder="google, facebook, newsletter"
                />
                <label className="label">
                  <span className="label-text-alt">Traffic source (e.g., google, newsletter, facebook)</span>
                </label>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Campaign Medium *</span>
                </label>
                <input
                  type="text"
                  value={params.medium}
                  onChange={(e) => setParams({ ...params, medium: e.target.value })}
                  className="input input-bordered"
                  placeholder="email, social, cpc"
                />
                <label className="label">
                  <span className="label-text-alt">Marketing medium (e.g., cpc, email, social)</span>
                </label>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Campaign Name *</span>
                </label>
                <input
                  type="text"
                  value={params.campaign}
                  onChange={(e) => setParams({ ...params, campaign: e.target.value })}
                  className="input input-bordered"
                  placeholder="summer-sale, product-launch"
                />
                <label className="label">
                  <span className="label-text-alt">Campaign identifier</span>
                </label>
              </div>
            </div>
          </div>

          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Optional Parameters</h3>
              
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Campaign Term</span>
                </label>
                <input
                  type="text"
                  value={params.term}
                  onChange={(e) => setParams({ ...params, term: e.target.value })}
                  className="input input-bordered"
                  placeholder="paid-keywords"
                />
                <label className="label">
                  <span className="label-text-alt">For paid search keywords</span>
                </label>
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Campaign Content</span>
                </label>
                <input
                  type="text"
                  value={params.content}
                  onChange={(e) => setParams({ ...params, content: e.target.value })}
                  className="input input-bordered"
                  placeholder="banner-ad, text-link"
                />
                <label className="label">
                  <span className="label-text-alt">For A/B testing different ads</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">Generated URL</h3>
                <button
                  onClick={copyURL}
                  className="btn btn-primary btn-sm gap-2"
                  disabled={!buildURL()}
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="form-control">
                <textarea
                  value={buildURL()}
                  readOnly
                  className="textarea textarea-bordered font-mono text-sm h-32 bg-base-100"
                  placeholder="Enter base URL and parameters to generate tracking link..."
                />
              </div>
            </div>
          </div>

          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Quick Presets</h3>
              
              <div className="space-y-2">
                {presets.map((preset, index) => (
                  <button
                    key={index}
                    onClick={() => setParams(preset.data)}
                    className="btn btn-outline btn-sm btn-block justify-start"
                  >
                    {preset.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
            <div className="card-body">
              <h3 className="text-lg font-bold mb-2">UTM Best Practices</h3>
              <ul className="text-sm space-y-1 opacity-90">
                <li>• Use consistent naming conventions (lowercase, hyphens)</li>
                <li>• Always include source, medium, and campaign</li>
                <li>• Track different ad variations with content parameter</li>
                <li>• Use term parameter for paid keyword tracking</li>
                <li>• Test links before launching campaigns</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <TipJar />
    </div>
  )
}

