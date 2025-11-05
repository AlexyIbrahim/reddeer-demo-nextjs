'use client'
import { Crop, Image as ImageIcon } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function ImageCropper() {
  const [image, setImage] = useState<string | null>(null)
  const [cropX, setCropX] = useState(0)
  const [cropY, setCropY] = useState(0)
  const [cropWidth, setCropWidth] = useState(500)
  const [cropHeight, setCropHeight] = useState(500)
  const [originalDimensions, setOriginalDimensions] = useState({ width: 0, height: 0 })
  const [filename, setFilename] = useState('')

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !file.type.startsWith('image/')) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const img = new Image()
      img.onload = () => {
        setOriginalDimensions({ width: img.width, height: img.height })
        setCropWidth(Math.min(500, img.width))
        setCropHeight(Math.min(500, img.height))
      }
      img.src = event.target?.result as string
      setImage(event.target?.result as string)
      setFilename(file.name.split('.')[0])
    }
    reader.readAsDataURL(file)
  }

  const cropImage = async () => {
    if (!image) return

    const img = new Image()
    img.src = image
    await new Promise((resolve) => { img.onload = resolve })

    const canvas = document.createElement('canvas')
    canvas.width = cropWidth
    canvas.height = cropHeight
    const ctx = canvas.getContext('2d')

    if (ctx) {
      ctx.drawImage(img, cropX, cropY, cropWidth, cropHeight, 0, 0, cropWidth, cropHeight)
      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob)
          const link = document.createElement('a')
          link.download = `${filename}-cropped.png`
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
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="file-input file-input-bordered w-full"
          />
        </div>
      </div>

      {image && (
        <>
          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Crop Settings</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label"><span className="label-text">X Position</span></label>
                  <input type="number" value={cropX} onChange={(e) => setCropX(parseInt(e.target.value) || 0)} className="input input-bordered" min="0" max={originalDimensions.width - cropWidth} />
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text">Y Position</span></label>
                  <input type="number" value={cropY} onChange={(e) => setCropY(parseInt(e.target.value) || 0)} className="input input-bordered" min="0" max={originalDimensions.height - cropHeight} />
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text">Width</span></label>
                  <input type="number" value={cropWidth} onChange={(e) => setCropWidth(parseInt(e.target.value) || 0)} className="input input-bordered" min="1" max={originalDimensions.width} />
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text">Height</span></label>
                  <input type="number" value={cropHeight} onChange={(e) => setCropHeight(parseInt(e.target.value) || 0)} className="input input-bordered" min="1" max={originalDimensions.height} />
                </div>
              </div>

              <button onClick={cropImage} className="btn btn-primary gap-2 mt-4">
                <Crop className="w-5 h-5" />
                Crop & Download
              </button>
            </div>
          </div>

          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <h3 className="text-xl font-bold mb-4">Preview</h3>
              <div className="flex justify-center">
                <div className="relative inline-block">
                  <img src={image} alt="Original" className="max-w-full max-h-96 object-contain" />
                  <div 
                    className="absolute border-4 border-primary bg-primary/20"
                    style={{
                      left: `${(cropX / originalDimensions.width) * 100}%`,
                      top: `${(cropY / originalDimensions.height) * 100}%`,
                      width: `${(cropWidth / originalDimensions.width) * 100}%`,
                      height: `${(cropHeight / originalDimensions.height) * 100}%`
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {!image && (
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body text-center py-12">
            <ImageIcon className="w-16 h-16 mx-auto text-base-content/20 mb-4" />
            <h3 className="text-xl font-bold mb-2">No Image Uploaded</h3>
            <p className="text-base-content/60">Upload an image to crop it</p>
          </div>
        </div>
      )}

      <TipJar />
    </div>
  )
}




