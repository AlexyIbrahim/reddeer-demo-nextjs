'use client'
import { AlertCircle, Check, Copy, Download } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function JSONFormatter() {
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const [indentSize, setIndentSize] = useState(2)

  const formatJSON = () => {
    try {
      const parsed = JSON.parse(input)
      const formatted = JSON.stringify(parsed, null, indentSize)
      setOutput(formatted)
      setError('')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Invalid JSON')
      setOutput('')
    }
  }

  const minifyJSON = () => {
    try {
      const parsed = JSON.parse(input)
      const minified = JSON.stringify(parsed)
      setOutput(minified)
      setError('')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Invalid JSON')
      setOutput('')
    }
  }

  const validateJSON = () => {
    try {
      JSON.parse(input)
      setError('')
      setOutput('✓ Valid JSON')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Invalid JSON')
      setOutput('')
    }
  }

  const copyToClipboard = async () => {
    if (output) {
      await navigator.clipboard.writeText(output)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const downloadJSON = () => {
    if (output) {
      const blob = new Blob([output], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.download = 'formatted.json'
      link.href = url
      link.click()
      URL.revokeObjectURL(url)
    }
  }

  const loadSample = () => {
    const sample = {
      name: "John Doe",
      age: 30,
      email: "john@example.com",
      address: {
        street: "123 Main St",
        city: "New York",
        country: "USA"
      },
      hobbies: ["reading", "coding", "traveling"],
      active: true
    }
    setInput(JSON.stringify(sample))
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-6">
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Input JSON</h3>
            
            <div className="form-control">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="textarea textarea-bordered font-mono text-sm h-96"
                placeholder='{"name": "value", "array": [1, 2, 3]}'
              />
            </div>

            <button
              onClick={loadSample}
              className="btn btn-outline btn-sm mt-2"
            >
              Load Sample JSON
            </button>
          </div>
        </div>

        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Actions</h3>
            
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={formatJSON}
                className="btn btn-primary"
                disabled={!input.trim()}
              >
                Format
              </button>
              <button
                onClick={minifyJSON}
                className="btn btn-secondary"
                disabled={!input.trim()}
              >
                Minify
              </button>
              <button
                onClick={validateJSON}
                className="btn btn-accent col-span-2"
                disabled={!input.trim()}
              >
                Validate Only
              </button>
            </div>
          </div>
        </div>

        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Formatting Options</h3>
            
            <div className="form-control">
              <label className="label">
                <span className="label-text">Indentation Size</span>
              </label>
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  min="2"
                  max="8"
                  step="2"
                  value={indentSize}
                  onChange={(e) => setIndentSize(parseInt(e.target.value))}
                  className="range range-primary flex-1"
                />
                <div className="badge badge-lg badge-primary font-bold">{indentSize}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Output</h3>
              <div className="flex gap-2">
                {output && !error && (
                  <>
                    <button
                      onClick={copyToClipboard}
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
                      onClick={downloadJSON}
                      className="btn btn-sm btn-ghost gap-2"
                    >
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                  </>
                )}
              </div>
            </div>
            
            {error ? (
              <div className="alert alert-error">
                <AlertCircle className="w-5 h-5" />
                <div>
                  <div className="font-bold">Invalid JSON</div>
                  <div className="text-sm">{error}</div>
                </div>
              </div>
            ) : output ? (
              <div className="form-control">
                <textarea
                  value={output}
                  readOnly
                  className="textarea textarea-bordered font-mono text-sm h-96 bg-base-100"
                />
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">{ }</div>
                <p className="text-base-content/60">
                  Enter JSON and click an action button
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
          <div className="card-body">
            <h3 className="text-lg font-bold mb-2">Tips</h3>
            <ul className="text-sm space-y-1 opacity-90">
              <li>• Format: Beautify JSON with proper indentation</li>
              <li>• Minify: Remove whitespace to reduce size</li>
              <li>• Validate: Check if JSON syntax is correct</li>
              <li>• All processing happens in your browser</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <TipJar />
      </div>
    </div>
  )
}

