'use client'
import { Check, Copy, Lock, RefreshCw, Unlock } from 'lucide-react'
import { useEffect, useState } from 'react'
import TipJar from '../TipJar'

interface Color {
  hex: string
  locked: boolean
}

const generateRandomColor = () => {
  const letters = '0123456789ABCDEF'
  let color = '#'
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)]
  }
  return color
}

const generateInitialPalette = (): Color[] => {
  return Array.from({ length: 5 }, () => ({
    hex: generateRandomColor(),
    locked: false
  }))
}

export default function ColorPaletteGenerator() {
  const [colors, setColors] = useState<Color[]>([
    { hex: '#667eea', locked: false },
    { hex: '#764ba2', locked: false },
    { hex: '#f093fb', locked: false },
    { hex: '#4facfe', locked: false },
    { hex: '#00f2fe', locked: false }
  ])
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setColors(generateInitialPalette())
  }, [])

  const generatePalette = () => {
    setColors(colors.map(color => 
      color.locked ? color : { ...color, hex: generateRandomColor() }
    ))
  }

  const toggleLock = (index: number) => {
    const newColors = [...colors]
    newColors[index].locked = !newColors[index].locked
    setColors(newColors)
  }

  const copyColor = async (hex: string, index: number) => {
    await navigator.clipboard.writeText(hex)
    setCopiedIndex(index)
    setTimeout(() => setCopiedIndex(null), 1000)
  }

  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex)
    return result
      ? {
          r: parseInt(result[1], 16),
          g: parseInt(result[2], 16),
          b: parseInt(result[3], 16)
        }
      : null
  }

  const hexToHsl = (hex: string) => {
    const rgb = hexToRgb(hex)
    if (!rgb) return null
    
    const r = rgb.r / 255
    const g = rgb.g / 255
    const b = rgb.b / 255
    
    const max = Math.max(r, g, b)
    const min = Math.min(r, g, b)
    let h = 0
    let s = 0
    const l = (max + min) / 2
    
    if (max !== min) {
      const d = max - min
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
      
      switch (max) {
        case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break
        case g: h = ((b - r) / d + 2) / 6; break
        case b: h = ((r - g) / d + 4) / 6; break
      }
    }
    
    return {
      h: Math.round(h * 360),
      s: Math.round(s * 100),
      l: Math.round(l * 100)
    }
  }

  const getTextColor = (hex: string) => {
    const rgb = hexToRgb(hex)
    if (!rgb) return '#000000'
    const brightness = (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000
    return brightness > 128 ? '#000000' : '#FFFFFF'
  }

  const exportPalette = (format: 'css' | 'json' | 'array') => {
    const hexColors = colors.map(c => c.hex)
    let content = ''
    
    switch (format) {
      case 'css':
        content = `:root {\n${hexColors.map((hex, i) => `  --color-${i + 1}: ${hex};`).join('\n')}\n}`
        break
      case 'json':
        content = JSON.stringify(hexColors, null, 2)
        break
      case 'array':
        content = `const colors = ${JSON.stringify(hexColors)};`
        break
    }
    
    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.download = `palette.${format === 'array' ? 'js' : format}`
    link.href = url
    link.click()
    URL.revokeObjectURL(url)
  }

  if (!mounted) {
    return (
      <div className="space-y-6">
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <div className="flex justify-center items-center h-64">
              <span className="loading loading-spinner loading-lg text-primary"></span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold">Color Palette</h3>
            <button
              onClick={generatePalette}
              className="btn btn-primary gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              Generate New
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {colors.map((color, index) => (
              <div key={index} className="space-y-2">
                <div
                  className="h-48 rounded-lg shadow-lg relative group cursor-pointer transition-transform hover:scale-105"
                  style={{ backgroundColor: color.hex }}
                  onClick={() => copyColor(color.hex, index)}
                >
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div
                      className="badge badge-lg gap-2"
                      style={{
                        backgroundColor: color.hex,
                        color: getTextColor(color.hex),
                        border: `2px solid ${getTextColor(color.hex)}`
                      }}
                    >
                      {copiedIndex === index ? (
                        <>
                          <Check className="w-4 h-4" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Click to copy
                        </>
                      )}
                    </div>
                  </div>
                  
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      toggleLock(index)
                    }}
                    className={`absolute top-2 right-2 btn btn-sm btn-circle btn-ghost ${
                      color.locked ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                    style={{ color: getTextColor(color.hex) }}
                  >
                    {color.locked ? (
                      <Lock className="w-4 h-4" />
                    ) : (
                      <Unlock className="w-4 h-4" />
                    )}
                  </button>
                </div>
                
                <div className="space-y-1 text-center">
                  <div className="font-mono font-bold text-sm">{color.hex}</div>
                  {hexToRgb(color.hex) && (
                    <div className="text-xs text-base-content/60">
                      RGB({hexToRgb(color.hex)!.r}, {hexToRgb(color.hex)!.g}, {hexToRgb(color.hex)!.b})
                    </div>
                  )}
                  {hexToHsl(color.hex) && (
                    <div className="text-xs text-base-content/60">
                      HSL({hexToHsl(color.hex)!.h}°, {hexToHsl(color.hex)!.s}%, {hexToHsl(color.hex)!.l}%)
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          
          <div className="divider">Tip: Click a color to copy its hex code. Lock colors to keep them when generating.</div>
        </div>
      </div>

      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Export Palette</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <button
              onClick={() => exportPalette('css')}
              className="btn btn-outline"
            >
              Export as CSS
            </button>
            <button
              onClick={() => exportPalette('json')}
              className="btn btn-outline"
            >
              Export as JSON
            </button>
            <button
              onClick={() => exportPalette('array')}
              className="btn btn-outline"
            >
              Export as Array
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Keyboard Shortcuts</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-base-content/60">Generate new palette</span>
                <kbd className="kbd kbd-sm">Space</kbd>
              </div>
              <div className="flex justify-between">
                <span className="text-base-content/60">Lock/unlock color</span>
                <kbd className="kbd kbd-sm">Click lock icon</kbd>
              </div>
            </div>
          </div>
        </div>

        <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
          <div className="card-body">
            <h3 className="text-lg font-bold mb-2">Usage Tips</h3>
            <ul className="text-sm space-y-1 opacity-90">
              <li>• Click any color to copy its hex code</li>
              <li>• Lock colors you like before generating new ones</li>
              <li>• Export palette in various formats for your projects</li>
              <li>• Perfect for web design, branding, and UI work</li>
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

