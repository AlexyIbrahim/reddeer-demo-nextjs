'use client'
import { AlertCircle, Check, Copy, Download } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function CSVToJSONConverter() {
  const [csv, setCSV] = useState('')
  const [json, setJSON] = useState('')
  const [error, setError] = useState('')
  const [options, setOptions] = useState({
    hasHeaders: true,
    delimiter: ',',
    format: 'array' as 'array' | 'object'
  })
  const [copied, setCopied] = useState(false)

  const parseCSV = (csvText: string) => {
    try {
      if (!csvText.trim()) {
        setJSON('')
        setError('')
        return
      }

      const lines = csvText.trim().split('\n')
      if (lines.length === 0) {
        throw new Error('No data found')
      }

      const delimiter = options.delimiter
      let headers: string[] = []
      let dataLines: string[][] = []

      if (options.hasHeaders) {
        headers = lines[0].split(delimiter).map(h => h.trim())
        dataLines = lines.slice(1).map(line => line.split(delimiter).map(cell => cell.trim()))
      } else {
        headers = lines[0].split(delimiter).map((_, i) => `column${i + 1}`)
        dataLines = lines.map(line => line.split(delimiter).map(cell => cell.trim()))
      }

      const result = dataLines.map(line => {
        const obj: Record<string, string> = {}
        headers.forEach((header, i) => {
          obj[header] = line[i] || ''
        })
        return obj
      })

      setJSON(JSON.stringify(result, null, 2))
      setError('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to parse CSV')
      setJSON('')
    }
  }

  const copyJSON = async () => {
    await navigator.clipboard.writeText(json)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const downloadJSON = () => {
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.download = 'converted.json'
    link.href = url
    link.click()
    URL.revokeObjectURL(url)
  }

  const loadSample = () => {
    const sample = `name,email,age,city
John Doe,john@example.com,30,New York
Jane Smith,jane@example.com,25,Los Angeles
Bob Johnson,bob@example.com,35,Chicago`
    setCSV(sample)
    parseCSV(sample)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="space-y-6">
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">CSV Input</h3>
            
            <div className="form-control">
              <textarea
                value={csv}
                onChange={(e) => {
                  setCSV(e.target.value)
                  parseCSV(e.target.value)
                }}
                className="textarea textarea-bordered font-mono text-sm h-64"
                placeholder="name,email,age&#10;John,john@example.com,30&#10;Jane,jane@example.com,25"
              />
            </div>

            <button
              onClick={loadSample}
              className="btn btn-outline btn-sm mt-2"
            >
              Load Sample CSV
            </button>
          </div>
        </div>

        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Options</h3>
            
            <div className="form-control">
              <label className="label cursor-pointer">
                <span className="label-text font-semibold">First row is headers</span>
                <input
                  type="checkbox"
                  checked={options.hasHeaders}
                  onChange={(e) => {
                    setOptions({ ...options, hasHeaders: e.target.checked })
                    parseCSV(csv)
                  }}
                  className="checkbox checkbox-primary"
                />
              </label>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold">Delimiter</span>
              </label>
              <select
                value={options.delimiter}
                onChange={(e) => {
                  setOptions({ ...options, delimiter: e.target.value })
                  parseCSV(csv)
                }}
                className="select select-bordered"
              >
                <option value=",">Comma (,)</option>
                <option value=";">Semicolon (;)</option>
                <option value="\t">Tab (\t)</option>
                <option value="|">Pipe (|)</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">JSON Output</h3>
              <div className="flex gap-2">
                {json && (
                  <>
                    <button
                      onClick={copyJSON}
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
                <span>{error}</span>
              </div>
            ) : json ? (
              <div className="bg-base-100 rounded-lg p-4 max-h-96 overflow-y-auto">
                <pre className="text-xs">{json}</pre>
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">📊</div>
                <p className="text-base-content/60">
                  Paste CSV data to convert to JSON
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
          <div className="card-body">
            <h3 className="text-lg font-bold mb-2">Tips</h3>
            <ul className="text-sm space-y-1 opacity-90">
              <li>• First row should contain column headers</li>
              <li>• Use consistent delimiters throughout</li>
              <li>• Empty cells will be converted to empty strings</li>
              <li>• Perfect for importing data into databases or APIs</li>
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

