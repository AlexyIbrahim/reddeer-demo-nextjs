'use client'
import { Download, Image as ImageIcon } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

interface FaviconSize {
  size: number
  name: string
  description: string
}

export default function FaviconGenerator() {
  const [image, setImage] = useState<string | null>(null)
  const [filename, setFilename] = useState('')

  const sizes: FaviconSize[] = [
    { size: 16, name: 'favicon-16x16.png', description: 'Browser tab icon' },
    { size: 32, name: 'favicon-32x32.png', description: 'Browser tab icon (retina)' },
    { size: 48, name: 'favicon-48x48.png', description: 'Windows site icon' },
    { size: 180, name: 'apple-touch-icon.png', description: 'Apple devices' },
    { size: 192, name: 'android-chrome-192x192.png', description: 'Android devices' },
    { size: 512, name: 'android-chrome-512x512.png', description: 'Android splash screen' }
  ]

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file')
      return
    }

    const reader = new FileReader()
    reader.onload = (event) => {
      setImage(event.target?.result as string)
      setFilename(file.name.split('.')[0])
    }
    reader.readAsDataURL(file)
  }

  const generateFavicon = async (size: number, name: string) => {
    if (!image) return

    const img = new Image()
    img.src = image

    await new Promise((resolve) => {
      img.onload = resolve
    })

    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const ctx = canvas.getContext('2d')

    if (ctx) {
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(img, 0, 0, size, size)

      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob)
          const link = document.createElement('a')
          link.download = name
          link.href = url
          link.click()
          URL.revokeObjectURL(url)
        }
      }, 'image/png')
    }
  }

  const generateAll = async () => {
    for (const favicon of sizes) {
      await generateFavicon(favicon.size, favicon.name)
      await new Promise(resolve => setTimeout(resolve, 100))
    }
  }

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Upload Image</h3>
          
          <div className="space-y-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Choose an image (square recommended)</span>
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="file-input file-input-bordered w-full"
              />
              <label className="label">
                <span className="label-text-alt">PNG, JPG, or SVG • 512x512px or larger recommended</span>
              </label>
            </div>

            {image && (
              <div className="flex items-center gap-4">
                <div className="w-32 h-32 border-2 border-base-300 rounded-lg overflow-hidden bg-white">
                  <img src={image} alt="Preview" className="w-full h-full object-contain" />
                </div>
                <div>
                  <p className="text-sm text-base-content/60 mb-2">Preview</p>
                  <button
                    onClick={generateAll}
                    className="btn btn-primary btn-sm gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Download All Sizes
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {image && (
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Available Sizes</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {sizes.map((favicon) => (
                <div key={favicon.size} className="card bg-base-100 dark:bg-base-200 border border-base-300">
                  <div className="card-body p-4">
                    <div className="flex items-center gap-3 mb-2">
                      <div 
                        className="border-2 border-base-300 rounded overflow-hidden bg-white flex items-center justify-center"
                        style={{ width: Math.min(favicon.size, 64), height: Math.min(favicon.size, 64) }}
                      >
                        <img 
                          src={image} 
                          alt={`${favicon.size}x${favicon.size}`} 
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <div className="font-bold text-sm">{favicon.size}x{favicon.size}</div>
                        <div className="text-xs text-base-content/60">{favicon.description}</div>
                      </div>
                    </div>
                    <button
                      onClick={() => generateFavicon(favicon.size, favicon.name)}
                      className="btn btn-sm btn-ghost gap-2 w-full"
                    >
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {!image && (
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <div className="text-center py-12">
              <ImageIcon className="w-16 h-16 mx-auto text-base-content/20 mb-4" />
              <h3 className="text-xl font-bold mb-2">No Image Uploaded</h3>
              <p className="text-base-content/60">Upload an image to generate favicons in multiple sizes</p>
            </div>
          </div>
        </div>
      )}

      <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
        <div className="card-body">
          <h3 className="text-lg font-bold mb-2">How to Use</h3>
          <ul className="text-sm space-y-1 opacity-90">
            <li>• Upload a square image (512x512px or larger)</li>
            <li>• Download individual sizes or all at once</li>
            <li>• Add to your website&apos;s /public folder</li>
            <li>• Link in HTML: &lt;link rel=&quot;icon&quot; href=&quot;/favicon-32x32.png&quot;&gt;</li>
            <li>• Link Apple icon: &lt;link rel=&quot;apple-touch-icon&quot; href=&quot;/apple-touch-icon.png&quot;&gt;</li>
          </ul>
        </div>
      </div>

      <TipJar />
    </div>
  )
}



