'use client'
import { Check, Copy, RefreshCw } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function GradientGenerator() {
  const [gradient, setGradient] = useState({
    type: 'linear' as 'linear' | 'radial',
    angle: 90,
    colors: [
      { color: '#667eea', position: 0 },
      { color: '#764ba2', position: 100 }
    ]
  })
  const [copied, setCopied] = useState(false)

  const generateRandomGradient = () => {
    const randomColor = () => '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0')
    const numColors = Math.floor(Math.random() * 2) + 2
    const colors = Array.from({ length: numColors }, (_, i) => ({
      color: randomColor(),
      position: (i / (numColors - 1)) * 100
    }))
    
    setGradient({
      ...gradient,
      colors,
      angle: Math.floor(Math.random() * 360)
    })
  }

  const addColor = () => {
    const newColors = [...gradient.colors, {
      color: '#000000',
      position: 50
    }].sort((a, b) => a.position - b.position)
    setGradient({ ...gradient, colors: newColors })
  }

  const removeColor = (index: number) => {
    if (gradient.colors.length > 2) {
      const newColors = gradient.colors.filter((_, i) => i !== index)
      setGradient({ ...gradient, colors: newColors })
    }
  }

  const updateColor = (index: number, field: 'color' | 'position', value: string | number) => {
    const newColors = [...gradient.colors]
    newColors[index] = { ...newColors[index], [field]: value }
    setGradient({ ...gradient, colors: newColors })
  }

  const getCSSGradient = () => {
    const colorStops = gradient.colors
      .map(c => `${c.color} ${c.position}%`)
      .join(', ')
    
    if (gradient.type === 'linear') {
      return `linear-gradient(${gradient.angle}deg, ${colorStops})`
    } else {
      return `radial-gradient(circle, ${colorStops})`
    }
  }

  const copyCSS = async () => {
    await navigator.clipboard.writeText(`background: ${getCSSGradient()};`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const presets = [
    {
      name: 'Sunset',
      gradient: {
        type: 'linear' as const,
        angle: 135,
        colors: [
          { color: '#FF512F', position: 0 },
          { color: '#F09819', position: 100 }
        ]
      }
    },
    {
      name: 'Ocean',
      gradient: {
        type: 'linear' as const,
        angle: 120,
        colors: [
          { color: '#2E3192', position: 0 },
          { color: '#1BFFFF', position: 100 }
        ]
      }
    },
    {
      name: 'Purple Dream',
      gradient: {
        type: 'linear' as const,
        angle: 45,
        colors: [
          { color: '#667eea', position: 0 },
          { color: '#764ba2', position: 100 }
        ]
      }
    },
    {
      name: 'Forest',
      gradient: {
        type: 'linear' as const,
        angle: 90,
        colors: [
          { color: '#134E5E', position: 0 },
          { color: '#71B280', position: 100 }
        ]
      }
    },
    {
      name: 'Fire',
      gradient: {
        type: 'radial' as const,
        angle: 0,
        colors: [
          { color: '#FFE000', position: 0 },
          { color: '#FF4E00', position: 50 },
          { color: '#8B0000', position: 100 }
        ]
      }
    },
    {
      name: 'Candy',
      gradient: {
        type: 'linear' as const,
        angle: 60,
        colors: [
          { color: '#D38312', position: 0 },
          { color: '#A83279', position: 100 }
        ]
      }
    }
  ]

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold">Live Preview</h3>
            <button
              onClick={generateRandomGradient}
              className="btn btn-primary btn-sm gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Randomize
            </button>
          </div>
          
          <div
            className="w-full h-64 rounded-lg shadow-lg"
            style={{ background: getCSSGradient() }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Gradient Type</h3>
              
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setGradient({ ...gradient, type: 'linear' })}
                  className={`btn ${gradient.type === 'linear' ? 'btn-primary' : 'btn-outline'}`}
                >
                  Linear
                </button>
                <button
                  onClick={() => setGradient({ ...gradient, type: 'radial' })}
                  className={`btn ${gradient.type === 'radial' ? 'btn-primary' : 'btn-outline'}`}
                >
                  Radial
                </button>
              </div>
            </div>
          </div>

          {gradient.type === 'linear' && (
            <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
              <div className="card-body">
                <h3 className="text-xl font-bold mb-4">Angle</h3>
                
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="0"
                    max="360"
                    value={gradient.angle}
                    onChange={(e) => setGradient({ ...gradient, angle: parseInt(e.target.value) })}
                    className="range range-primary flex-1"
                  />
                  <div className="badge badge-lg badge-primary font-bold">{gradient.angle}°</div>
                </div>
                
                <div className="grid grid-cols-4 gap-2 mt-4">
                  <button onClick={() => setGradient({ ...gradient, angle: 0 })} className="btn btn-sm">0°</button>
                  <button onClick={() => setGradient({ ...gradient, angle: 90 })} className="btn btn-sm">90°</button>
                  <button onClick={() => setGradient({ ...gradient, angle: 180 })} className="btn btn-sm">180°</button>
                  <button onClick={() => setGradient({ ...gradient, angle: 270 })} className="btn btn-sm">270°</button>
                </div>
              </div>
            </div>
          )}

          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">Color Stops</h3>
                <button
                  onClick={addColor}
                  className="btn btn-sm btn-primary"
                >
                  Add Color
                </button>
              </div>
              
              <div className="space-y-4">
                {gradient.colors.map((colorStop, index) => (
                  <div key={index} className="card bg-base-100 dark:bg-base-200 shadow">
                    <div className="card-body p-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold">Color {index + 1}</span>
                        {gradient.colors.length > 2 && (
                          <button
                            onClick={() => removeColor(index)}
                            className="btn btn-ghost btn-xs text-error"
                          >
                            Remove
                          </button>
                        )}
                      </div>
                      
                      <div className="flex gap-3 items-center">
                        <input
                          type="color"
                          value={colorStop.color}
                          onChange={(e) => updateColor(index, 'color', e.target.value)}
                          className="w-16 h-16 rounded cursor-pointer"
                        />
                        <div className="flex-1 space-y-2">
                          <input
                            type="text"
                            value={colorStop.color}
                            onChange={(e) => updateColor(index, 'color', e.target.value)}
                            className="input input-bordered input-sm w-full font-mono"
                          />
                          <div className="flex items-center gap-2">
                            <input
                              type="range"
                              min="0"
                              max="100"
                              value={colorStop.position}
                              onChange={(e) => updateColor(index, 'position', parseInt(e.target.value))}
                              className="range range-xs flex-1"
                            />
                            <span className="text-sm font-semibold w-12">{colorStop.position}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">CSS Code</h3>
              
              <div className="form-control">
                <textarea
                  value={`background: ${getCSSGradient()};`}
                  readOnly
                  className="textarea textarea-bordered font-mono text-sm h-24"
                />
              </div>

              <button
                onClick={copyCSS}
                className="btn btn-primary btn-block gap-2 mt-4"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copy CSS
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Presets</h3>
              
              <div className="grid grid-cols-2 gap-3">
                {presets.map((preset, index) => (
                  <button
                    key={index}
                    onClick={() => setGradient(preset.gradient)}
                    className="relative h-20 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform"
                    style={{
                      background: preset.gradient.type === 'linear'
                        ? `linear-gradient(${preset.gradient.angle}deg, ${preset.gradient.colors.map(c => `${c.color} ${c.position}%`).join(', ')})`
                        : `radial-gradient(circle, ${preset.gradient.colors.map(c => `${c.color} ${c.position}%`).join(', ')})`
                    }}
                  >
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <span className="text-white font-bold text-sm">{preset.name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
            <div className="card-body">
              <h3 className="text-lg font-bold mb-2">Tips</h3>
              <ul className="text-sm space-y-1 opacity-90">
                <li>• Add multiple color stops for complex gradients</li>
                <li>• Adjust position sliders to control color distribution</li>
                <li>• Use presets as starting points for your designs</li>
                <li>• Copy CSS and paste directly into your stylesheets</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <TipJar />
      </div>
    </div>
  )
}

