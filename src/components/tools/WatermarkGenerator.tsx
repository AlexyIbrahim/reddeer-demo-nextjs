'use client'
import { Download, Type } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function WatermarkGenerator() {
  const [image, setImage] = useState<string | null>(null)
  const [watermarkText, setWatermarkText] = useState('© Your Name')
  const [position, setPosition] = useState<'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center'>('bottom-right')
  const [opacity, setOpacity] = useState(0.5)
  const [fontSize, setFontSize] = useState(32)
  const [filename, setFilename] = useState('')

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !file.type.startsWith('image/')) return

    const reader = new FileReader()
    reader.onload = (event) => {
      setImage(event.target?.result as string)
      setFilename(file.name.split('.')[0])
    }
    reader.readAsDataURL(file)
  }

  const addWatermark = async () => {
    if (!image) return

    const img = new Image()
    img.src = image
    await new Promise((resolve) => { img.onload = resolve })

    const canvas = document.createElement('canvas')
    canvas.width = img.width
    canvas.height = img.height
    const ctx = canvas.getContext('2d')

    if (ctx) {
      ctx.drawImage(img, 0, 0)
      
      ctx.globalAlpha = opacity
      ctx.fillStyle = 'white'
      ctx.strokeStyle = 'black'
      ctx.lineWidth = 2
      ctx.font = `${fontSize}px Arial`

      let x = 20, y = fontSize + 20
      if (position === 'top-right') { ctx.textAlign = 'right'; x = img.width - 20; y = fontSize + 20 }
      else if (position === 'bottom-left') { x = 20; y = img.height - 20 }
      else if (position === 'bottom-right') { ctx.textAlign = 'right'; x = img.width - 20; y = img.height - 20 }
      else if (position === 'center') { ctx.textAlign = 'center'; x = img.width / 2; y = img.height / 2 }

      ctx.strokeText(watermarkText, x, y)
      ctx.fillText(watermarkText, x, y)

      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob)
          const link = document.createElement('a')
          link.download = `${filename}-watermarked.png`
          link.href = url
          link.click()
          URL.revokeObjectURL(url)
        }
      }, 'image/png')
    }
  }

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Upload Image</h3>
          <input type="file" accept="image/*" onChange={handleImageUpload} className="file-input file-input-bordered w-full" />
        </div>
      </div>

      {image && (
        <>
          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Watermark Settings</h3>
              
              <div className="form-control mb-4">
                <label className="label"><span className="label-text">Watermark Text</span></label>
                <input type="text" value={watermarkText} onChange={(e) => setWatermarkText(e.target.value)} className="input input-bordered" />
              </div>

              <div className="form-control mb-4">
                <label className="label"><span className="label-text">Position</span></label>
                <select value={position} onChange={(e) => setPosition(e.target.value as 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center')} className="select select-bordered">
                  <option value="top-left">Top Left</option>
                  <option value="top-right">Top Right</option>
                  <option value="bottom-left">Bottom Left</option>
                  <option value="bottom-right">Bottom Right</option>
                  <option value="center">Center</option>
                </select>
              </div>

              <div className="form-control mb-4">
                <label className="label"><span className="label-text">Font Size: {fontSize}px</span></label>
                <input type="range" min="16" max="72" value={fontSize} onChange={(e) => setFontSize(parseInt(e.target.value))} className="range range-primary" />
              </div>

              <div className="form-control mb-4">
                <label className="label"><span className="label-text">Opacity: {Math.round(opacity * 100)}%</span></label>
                <input type="range" min="0.1" max="1" step="0.1" value={opacity} onChange={(e) => setOpacity(parseFloat(e.target.value))} className="range range-primary" />
              </div>

              <button onClick={addWatermark} className="btn btn-primary gap-2">
                <Download className="w-5 h-5" />
                Add Watermark & Download
              </button>
            </div>
          </div>

          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Preview</h3>
              <div className="flex justify-center">
                <div className="relative inline-block">
                  <img src={image} alt="Preview" className="max-w-full max-h-96 object-contain" />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ opacity }}>
                    <span style={{ fontSize: `${fontSize * 0.5}px`, color: 'white', textShadow: '0 0 4px black', position: 'absolute', ...(position === 'top-left' && { top: 10, left: 10 }), ...(position === 'top-right' && { top: 10, right: 10 }), ...(position === 'bottom-left' && { bottom: 10, left: 10 }), ...(position === 'bottom-right' && { bottom: 10, right: 10 }), ...(position === 'center' && { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }) }}>
                      {watermarkText}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {!image && (
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body text-center py-12">
            <Type className="w-16 h-16 mx-auto text-base-content/20 mb-4" />
            <h3 className="text-xl font-bold mb-2">No Image Uploaded</h3>
            <p className="text-base-content/60">Upload an image to add a watermark</p>
          </div>
        </div>
      )}

      <TipJar />
    </div>
  )
}

