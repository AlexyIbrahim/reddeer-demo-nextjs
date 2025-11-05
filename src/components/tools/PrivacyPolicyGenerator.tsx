'use client'
import { Download } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function PrivacyPolicyGenerator() {
  const [data, setData] = useState({
    companyName: '',
    websiteUrl: '',
    email: '',
    country: '',
    collectsPersonalInfo: true,
    usesCookies: true,
    usesAnalytics: true,
    allowsThirdParty: false,
    effectiveDate: new Date().toISOString().split('T')[0]
  })

  const loadPreset = (type: 'open' | 'moderate') => {
    if (type === 'open') {
      setData({ ...data, collectsPersonalInfo: false, usesCookies: false, usesAnalytics: false, allowsThirdParty: false })
    } else {
      setData({ ...data, collectsPersonalInfo: true, usesCookies: true, usesAnalytics: true, allowsThirdParty: true })
    }
  }

  const generatePolicy = () => {
    return `PRIVACY POLICY

Last updated: ${data.effectiveDate}

This Privacy Policy describes how ${data.companyName || '[Your Company]'} ("we", "us", or "our") collects, uses, and protects your information when you visit ${data.websiteUrl || '[website URL]'}.

1. INFORMATION WE COLLECT

${data.collectsPersonalInfo ? 'We may collect personal information that you voluntarily provide to us when you register on the website, express an interest in obtaining information about us or our products and services, or otherwise contact us.' : 'We do not collect personal information.'}

Types of information we may collect include:
- Name and contact information (email address, phone number)
- Usage data and analytics
${data.usesCookies ? '- Cookie data and similar tracking technologies' : ''}

2. HOW WE USE YOUR INFORMATION

We use the information we collect to:
- Provide, operate, and maintain our website
- Improve, personalize, and expand our website
- Understand and analyze how you use our website
- Develop new products, services, features, and functionality
- Communicate with you for customer service and support

${data.usesAnalytics ? `3. ANALYTICS

We use analytics tools to help us measure traffic and usage trends. These tools collect information sent by your device or our website, including the web pages you visit and other information that assists us in improving the website.` : ''}

${data.usesCookies ? `4. COOKIES AND TRACKING TECHNOLOGIES

We use cookies and similar tracking technologies to track activity on our website and store certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.` : ''}

${data.allowsThirdParty ? `5. THIRD-PARTY SERVICES

We may employ third-party companies and individuals to facilitate our service, provide service on our behalf, or assist us in analyzing how our service is used. These third parties have access to your personal information only to perform these tasks on our behalf.` : ''}

6. DATA SECURITY

We implement appropriate technical and organizational security measures to protect your personal information. However, no method of transmission over the internet is 100% secure.

7. YOUR RIGHTS

You have the right to:
- Access your personal information
- Correct inaccurate data
- Request deletion of your data
- Object to processing of your data
- Request restriction of processing

8. CHILDREN'S PRIVACY

Our website does not address anyone under the age of 13. We do not knowingly collect personal information from children under 13.

9. CHANGES TO THIS PRIVACY POLICY

We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.

10. CONTACT US

If you have any questions about this Privacy Policy, please contact us:
- Email: ${data.email || '[email address]'}
- Website: ${data.websiteUrl || '[website URL]'}

---

This privacy policy was generated using RedDeer's Privacy Policy Generator (https://reddeer.ai/tools/privacy-policy).`
  }

  const downloadPolicy = () => {
    const blob = new Blob([generatePolicy()], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.download = 'privacy-policy.txt'
    link.href = url
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-6">
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Company Information</h3>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Company Name *</span>
              </label>
              <input
                type="text"
                value={data.companyName}
                onChange={(e) => setData({ ...data, companyName: e.target.value })}
                className="input input-bordered"
                placeholder="Your Company Name"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Website URL *</span>
              </label>
              <input
                type="url"
                value={data.websiteUrl}
                onChange={(e) => setData({ ...data, websiteUrl: e.target.value })}
                className="input input-bordered"
                placeholder="https://example.com"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Contact Email *</span>
              </label>
              <input
                type="email"
                value={data.email}
                onChange={(e) => setData({ ...data, email: e.target.value })}
                className="input input-bordered"
                placeholder="privacy@example.com"
              />
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Country</span>
              </label>
              <input
                type="text"
                value={data.country}
                onChange={(e) => setData({ ...data, country: e.target.value })}
                className="input input-bordered"
                placeholder="United States"
              />
            </div>
          </div>
        </div>

        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Privacy Practices</h3>
            
            <div className="space-y-3">
              <div className="form-control">
                <label className="label cursor-pointer">
                  <span className="label-text font-semibold">Collects Personal Information</span>
                  <input
                    type="checkbox"
                    checked={data.collectsPersonalInfo}
                    onChange={(e) => setData({ ...data, collectsPersonalInfo: e.target.checked })}
                    className="checkbox checkbox-primary"
                  />
                </label>
              </div>

              <div className="form-control">
                <label className="label cursor-pointer">
                  <span className="label-text font-semibold">Uses Cookies</span>
                  <input
                    type="checkbox"
                    checked={data.usesCookies}
                    onChange={(e) => setData({ ...data, usesCookies: e.target.checked })}
                    className="checkbox checkbox-primary"
                  />
                </label>
              </div>

              <div className="form-control">
                <label className="label cursor-pointer">
                  <span className="label-text font-semibold">Uses Analytics (Google, etc.)</span>
                  <input
                    type="checkbox"
                    checked={data.usesAnalytics}
                    onChange={(e) => setData({ ...data, usesAnalytics: e.target.checked })}
                    className="checkbox checkbox-primary"
                  />
                </label>
              </div>

              <div className="form-control">
                <label className="label cursor-pointer">
                  <span className="label-text font-semibold">Shares with Third Parties</span>
                  <input
                    type="checkbox"
                    checked={data.allowsThirdParty}
                    onChange={(e) => setData({ ...data, allowsThirdParty: e.target.checked })}
                    className="checkbox checkbox-primary"
                  />
                </label>
              </div>
            </div>
          </div>
        </div>

        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Quick Start</h3>
            <p className="text-sm text-base-content/70 mb-4">
              Not sure what to choose? Try a preset:
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => loadPreset('open')} className="btn btn-outline btn-sm">
                Basic Website
              </button>
              <button onClick={() => loadPreset('moderate')} className="btn btn-outline btn-sm">
                E-commerce
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Generated Policy</h3>
              <button
                onClick={downloadPolicy}
                className="btn btn-primary btn-sm gap-2"
              >
                <Download className="w-4 h-4" />
                Download
              </button>
            </div>

            <div className="form-control">
              <textarea
                value={generatePolicy()}
                readOnly
                className="textarea textarea-bordered font-mono text-xs h-[600px] bg-base-100"
              />
            </div>
          </div>
        </div>

        <div className="alert alert-warning">
          <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span className="text-sm">This is a basic template. Please review and customize it with a legal professional.</span>
        </div>

        <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
          <div className="card-body">
            <h3 className="text-lg font-bold mb-2">Important Note</h3>
            <p className="text-sm opacity-90">
              This generator provides a basic privacy policy template. Laws vary by country and industry. 
              We recommend consulting with a legal professional to ensure compliance with applicable regulations 
              (GDPR, CCPA, etc.).
            </p>
          </div>
        </div>
      </div>

      <div className="lg:col-span-2">
        <TipJar />
      </div>
    </div>
  )
}

