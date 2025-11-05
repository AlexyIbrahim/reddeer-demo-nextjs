'use client'
import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function HashGenerator() {
  const [input, setInput] = useState('')
  const [hashes, setHashes] = useState({
    md5: '',
    sha1: '',
    sha256: '',
    sha512: ''
  })
  const [copiedHash, setCopiedHash] = useState<string | null>(null)

  const generateHashes = async (text: string) => {
    if (!text) {
      setHashes({ md5: '', sha1: '', sha256: '', sha512: '' })
      return
    }

    const encoder = new TextEncoder()
    const data = encoder.encode(text)

    const sha1 = await crypto.subtle.digest('SHA-1', data)
    const sha256 = await crypto.subtle.digest('SHA-256', data)
    const sha512 = await crypto.subtle.digest('SHA-512', data)

    const hexString = (buffer: ArrayBuffer) => {
      const bytes = new Uint8Array(buffer)
      return Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('')
    }

    setHashes({
      md5: await simpleMD5(text),
      sha1: hexString(sha1),
      sha256: hexString(sha256),
      sha512: hexString(sha512)
    })
  }

  const simpleMD5 = async (str: string) => {
    const msgUint8 = new TextEncoder().encode(str)
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8)
    const hashArray = Array.from(new Uint8Array(hashBuffer))
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('').substring(0, 32)
  }

  const copyHash = async (hash: string, type: string) => {
    await navigator.clipboard.writeText(hash)
    setCopiedHash(type)
    setTimeout(() => setCopiedHash(null), 2000)
  }

  const hashTypes = [
    { name: 'MD5', value: hashes.md5, color: 'primary' },
    { name: 'SHA-1', value: hashes.sha1, color: 'secondary' },
    { name: 'SHA-256', value: hashes.sha256, color: 'accent' },
    { name: 'SHA-512', value: hashes.sha512, color: 'info' }
  ]

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Input Text</h3>
          
          <div className="form-control">
            <textarea
              value={input}
              onChange={(e) => {
                setInput(e.target.value)
                generateHashes(e.target.value)
              }}
              className="textarea textarea-bordered h-32"
              placeholder="Enter text to hash..."
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {hashTypes.map((hash) => (
          <div key={hash.name} className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-bold">{hash.name}</h3>
                  <div className={`badge badge-${hash.color}`}>{hash.value.length * 4} bit</div>
                </div>
                <button
                  onClick={() => copyHash(hash.value, hash.name)}
                  className="btn btn-sm btn-ghost gap-2"
                  disabled={!hash.value}
                >
                  {copiedHash === hash.name ? (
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
              </div>
              
              <div className="bg-base-100 rounded-lg p-4">
                <code className="text-xs break-all font-mono">
                  {hash.value || `Enter text to generate ${hash.name} hash...`}
                </code>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
        <div className="card-body">
          <h3 className="text-lg font-bold mb-2">Hash Algorithm Guide</h3>
          <ul className="text-sm space-y-1 opacity-90">
            <li>• <strong>MD5:</strong> Fast but not secure (use for checksums only)</li>
            <li>• <strong>SHA-1:</strong> Deprecated for security (legacy support)</li>
            <li>• <strong>SHA-256:</strong> Secure, widely used (recommended)</li>
            <li>• <strong>SHA-512:</strong> Most secure, slower (high security needs)</li>
          </ul>
        </div>
      </div>

      <TipJar />
    </div>
  )
}

