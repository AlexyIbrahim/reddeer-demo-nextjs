'use client'
import { Download, Image as ImageIcon } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function ImageResizer() {
  const [image, setImage] = useState<string | null>(null)
  const [originalDimensions, setOriginalDimensions] = useState({ width: 0, height: 0 })
  const [targetWidth, setTargetWidth] = useState(0)
  const [targetHeight, setTargetHeight] = useState(0)
  const [maintainAspect, setMaintainAspect] = useState(true)
  const [filename, setFilename] = useState('')

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file')
      return
    }

    if (file.size > 10 * 1024 * 1024) {
      alert('File size must be less than 10MB')
      return
    }

    const reader = new FileReader()
    reader.onload = (event) => {
      const img = new Image()
      img.onload = () => {
        setOriginalDimensions({ width: img.width, height: img.height })
        setTargetWidth(img.width)
        setTargetHeight(img.height)
      }
      img.src = event.target?.result as string
      setImage(event.target?.result as string)
      setFilename(file.name.split('.')[0])
    }
    reader.readAsDataURL(file)
  }

  const handleWidthChange = (newWidth: number) => {
    setTargetWidth(newWidth)
    if (maintainAspect && originalDimensions.width > 0) {
      setTargetHeight(Math.round(newWidth * (originalDimensions.height / originalDimensions.width)))
    }
  }

  const handleHeightChange = (newHeight: number) => {
    setTargetHeight(newHeight)
    if (maintainAspect && originalDimensions.height > 0) {
      setTargetWidth(Math.round(newHeight * (originalDimensions.width / originalDimensions.height)))
    }
  }

  const resizeImage = async () => {
    if (!image) return

    const img = new Image()
    img.src = image

    await new Promise((resolve) => {
      img.onload = resolve
    })

    const canvas = document.createElement('canvas')
    canvas.width = targetWidth
    canvas.height = targetHeight
    const ctx = canvas.getContext('2d')

    if (ctx) {
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'
      ctx.drawImage(img, 0, 0, targetWidth, targetHeight)

      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob)
          const link = document.createElement('a')
          link.download = `${filename}-${targetWidth}x${targetHeight}.png`
          link.href = url
          link.click()
          URL.revokeObjectURL(url)
        }
      }, 'image/png')
    }
  }

  const commonSizes = [
    { name: 'Instagram Square', width: 1080, height: 1080 },
    { name: 'Instagram Portrait', width: 1080, height: 1350 },
    { name: 'Facebook Post', width: 1200, height: 630 },
    { name: 'Twitter Post', width: 1200, height: 675 },
    { name: 'YouTube Thumbnail', width: 1280, height: 720 },
    { name: 'HD (1080p)', width: 1920, height: 1080 }
  ]

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Upload Image</h3>
          
          <div className="space-y-4">
            <div className="form-control">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="file-input file-input-bordered w-full"
              />
              <label className="label">
                <span className="label-text-alt">Max file size: 10MB</span>
              </label>
            </div>

            {image && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm font-semibold mb-2">Original Size</p>
                  <p className="text-sm text-base-content/60">
                    {originalDimensions.width} × {originalDimensions.height} px
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {image && (
        <>
          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Resize Options</h3>
              
              <div className="space-y-4">
                <div className="form-control">
                  <label className="label cursor-pointer justify-start gap-3">
                    <input
                      type="checkbox"
                      checked={maintainAspect}
                      onChange={(e) => setMaintainAspect(e.target.checked)}
                      className="checkbox checkbox-primary"
                    />
                    <span className="label-text">Maintain aspect ratio</span>
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Width (px)</span>
                    </label>
                    <input
                      type="number"
                      value={targetWidth}
                      onChange={(e) => handleWidthChange(parseInt(e.target.value) || 0)}
                      className="input input-bordered"
                      min="1"
                    />
                  </div>

                  <div className="form-control">
                    <label className="label">
                      <span className="label-text">Height (px)</span>
                    </label>
                    <input
                      type="number"
                      value={targetHeight}
                      onChange={(e) => handleHeightChange(parseInt(e.target.value) || 0)}
                      className="input input-bordered"
                      min="1"
                    />
                  </div>
                </div>

                <button
                  onClick={resizeImage}
                  className="btn btn-primary gap-2"
                  disabled={targetWidth === 0 || targetHeight === 0}
                >
                  <Download className="w-5 h-5" />
                  Download Resized Image
                </button>
              </div>
            </div>
          </div>

          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Common Sizes</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {commonSizes.map((size, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setTargetWidth(size.width)
                      setTargetHeight(size.height)
                      setMaintainAspect(false)
                    }}
                    className="btn btn-ghost btn-sm text-left justify-start h-auto py-3 px-4"
                  >
                    <div>
                      <div className="font-semibold text-sm">{size.name}</div>
                      <div className="text-xs text-base-content/60">
                        {size.width} × {size.height}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Preview</h3>
              <div className="flex justify-center">
                <img 
                  src={image} 
                  alt="Preview" 
                  className="max-w-full max-h-96 object-contain border-2 border-base-300 rounded"
                />
              </div>
            </div>
          </div>
        </>
      )}

      {!image && (
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <div className="text-center py-12">
              <ImageIcon className="w-16 h-16 mx-auto text-base-content/20 mb-4" />
              <h3 className="text-xl font-bold mb-2">No Image Uploaded</h3>
              <p className="text-base-content/60">Upload an image to resize it</p>
            </div>
          </div>
        </div>
      )}

      <TipJar />
    </div>
  )
}



