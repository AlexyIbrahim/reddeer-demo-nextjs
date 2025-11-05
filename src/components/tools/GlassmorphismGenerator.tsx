'use client'
import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function GlassmorphismGenerator() {
  const [glass, setGlass] = useState({
    blur: 10,
    transparency: 0.25,
    borderOpacity: 0.18,
    saturation: 180,
    brightness: 120,
    background: '#ffffff'
  })
  const [copied, setCopied] = useState(false)

  const getCSSCode = () => {
    return `background: rgba(255, 255, 255, ${glass.transparency});
backdrop-filter: blur(${glass.blur}px) saturate(${glass.saturation}%) brightness(${glass.brightness}%);
-webkit-backdrop-filter: blur(${glass.blur}px) saturate(${glass.saturation}%) brightness(${glass.brightness}%);
border: 1px solid rgba(255, 255, 255, ${glass.borderOpacity});
border-radius: 12px;`
  }

  const copyCSS = async () => {
    await navigator.clipboard.writeText(getCSSCode())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const presets = [
    { name: 'Light', glass: { blur: 10, transparency: 0.25, borderOpacity: 0.18, saturation: 180, brightness: 120, background: '#ffffff' } },
    { name: 'Dark', glass: { blur: 15, transparency: 0.15, borderOpacity: 0.2, saturation: 150, brightness: 80, background: '#000000' } },
    { name: 'Strong', glass: { blur: 20, transparency: 0.35, borderOpacity: 0.25, saturation: 200, brightness: 130, background: '#ffffff' } },
    { name: 'Subtle', glass: { blur: 5, transparency: 0.15, borderOpacity: 0.1, saturation: 150, brightness: 110, background: '#ffffff' } },
  ]

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Live Preview</h3>
          
          <div
            className="relative flex items-center justify-center p-12 rounded-xl overflow-hidden"
            style={{
              background: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`,
              minHeight: '400px'
            }}
          >
            <div className="absolute inset-0">
              <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-400 rounded-full opacity-50" />
              <div className="absolute bottom-10 right-10 w-40 h-40 bg-pink-400 rounded-full opacity-50" />
              <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-blue-400 rounded-full opacity-50" />
            </div>
            
            <div
              className="relative z-10 p-8 rounded-xl"
              style={{
                background: `rgba(255, 255, 255, ${glass.transparency})`,
                backdropFilter: `blur(${glass.blur}px) saturate(${glass.saturation}%) brightness(${glass.brightness}%)`,
                WebkitBackdropFilter: `blur(${glass.blur}px) saturate(${glass.saturation}%) brightness(${glass.brightness}%)`,
                border: `1px solid rgba(255, 255, 255, ${glass.borderOpacity})`
              }}
            >
              <h2 className="text-2xl font-bold mb-2" style={{ color: glass.transparency > 0.5 ? '#1F2937' : '#FFFFFF' }}>
                Glassmorphism Effect
              </h2>
              <p className="text-sm" style={{ color: glass.transparency > 0.5 ? '#4B5563' : '#E5E7EB' }}>
                This is how your glass card will look
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Glass Properties</h3>
              
              <div className="space-y-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Blur</span>
                    <span className="label-text-alt">{glass.blur}px</span>
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="40"
                    value={glass.blur}
                    onChange={(e) => setGlass({ ...glass, blur: parseInt(e.target.value) })}
                    className="range range-primary"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Transparency</span>
                    <span className="label-text-alt">{Math.round(glass.transparency * 100)}%</span>
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={glass.transparency}
                    onChange={(e) => setGlass({ ...glass, transparency: parseFloat(e.target.value) })}
                    className="range range-primary"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Border Opacity</span>
                    <span className="label-text-alt">{Math.round(glass.borderOpacity * 100)}%</span>
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.01"
                    value={glass.borderOpacity}
                    onChange={(e) => setGlass({ ...glass, borderOpacity: parseFloat(e.target.value) })}
                    className="range range-primary"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Saturation</span>
                    <span className="label-text-alt">{glass.saturation}%</span>
                  </label>
                  <input
                    type="range"
                    min="100"
                    max="300"
                    value={glass.saturation}
                    onChange={(e) => setGlass({ ...glass, saturation: parseInt(e.target.value) })}
                    className="range range-primary"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Brightness</span>
                    <span className="label-text-alt">{glass.brightness}%</span>
                  </label>
                  <input
                    type="range"
                    min="50"
                    max="200"
                    value={glass.brightness}
                    onChange={(e) => setGlass({ ...glass, brightness: parseInt(e.target.value) })}
                    className="range range-primary"
                  />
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
                    onClick={() => setGlass(preset.glass)}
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
                <pre className="text-xs font-mono whitespace-pre-wrap">{getCSSCode()}</pre>
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
            <div className="card-body">
              <h3 className="text-lg font-bold mb-2">Browser Support</h3>
              <ul className="text-sm space-y-1 opacity-90">
                <li>• Chrome/Edge: Full support ✓</li>
                <li>• Safari: Full support ✓</li>
                <li>• Firefox: Requires flag in older versions</li>
                <li>• Use -webkit-backdrop-filter for Safari</li>
                <li>• Works best on colorful backgrounds</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:col-span-2">
        <TipJar />
      </div>
    </div>
  )
}

