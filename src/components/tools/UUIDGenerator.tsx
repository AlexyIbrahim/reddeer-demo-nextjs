'use client'
import { Check, Copy, RefreshCw } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function UUIDGenerator() {
  const [uuids, setUuids] = useState<string[]>([])
  const [count, setCount] = useState(5)
  const [format, setFormat] = useState<'standard' | 'uppercase' | 'no-hyphens'>('standard')
  const [copied, setCopied] = useState(false)

  const generateUUID = () => {
    return crypto.randomUUID()
  }

  const formatUUID = (uuid: string) => {
    switch (format) {
      case 'uppercase':
        return uuid.toUpperCase()
      case 'no-hyphens':
        return uuid.replace(/-/g, '')
      default:
        return uuid
    }
  }

  const generateBatch = () => {
    const newUUIDs = Array.from({ length: count }, () => formatUUID(generateUUID()))
    setUuids(newUUIDs)
  }

  const copyAll = async () => {
    await navigator.clipboard.writeText(uuids.join('\n'))
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const copyOne = async (uuid: string) => {
    await navigator.clipboard.writeText(uuid)
  }

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Generator Settings</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Number of UUIDs</span>
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={count}
                  onChange={(e) => setCount(parseInt(e.target.value))}
                  className="range range-primary flex-1"
                />
                <div className="badge badge-lg badge-primary font-bold">{count}</div>
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Format</span>
              </label>
              <select
                value={format}
                onChange={(e) => setFormat(e.target.value as 'standard' | 'uppercase' | 'no-hyphens')}
                className="select select-bordered"
              >
                <option value="standard">Standard (lowercase with hyphens)</option>
                <option value="uppercase">Uppercase with hyphens</option>
                <option value="no-hyphens">No hyphens</option>
              </select>
            </div>
          </div>

          <button
            onClick={generateBatch}
            className="btn btn-primary btn-block gap-2 mt-4"
          >
            <RefreshCw className="w-5 h-5" />
            Generate UUIDs
          </button>
        </div>
      </div>

      {uuids.length > 0 && (
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Generated UUIDs ({uuids.length})</h3>
              <button
                onClick={copyAll}
                className="btn btn-primary btn-sm gap-2"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied All
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy All
                  </>
                )}
              </button>
            </div>

            <div className="bg-base-100 rounded-lg p-4 max-h-96 overflow-y-auto">
              <div className="space-y-2">
                {uuids.map((uuid, index) => (
                  <div key={index} className="flex items-center justify-between p-2 hover:bg-base-200 rounded group">
                    <code className="text-sm font-mono flex-1">{uuid}</code>
                    <button
                      onClick={() => copyOne(uuid)}
                      className="btn btn-ghost btn-xs opacity-0 group-hover:opacity-100"
                    >
                      <Copy className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
        <div className="card-body">
          <h3 className="text-lg font-bold mb-2">About UUIDs</h3>
          <ul className="text-sm space-y-1 opacity-90">
            <li>• Universally Unique Identifiers (Version 4)</li>
            <li>• 128-bit random numbers</li>
            <li>• Extremely low probability of collision</li>
            <li>• Perfect for database IDs, file names, session IDs</li>
            <li>• Generated using crypto.randomUUID() for security</li>
          </ul>
        </div>
      </div>

      <TipJar />
    </div>
  )
}

