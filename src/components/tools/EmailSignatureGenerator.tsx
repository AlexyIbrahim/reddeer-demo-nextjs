'use client'
import { Check, Copy, Download } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function EmailSignatureGenerator() {
  const [data, setData] = useState({
    name: '',
    title: '',
    company: '',
    email: '',
    phone: '',
    website: '',
    address: '',
    logo: '',
    facebook: '',
    twitter: '',
    linkedin: '',
    instagram: '',
    borderColor: '#3B82F6'
  })
  const [copied, setCopied] = useState(false)

  const generateHTML = () => {
    return `<table cellpadding="0" cellspacing="0" border="0" style="font-family: Arial, sans-serif; font-size: 14px; color: #333;">
  <tr>
    <td style="padding-right: 20px; vertical-align: top;">
      ${data.logo ? `<img src="${data.logo}" alt="${data.company}" width="80" height="80" style="display: block; border-radius: 8px;">` : ''}
    </td>
    <td style="border-left: 3px solid ${data.borderColor}; padding-left: 20px;">
      <div style="margin-bottom: 10px;">
        <strong style="font-size: 16px; color: #1F2937;">${data.name || '[Your Name]'}</strong><br>
        <span style="color: #6B7280; font-size: 13px;">${data.title || '[Your Title]'}</span>${data.company ? `<br><span style="color: ${data.borderColor}; font-weight: 600;">${data.company}</span>` : ''}
      </div>
      
      ${data.email || data.phone || data.website ? `<div style="margin-bottom: 10px; font-size: 13px;">
        ${data.email ? `<div style="margin-bottom: 4px;">📧 <a href="mailto:${data.email}" style="color: #3B82F6; text-decoration: none;">${data.email}</a></div>` : ''}
        ${data.phone ? `<div style="margin-bottom: 4px;">📱 <a href="tel:${data.phone}" style="color: #3B82F6; text-decoration: none;">${data.phone}</a></div>` : ''}
        ${data.website ? `<div style="margin-bottom: 4px;">🌐 <a href="${data.website}" style="color: #3B82F6; text-decoration: none;">${data.website.replace(/^https?:\/\//, '')}</a></div>` : ''}
        ${data.address ? `<div style="margin-bottom: 4px;">📍 ${data.address}</div>` : ''}
      </div>` : ''}
      
      ${data.facebook || data.twitter || data.linkedin || data.instagram ? `<div style="margin-top: 10px;">
        ${data.linkedin ? `<a href="${data.linkedin}" style="margin-right: 8px; display: inline-block;"><img src="https://cdn-icons-png.flaticon.com/512/174/174857.png" alt="LinkedIn" width="20" height="20"></a>` : ''}
        ${data.twitter ? `<a href="${data.twitter}" style="margin-right: 8px; display: inline-block;"><img src="https://cdn-icons-png.flaticon.com/512/733/733579.png" alt="Twitter" width="20" height="20"></a>` : ''}
        ${data.facebook ? `<a href="${data.facebook}" style="margin-right: 8px; display: inline-block;"><img src="https://cdn-icons-png.flaticon.com/512/733/733547.png" alt="Facebook" width="20" height="20"></a>` : ''}
        ${data.instagram ? `<a href="${data.instagram}" style="margin-right: 8px; display: inline-block;"><img src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png" alt="Instagram" width="20" height="20"></a>` : ''}
      </div>` : ''}
    </td>
  </tr>
</table>`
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
    link.download = 'email-signature.html'
    link.href = url
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-6">
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Personal Information</h3>
            
            <div className="grid grid-cols-1 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Full Name *</span>
                </label>
                <input
                  type="text"
                  value={data.name}
                  onChange={(e) => setData({ ...data, name: e.target.value })}
                  className="input input-bordered"
                  placeholder="John Doe"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Job Title</span>
                </label>
                <input
                  type="text"
                  value={data.title}
                  onChange={(e) => setData({ ...data, title: e.target.value })}
                  className="input input-bordered"
                  placeholder="Marketing Director"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Company Name</span>
                </label>
                <input
                  type="text"
                  value={data.company}
                  onChange={(e) => setData({ ...data, company: e.target.value })}
                  className="input input-bordered"
                  placeholder="Your Company"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Logo URL</span>
                </label>
                <input
                  type="url"
                  value={data.logo}
                  onChange={(e) => setData({ ...data, logo: e.target.value })}
                  className="input input-bordered"
                  placeholder="https://example.com/logo.png"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold">Accent Color</span>
                </label>
                <div className="flex gap-2 items-center">
                  <input
                    type="color"
                    value={data.borderColor}
                    onChange={(e) => setData({ ...data, borderColor: e.target.value })}
                    className="w-16 h-12 cursor-pointer rounded border border-base-300"
                  />
                  <input
                    type="text"
                    value={data.borderColor}
                    onChange={(e) => setData({ ...data, borderColor: e.target.value })}
                    className="input input-bordered flex-1"
                    placeholder="#3B82F6"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Contact Details</h3>
            
            <div className="grid grid-cols-1 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Email *</span>
                </label>
                <input
                  type="email"
                  value={data.email}
                  onChange={(e) => setData({ ...data, email: e.target.value })}
                  className="input input-bordered"
                  placeholder="john@example.com"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Phone</span>
                </label>
                <input
                  type="tel"
                  value={data.phone}
                  onChange={(e) => setData({ ...data, phone: e.target.value })}
                  className="input input-bordered"
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Website</span>
                </label>
                <input
                  type="url"
                  value={data.website}
                  onChange={(e) => setData({ ...data, website: e.target.value })}
                  className="input input-bordered"
                  placeholder="https://example.com"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Address</span>
                </label>
                <input
                  type="text"
                  value={data.address}
                  onChange={(e) => setData({ ...data, address: e.target.value })}
                  className="input input-bordered"
                  placeholder="123 Business St, City, State"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Social Media</h3>
            
            <div className="grid grid-cols-1 gap-4">
              <input
                type="url"
                value={data.linkedin}
                onChange={(e) => setData({ ...data, linkedin: e.target.value })}
                className="input input-bordered"
                placeholder="LinkedIn URL"
              />
              <input
                type="url"
                value={data.twitter}
                onChange={(e) => setData({ ...data, twitter: e.target.value })}
                className="input input-bordered"
                placeholder="Twitter/X URL"
              />
              <input
                type="url"
                value={data.facebook}
                onChange={(e) => setData({ ...data, facebook: e.target.value })}
                className="input input-bordered"
                placeholder="Facebook URL"
              />
              <input
                type="url"
                value={data.instagram}
                onChange={(e) => setData({ ...data, instagram: e.target.value })}
                className="input input-bordered"
                placeholder="Instagram URL"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Preview</h3>
            
            <div className="bg-white p-6 rounded-lg" dangerouslySetInnerHTML={{ __html: generateHTML() }} />
          </div>
        </div>

        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">HTML Code</h3>
              <div className="flex gap-2">
                <button
                  onClick={copyHTML}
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
                  onClick={downloadHTML}
                  className="btn btn-sm btn-ghost gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download
                </button>
              </div>
            </div>

            <textarea
              value={generateHTML()}
              readOnly
              className="textarea textarea-bordered font-mono text-xs h-48 bg-base-100"
            />
          </div>
        </div>

        <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
          <div className="card-body">
            <h3 className="text-lg font-bold mb-2">How to Use</h3>
            <ul className="text-sm space-y-1 opacity-90">
              <li>• Copy the HTML code</li>
              <li>• Paste into your email client signature settings</li>
              <li>• Gmail: Settings → Signature</li>
              <li>• Outlook: File → Options → Mail → Signatures</li>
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

