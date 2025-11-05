'use client'
import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function MetaTagsGenerator() {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    keywords: '',
    author: '',
    url: '',
    image: '',
    siteName: '',
    twitterHandle: '',
    type: 'website',
    locale: 'en_US'
  })
  const [copied, setCopied] = useState(false)

  const generateMetaTags = () => {
    const tags: string[] = []
    
    if (formData.title) {
      tags.push(`<title>${formData.title}</title>`)
      tags.push(`<meta name="title" content="${formData.title}">`)
    }
    if (formData.description) {
      tags.push(`<meta name="description" content="${formData.description}">`)
    }
    if (formData.keywords) {
      tags.push(`<meta name="keywords" content="${formData.keywords}">`)
    }
    if (formData.author) {
      tags.push(`<meta name="author" content="${formData.author}">`)
    }
    
    tags.push(`<meta name="robots" content="index, follow">`)
    tags.push(`<meta name="viewport" content="width=device-width, initial-scale=1.0">`)
    tags.push(`<meta charset="UTF-8">`)
    
    if (formData.title || formData.description || formData.image) {
      tags.push('')
      tags.push('<!-- Open Graph / Facebook -->')
      tags.push(`<meta property="og:type" content="${formData.type}">`)
      if (formData.url) tags.push(`<meta property="og:url" content="${formData.url}">`)
      if (formData.title) tags.push(`<meta property="og:title" content="${formData.title}">`)
      if (formData.description) tags.push(`<meta property="og:description" content="${formData.description}">`)
      if (formData.image) tags.push(`<meta property="og:image" content="${formData.image}">`)
      if (formData.siteName) tags.push(`<meta property="og:site_name" content="${formData.siteName}">`)
      if (formData.locale) tags.push(`<meta property="og:locale" content="${formData.locale}">`)
    }
    
    if (formData.title || formData.description || formData.image) {
      tags.push('')
      tags.push('<!-- Twitter -->')
      tags.push(`<meta name="twitter:card" content="summary_large_image">`)
      if (formData.url) tags.push(`<meta name="twitter:url" content="${formData.url}">`)
      if (formData.title) tags.push(`<meta name="twitter:title" content="${formData.title}">`)
      if (formData.description) tags.push(`<meta name="twitter:description" content="${formData.description}">`)
      if (formData.image) tags.push(`<meta name="twitter:image" content="${formData.image}">`)
      if (formData.twitterHandle) tags.push(`<meta name="twitter:creator" content="${formData.twitterHandle}">`)
    }
    
    return tags.join('\n')
  }

  const copyTags = async () => {
    await navigator.clipboard.writeText(generateMetaTags())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-6">
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Basic Information</h3>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Page Title *</span>
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="input input-bordered"
                placeholder="Your Amazing Website"
                maxLength={60}
              />
              <label className="label">
                <span className="label-text-alt">{formData.title.length}/60 characters</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Description *</span>
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="textarea textarea-bordered"
                placeholder="A brief description of your page..."
                rows={3}
                maxLength={160}
              />
              <label className="label">
                <span className="label-text-alt">{formData.description.length}/160 characters</span>
              </label>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Keywords</span>
              </label>
              <input
                type="text"
                value={formData.keywords}
                onChange={(e) => setFormData({ ...formData, keywords: e.target.value })}
                className="input input-bordered"
                placeholder="keyword1, keyword2, keyword3"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Author</span>
              </label>
              <input
                type="text"
                value={formData.author}
                onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                className="input input-bordered"
                placeholder="Your Name or Company"
              />
            </div>
          </div>
        </div>

        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Social Media</h3>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Page URL</span>
              </label>
              <input
                type="url"
                value={formData.url}
                onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                className="input input-bordered"
                placeholder="https://example.com/page"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Preview Image URL</span>
              </label>
              <input
                type="url"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                className="input input-bordered"
                placeholder="https://example.com/image.jpg"
              />
              <label className="label">
                <span className="label-text-alt">Recommended: 1200x630px</span>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Site Name</span>
                </label>
                <input
                  type="text"
                  value={formData.siteName}
                  onChange={(e) => setFormData({ ...formData, siteName: e.target.value })}
                  className="input input-bordered"
                  placeholder="Your Site"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Content Type</span>
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="select select-bordered"
                >
                  <option value="website">Website</option>
                  <option value="article">Article</option>
                  <option value="product">Product</option>
                </select>
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Twitter Handle</span>
              </label>
              <input
                type="text"
                value={formData.twitterHandle}
                onChange={(e) => setFormData({ ...formData, twitterHandle: e.target.value })}
                className="input input-bordered"
                placeholder="@yourusername"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Generated Meta Tags</h3>
              <button
                onClick={copyTags}
                className="btn btn-primary btn-sm gap-2"
                disabled={!formData.title}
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
                value={generateMetaTags()}
                readOnly
                className="textarea textarea-bordered font-mono text-xs h-96 bg-base-100"
                placeholder="Fill in the form to generate meta tags..."
              />
            </div>
          </div>
        </div>

        {formData.image && (
          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Preview Image</h3>
              <img src={formData.image} alt="Preview" className="w-full rounded-lg" onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none'
              }} />
            </div>
          </div>
        )}

        <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
          <div className="card-body">
            <h3 className="text-lg font-bold mb-2">SEO Tips</h3>
            <ul className="text-sm space-y-1 opacity-90">
              <li>• Keep titles under 60 characters</li>
              <li>• Keep descriptions between 150-160 characters</li>
              <li>• Use relevant, specific keywords</li>
              <li>• Image should be 1200x630px for best results</li>
              <li>• Test your meta tags before publishing</li>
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

