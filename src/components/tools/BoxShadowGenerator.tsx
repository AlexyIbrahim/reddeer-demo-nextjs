'use client'
import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function BoxShadowGenerator() {
  const [shadow, setShadow] = useState({
    horizontalOffset: 0,
    verticalOffset: 8,
    blurRadius: 16,
    spreadRadius: 0,
    color: '#000000',
    opacity: 0.2,
    inset: false
  })
  const [copied, setCopied] = useState(false)

  const getCSSCode = () => {
    const rgba = `rgba(0, 0, 0, ${shadow.opacity})`
    const shadowStr = `${shadow.inset ? 'inset ' : ''}${shadow.horizontalOffset}px ${shadow.verticalOffset}px ${shadow.blurRadius}px ${shadow.spreadRadius}px ${rgba}`
    return `box-shadow: ${shadowStr};`
  }

  const copyCSS = async () => {
    await navigator.clipboard.writeText(getCSSCode())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const presets = [
    { name: 'Subtle', shadow: { horizontalOffset: 0, verticalOffset: 1, blurRadius: 3, spreadRadius: 0, color: '#000000', opacity: 0.1, inset: false } },
    { name: 'Card', shadow: { horizontalOffset: 0, verticalOffset: 4, blurRadius: 6, spreadRadius: -1, color: '#000000', opacity: 0.1, inset: false } },
    { name: 'Elevated', shadow: { horizontalOffset: 0, verticalOffset: 10, blurRadius: 25, spreadRadius: -5, color: '#000000', opacity: 0.2, inset: false } },
    { name: 'Inner', shadow: { horizontalOffset: 0, verticalOffset: 2, blurRadius: 4, spreadRadius: 0, color: '#000000', opacity: 0.15, inset: true } },
    { name: 'Soft', shadow: { horizontalOffset: 0, verticalOffset: 8, blurRadius: 16, spreadRadius: 0, color: '#000000', opacity: 0.15, inset: false } },
  ]

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Live Preview</h3>
          
          <div className="flex items-center justify-center p-12 bg-gradient-to-br from-base-100 to-base-300 rounded-lg">
            <div
              className="w-48 h-48 bg-white rounded-2xl"
              style={{ boxShadow: getCSSCode().replace('box-shadow: ', '').replace(';', '') }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Shadow Properties</h3>
              
              <div className="space-y-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Horizontal Offset</span>
                    <span className="label-text-alt">{shadow.horizontalOffset}px</span>
                  </label>
                  <input
                    type="range"
                    min="-50"
                    max="50"
                    value={shadow.horizontalOffset}
                    onChange={(e) => setShadow({ ...shadow, horizontalOffset: parseInt(e.target.value) })}
                    className="range range-primary"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Vertical Offset</span>
                    <span className="label-text-alt">{shadow.verticalOffset}px</span>
                  </label>
                  <input
                    type="range"
                    min="-50"
                    max="50"
                    value={shadow.verticalOffset}
                    onChange={(e) => setShadow({ ...shadow, verticalOffset: parseInt(e.target.value) })}
                    className="range range-primary"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Blur Radius</span>
                    <span className="label-text-alt">{shadow.blurRadius}px</span>
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={shadow.blurRadius}
                    onChange={(e) => setShadow({ ...shadow, blurRadius: parseInt(e.target.value) })}
                    className="range range-primary"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Spread Radius</span>
                    <span className="label-text-alt">{shadow.spreadRadius}px</span>
                  </label>
                  <input
                    type="range"
                    min="-50"
                    max="50"
                    value={shadow.spreadRadius}
                    onChange={(e) => setShadow({ ...shadow, spreadRadius: parseInt(e.target.value) })}
                    className="range range-primary"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Opacity</span>
                    <span className="label-text-alt">{Math.round(shadow.opacity * 100)}%</span>
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={shadow.opacity}
                    onChange={(e) => setShadow({ ...shadow, opacity: parseFloat(e.target.value) })}
                    className="range range-primary"
                  />
                </div>

                <div className="form-control">
                  <label className="label cursor-pointer">
                    <span className="label-text font-semibold">Inset Shadow</span>
                    <input
                      type="checkbox"
                      checked={shadow.inset}
                      onChange={(e) => setShadow({ ...shadow, inset: e.target.checked })}
                      className="checkbox checkbox-primary"
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Presets</h3>
              
              <div className="grid grid-cols-2 gap-2">
                {presets.map((preset, index) => (
                  <button
                    key={index}
                    onClick={() => setShadow(preset.shadow)}
                    className="btn btn-outline btn-sm"
                  >
                    {preset.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">CSS Code</h3>
                <button
                  onClick={copyCSS}
                  className="btn btn-primary btn-sm gap-2"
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

              <div className="bg-base-100 rounded-lg p-4">
                <code className="text-sm font-mono break-all">{getCSSCode()}</code>
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
            <div className="card-body">
              <h3 className="text-lg font-bold mb-2">Tips</h3>
              <ul className="text-sm space-y-1 opacity-90">
                <li>• Positive values move shadow down/right</li>
                <li>• Negative values move shadow up/left</li>
                <li>• Blur radius creates the soft edge effect</li>
                <li>• Spread makes shadow larger/smaller</li>
                <li>• Inset creates inner shadow effect</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-3">
        <TipJar />
      </div>
    </div>
  )
}

