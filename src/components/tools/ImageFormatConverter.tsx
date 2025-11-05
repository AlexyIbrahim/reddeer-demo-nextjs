'use client'
import { Download, RefreshCw } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function ImageFormatConverter() {
  const [image, setImage] = useState<string | null>(null)
  const [format, setFormat] = useState<'png' | 'jpeg' | 'webp'>('png')
  const [quality, setQuality] = useState(0.9)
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

  const convertImage = async () => {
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
      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob)
          const link = document.createElement('a')
          link.download = `${filename}.${format}`
          link.href = url
          link.click()
          URL.revokeObjectURL(url)
        }
      }, `image/${format}`, format === 'png' ? undefined : quality)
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
              <h3 className="text-xl font-bold mb-4">Conversion Options</h3>
              
              <div className="form-control mb-4">
                <label className="label"><span className="label-text">Output Format</span></label>
                <select value={format} onChange={(e) => setFormat(e.target.value as 'png' | 'jpeg' | 'webp')} className="select select-bordered">
                  <option value="png">PNG (Lossless)</option>
                  <option value="jpeg">JPEG (Compressed)</option>
                  <option value="webp">WebP (Modern)</option>
                </select>
              </div>

              {format !== 'png' && (
                <div className="form-control mb-4">
                  <label className="label"><span className="label-text">Quality: {Math.round(quality * 100)}%</span></label>
                  <input type="range" min="0.1" max="1" step="0.1" value={quality} onChange={(e) => setQuality(parseFloat(e.target.value))} className="range range-primary" />
                </div>
              )}

              <button onClick={convertImage} className="btn btn-primary gap-2">
                <Download className="w-5 h-5" />
                Convert & Download
              </button>
            </div>
          </div>

          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Preview</h3>
              <div className="flex justify-center">
                <img src={image} alt="Preview" className="max-w-full max-h-96 object-contain border-2 border-base-300 rounded" />
              </div>
            </div>
          </div>
        </>
      )}

      {!image && (
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body text-center py-12">
            <RefreshCw className="w-16 h-16 mx-auto text-base-content/20 mb-4" />
            <h3 className="text-xl font-bold mb-2">No Image Uploaded</h3>
            <p className="text-base-content/60">Upload an image to convert its format</p>
          </div>
        </div>
      )}

      <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
        <div className="card-body">
          <h3 className="text-lg font-bold mb-2">Format Guide</h3>
          <ul className="text-sm space-y-1 opacity-90">
            <li>• PNG: Lossless, supports transparency, larger file size</li>
            <li>• JPEG: Compressed, smaller file size, no transparency</li>
            <li>• WebP: Modern format, good compression, supports transparency</li>
          </ul>
        </div>
      </div>

      <TipJar />
    </div>
  )
}

