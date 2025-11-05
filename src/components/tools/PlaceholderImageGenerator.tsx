'use client'
import { Download } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function PlaceholderImageGenerator() {
  const [width, setWidth] = useState(600)
  const [height, setHeight] = useState(400)
  const [bgColor, setBgColor] = useState('#CCCCCC')
  const [textColor, setTextColor] = useState('#333333')
  const [text, setText] = useState('')

  const displayText = text || `${width}×${height}`

  const generateImage = () => {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')

    if (ctx) {
      ctx.fillStyle = bgColor
      ctx.fillRect(0, 0, width, height)
      
      ctx.fillStyle = textColor
      const fontSize = Math.min(width, height) / 10
      ctx.font = `${fontSize}px Arial`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(displayText, width / 2, height / 2)

      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob)
          const link = document.createElement('a')
          link.download = `placeholder-${width}x${height}.png`
          link.href = url
          link.click()
          URL.revokeObjectURL(url)
        }
      }, 'image/png')
    }
  }

  const commonSizes = [
    { name: 'Square', width: 600, height: 600 },
    { name: 'Landscape', width: 800, height: 600 },
    { name: 'Portrait', width: 600, height: 800 },
    { name: 'Wide', width: 1200, height: 400 },
    { name: 'Banner', width: 1920, height: 400 },
    { name: 'Thumbnail', width: 300, height: 200 }
  ]

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Image Settings</h3>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="form-control">
              <label className="label"><span className="label-text">Width (px)</span></label>
              <input type="number" value={width} onChange={(e) => setWidth(parseInt(e.target.value) || 0)} className="input input-bordered" min="1" />
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text">Height (px)</span></label>
              <input type="number" value={height} onChange={(e) => setHeight(parseInt(e.target.value) || 0)} className="input input-bordered" min="1" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="form-control">
              <label className="label"><span className="label-text">Background Color</span></label>
              <div className="flex gap-2">
                <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} className="w-16 h-12 cursor-pointer rounded border border-base-300" />
                <input type="text" value={bgColor} onChange={(e) => setBgColor(e.target.value)} className="input input-bordered flex-1" />
              </div>
            </div>
            <div className="form-control">
              <label className="label"><span className="label-text">Text Color</span></label>
              <div className="flex gap-2">
                <input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} className="w-16 h-12 cursor-pointer rounded border border-base-300" />
                <input type="text" value={textColor} onChange={(e) => setTextColor(e.target.value)} className="input input-bordered flex-1" />
              </div>
            </div>
          </div>

          <div className="form-control mb-4">
            <label className="label"><span className="label-text">Custom Text (optional)</span></label>
            <input type="text" value={text} onChange={(e) => setText(e.target.value)} className="input input-bordered" placeholder={displayText} />
          </div>

          <button onClick={generateImage} className="btn btn-primary gap-2">
            <Download className="w-5 h-5" />
            Generate & Download
          </button>
        </div>
      </div>

      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Common Sizes</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {commonSizes.map((size, index) => (
              <button key={index} onClick={() => { setWidth(size.width); setHeight(size.height) }} className="btn btn-ghost btn-sm">
                <div><div className="font-semibold text-sm">{size.name}</div><div className="text-xs text-base-content/60">{size.width}×{size.height}</div></div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Preview</h3>
          <div className="flex justify-center">
            <div style={{ width: Math.min(width, 600), height: Math.min(height, 400), backgroundColor: bgColor, display: 'flex', alignItems: 'center', justifyContent: 'center', color: textColor, fontSize: Math.min(width, height, 600, 400) / 10, border: '2px solid var(--base-300)' }}>
              {displayText}
            </div>
          </div>
        </div>
      </div>

      <TipJar />
    </div>
  )
}




