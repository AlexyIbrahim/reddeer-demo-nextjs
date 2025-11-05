'use client'
import { AlertCircle } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function JWTDecoder() {
  const [token, setToken] = useState('')
  const [decoded, setDecoded] = useState<{ header: Record<string, unknown>; payload: Record<string, unknown>; signature: string } | null>(null)
  const [error, setError] = useState('')

  const decodeJWT = (jwt: string) => {
    try {
      const parts = jwt.split('.')
      if (parts.length !== 3) {
        throw new Error('Invalid JWT format. JWT must have 3 parts separated by dots.')
      }

      const header = JSON.parse(atob(parts[0].replace(/-/g, '+').replace(/_/g, '/')))
      const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')))
      const signature = parts[2]

      setDecoded({ header, payload, signature })
      setError('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to decode JWT')
      setDecoded(null)
    }
  }

  const handleTokenChange = (value: string) => {
    setToken(value)
    if (value) {
      decodeJWT(value)
    } else {
      setDecoded(null)
      setError('')
    }
  }

  const formatDate = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleString()
  }

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Paste JWT Token</h3>
          
          <div className="form-control">
            <textarea
              value={token}
              onChange={(e) => handleTokenChange(e.target.value)}
              className="textarea textarea-bordered font-mono text-xs h-32"
              placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
            />
          </div>

          {error && (
            <div className="alert alert-error mt-4">
              <AlertCircle className="w-5 h-5" />
              <span>{error}</span>
            </div>
          )}
        </div>
      </div>

      {decoded && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
              <div className="card-body">
                <h3 className="text-xl font-bold mb-4 text-primary">Header</h3>
                
                <div className="bg-base-100 rounded-lg p-4">
                  <pre className="text-xs overflow-x-auto">
                    {JSON.stringify(decoded.header, null, 2)}
                  </pre>
                </div>

                {'alg' in decoded.header && (
                  <div className="mt-4">
                    <div className="badge badge-primary">Algorithm: {String(decoded.header.alg)}</div>
                    {'typ' in decoded.header && <div className="badge badge-secondary ml-2">Type: {String(decoded.header.typ)}</div>}
                  </div>
                )}
              </div>
            </div>

            <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
              <div className="card-body">
                <h3 className="text-xl font-bold mb-4 text-secondary">Payload</h3>
                
                <div className="bg-base-100 rounded-lg p-4 max-h-96 overflow-y-auto">
                  <pre className="text-xs overflow-x-auto">
                    {JSON.stringify(decoded.payload, null, 2)}
                  </pre>
                </div>

                {('exp' in decoded.payload || 'iat' in decoded.payload) && (
                  <div className="mt-4 space-y-2">
                    {'iat' in decoded.payload && typeof decoded.payload.iat === 'number' && (
                      <div className="text-sm">
                        <span className="font-semibold">Issued At:</span> {formatDate(decoded.payload.iat)}
                      </div>
                    )}
                    {'exp' in decoded.payload && typeof decoded.payload.exp === 'number' && (
                      <div className="text-sm">
                        <span className="font-semibold">Expires At:</span> {formatDate(decoded.payload.exp)}
                        {decoded.payload.exp * 1000 < Date.now() && (
                          <span className="badge badge-error badge-sm ml-2">Expired</span>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4 text-accent">Signature</h3>
              
              <div className="bg-base-100 rounded-lg p-4">
                <code className="text-xs break-all">{decoded.signature}</code>
              </div>

              <div className="alert alert-warning mt-4">
                <AlertCircle className="w-5 h-5" />
                <span className="text-sm">This tool only decodes the token. It does NOT verify the signature.</span>
              </div>
            </div>
          </div>
        </>
      )}

      <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
        <div className="card-body">
          <h3 className="text-lg font-bold mb-2">Security Notice</h3>
          <p className="text-sm opacity-90">
            All decoding happens in your browser. Your JWT tokens are never sent to any server. 
            However, be cautious when pasting JWTs that contain sensitive information on shared computers.
          </p>
        </div>
      </div>

      <TipJar />
    </div>
  )
}

