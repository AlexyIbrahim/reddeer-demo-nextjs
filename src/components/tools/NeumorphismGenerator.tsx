'use client'
import { Check, Copy } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function NeumorphismGenerator() {
  const [neumorphism, setNeumorphism] = useState({
    distance: 10,
    intensity: 0.15,
    blur: 20,
    backgroundColor: '#e0e5ec',
    shape: 'flat' as 'flat' | 'concave' | 'convex',
    size: 200
  })
  const [copied, setCopied] = useState(false)

  const getCSSCode = () => {
    const lightColor = adjustColor(neumorphism.backgroundColor, neumorphism.intensity)
    const darkColor = adjustColor(neumorphism.backgroundColor, -neumorphism.intensity)
    
    let boxShadow = ''
    if (neumorphism.shape === 'flat') {
      boxShadow = `${neumorphism.distance}px ${neumorphism.distance}px ${neumorphism.blur}px ${darkColor},
       -${neumorphism.distance}px -${neumorphism.distance}px ${neumorphism.blur}px ${lightColor}`
    } else if (neumorphism.shape === 'concave') {
      boxShadow = `inset ${neumorphism.distance}px ${neumorphism.distance}px ${neumorphism.blur}px ${darkColor},
       inset -${neumorphism.distance}px -${neumorphism.distance}px ${neumorphism.blur}px ${lightColor}`
    } else {
      boxShadow = `-${neumorphism.distance}px -${neumorphism.distance}px ${neumorphism.blur}px ${lightColor},
       ${neumorphism.distance}px ${neumorphism.distance}px ${neumorphism.blur}px ${darkColor}`
    }

    return `background: ${neumorphism.backgroundColor};
border-radius: 50px;
box-shadow: ${boxShadow};`
  }

  const adjustColor = (color: string, percent: number) => {
    const num = parseInt(color.replace('#', ''), 16)
    const amt = Math.round(2.55 * percent * 100)
    const R = (num >> 16) + amt
    const G = (num >> 8 & 0x00FF) + amt
    const B = (num & 0x0000FF) + amt
    return '#' + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
      (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
      (B < 255 ? B < 1 ? 0 : B : 255))
      .toString(16).slice(1)
  }

  const copyCSS = async () => {
    await navigator.clipboard.writeText(getCSSCode())
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Live Preview</h3>
          
          <div
            className="flex items-center justify-center p-12 rounded-lg"
            style={{ backgroundColor: neumorphism.backgroundColor }}
          >
            <div
              className="flex items-center justify-center"
              style={{
                width: `${neumorphism.size}px`,
                height: `${neumorphism.size}px`,
                background: neumorphism.backgroundColor,
                borderRadius: '50px',
                boxShadow: getCSSCode().match(/box-shadow: (.+);/)?.[1] || ''
              }}
            >
              <span className="text-2xl">✨</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Shape Style</h3>
              
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setNeumorphism({ ...neumorphism, shape: 'flat' })}
                  className={`btn btn-sm ${neumorphism.shape === 'flat' ? 'btn-primary' : 'btn-outline'}`}
                >
                  Flat
                </button>
                <button
                  onClick={() => setNeumorphism({ ...neumorphism, shape: 'concave' })}
                  className={`btn btn-sm ${neumorphism.shape === 'concave' ? 'btn-primary' : 'btn-outline'}`}
                >
                  Concave
                </button>
                <button
                  onClick={() => setNeumorphism({ ...neumorphism, shape: 'convex' })}
                  className={`btn btn-sm ${neumorphism.shape === 'convex' ? 'btn-primary' : 'btn-outline'}`}
                >
                  Convex
                </button>
              </div>
            </div>
          </div>

          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Properties</h3>
              
              <div className="space-y-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Background Color</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={neumorphism.backgroundColor}
                      onChange={(e) => setNeumorphism({ ...neumorphism, backgroundColor: e.target.value })}
                      className="w-12 h-12 rounded cursor-pointer"
                    />
                    <input
                      type="text"
                      value={neumorphism.backgroundColor}
                      onChange={(e) => setNeumorphism({ ...neumorphism, backgroundColor: e.target.value })}
                      className="input input-bordered flex-1"
                    />
                  </div>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Distance</span>
                    <span className="label-text-alt">{neumorphism.distance}px</span>
                  </label>
                  <input
                    type="range"
                    min="5"
                    max="50"
                    value={neumorphism.distance}
                    onChange={(e) => setNeumorphism({ ...neumorphism, distance: parseInt(e.target.value) })}
                    className="range range-primary"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Intensity</span>
                    <span className="label-text-alt">{Math.round(neumorphism.intensity * 100)}%</span>
                  </label>
                  <input
                    type="range"
                    min="0.05"
                    max="0.5"
                    step="0.01"
                    value={neumorphism.intensity}
                    onChange={(e) => setNeumorphism({ ...neumorphism, intensity: parseFloat(e.target.value) })}
                    className="range range-primary"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Blur</span>
                    <span className="label-text-alt">{neumorphism.blur}px</span>
                  </label>
                  <input
                    type="range"
                    min="10"
                    max="60"
                    value={neumorphism.blur}
                    onChange={(e) => setNeumorphism({ ...neumorphism, blur: parseInt(e.target.value) })}
                    className="range range-primary"
                  />
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Size</span>
                    <span className="label-text-alt">{neumorphism.size}px</span>
                  </label>
                  <input
                    type="range"
                    min="100"
                    max="400"
                    value={neumorphism.size}
                    onChange={(e) => setNeumorphism({ ...neumorphism, size: parseInt(e.target.value) })}
                    className="range range-primary"
                  />
                </div>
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
              <h3 className="text-lg font-bold mb-2">Neumorphism Tips</h3>
              <ul className="text-sm space-y-1 opacity-90">
                <li>• Works best with muted, soft colors</li>
                <li>• Background color must match surrounding area</li>
                <li>• Flat: raised appearance</li>
                <li>• Concave: pressed inward effect</li>
                <li>• Convex: popping out effect</li>
                <li>• Avoid on small elements (needs space to breathe)</li>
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

