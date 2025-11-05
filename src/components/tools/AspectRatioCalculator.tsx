'use client'
import { Calculator, Ruler } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function AspectRatioCalculator() {
  const [width, setWidth] = useState(1920)
  const [height, setHeight] = useState(1080)
  const [targetWidth, setTargetWidth] = useState(0)
  const [targetHeight, setTargetHeight] = useState(0)
  const [mode, setMode] = useState<'width' | 'height'>('width')
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)

  const gcd = (a: number, b: number): number => {
    return b === 0 ? a : gcd(b, a % b)
  }

  const aspectRatio = () => {
    const divisor = gcd(width, height)
    return { w: width / divisor, h: height / divisor }
  }

  const ratio = aspectRatio()

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file || !file.type.startsWith('image/')) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const img = new Image()
      img.onload = () => {
        setWidth(img.width)
        setHeight(img.height)
        setUploadedImage(event.target?.result as string)
      }
      img.src = event.target?.result as string
    }
    reader.readAsDataURL(file)
  }

  const calculateDimension = (inputValue: number, calcMode: 'width' | 'height') => {
    if (calcMode === 'width') {
      setTargetWidth(inputValue)
      setTargetHeight(Math.round(inputValue * (height / width)))
    } else {
      setTargetHeight(inputValue)
      setTargetWidth(Math.round(inputValue * (width / height)))
    }
  }

  const commonRatios = [
    { name: '16:9 (HD)', width: 1920, height: 1080 },
    { name: '16:9 (Full HD)', width: 1920, height: 1080 },
    { name: '16:9 (4K)', width: 3840, height: 2160 },
    { name: '4:3 (Standard)', width: 1024, height: 768 },
    { name: '1:1 (Square)', width: 1080, height: 1080 },
    { name: '9:16 (Portrait)', width: 1080, height: 1920 },
    { name: '21:9 (Ultrawide)', width: 2560, height: 1080 },
    { name: '3:2 (Photo)', width: 1500, height: 1000 }
  ]

  return (
    <div className="space-y-6">
      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Upload Image or Enter Dimensions</h3>
          
          <div className="form-control mb-4">
            <label className="label">
              <span className="label-text">Upload Image (Optional)</span>
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="file-input file-input-bordered w-full"
            />
            <label className="label">
              <span className="label-text-alt">Image processed locally - never uploaded to any server</span>
            </label>
          </div>

          {uploadedImage && (
            <div className="mb-4">
              <div className="w-full max-w-md mx-auto border-2 border-base-300 rounded-lg overflow-hidden bg-white">
                <img src={uploadedImage} alt="Uploaded" className="w-full h-auto object-contain max-h-64" />
              </div>
            </div>
          )}

          <div className="divider">OR</div>

          <h3 className="text-lg font-semibold mb-4">Enter Dimensions Manually</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="form-control">
              <label className="label">
                <span className="label-text">Width (px)</span>
              </label>
              <input
                type="number"
                value={width}
                onChange={(e) => setWidth(parseInt(e.target.value) || 0)}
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
                value={height}
                onChange={(e) => setHeight(parseInt(e.target.value) || 0)}
                className="input input-bordered"
                min="1"
              />
            </div>
          </div>

          <div className="alert alert-info mt-4">
            <Ruler className="w-5 h-5" />
            <div>
              <div className="font-semibold">Aspect Ratio: {ratio.w}:{ratio.h}</div>
              <div className="text-sm">Decimal: {(width / height).toFixed(4)}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Calculate New Dimensions</h3>
          
          <div className="space-y-4">
            <div className="flex gap-2">
              <button
                onClick={() => setMode('width')}
                className={`btn flex-1 ${mode === 'width' ? 'btn-primary' : 'btn-ghost'}`}
              >
                Set Width, Calculate Height
              </button>
              <button
                onClick={() => setMode('height')}
                className={`btn flex-1 ${mode === 'height' ? 'btn-primary' : 'btn-ghost'}`}
              >
                Set Height, Calculate Width
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Target Width (px)</span>
                </label>
                <input
                  type="number"
                  value={targetWidth || ''}
                  onChange={(e) => calculateDimension(parseInt(e.target.value) || 0, 'width')}
                  className="input input-bordered"
                  disabled={mode === 'height'}
                  min="1"
                />
              </div>

              <div className="form-control">
                <label className="label">
                  <span className="label-text">Target Height (px)</span>
                </label>
                <input
                  type="number"
                  value={targetHeight || ''}
                  onChange={(e) => calculateDimension(parseInt(e.target.value) || 0, 'height')}
                  className="input input-bordered"
                  disabled={mode === 'width'}
                  min="1"
                />
              </div>
            </div>

            {targetWidth > 0 && targetHeight > 0 && (
              <div className="alert alert-success">
                <Calculator className="w-5 h-5" />
                <div>
                  <div className="font-semibold">Calculated Dimensions</div>
                  <div className="text-sm">{targetWidth} × {targetHeight} px</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
        <div className="card-body">
          <h3 className="text-xl font-bold mb-4">Common Aspect Ratios</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            {commonRatios.map((preset, index) => (
              <button
                key={index}
                onClick={() => {
                  setWidth(preset.width)
                  setHeight(preset.height)
                }}
                className="btn btn-ghost btn-sm text-left justify-start h-auto py-3 px-4"
              >
                <div>
                  <div className="font-semibold text-sm">{preset.name}</div>
                  <div className="text-xs text-base-content/60">
                    {preset.width} × {preset.height}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
        <div className="card-body">
          <h3 className="text-lg font-bold mb-2">Common Use Cases</h3>
          <ul className="text-sm space-y-1 opacity-90">
            <li>• Resize images while maintaining aspect ratio</li>
            <li>• Calculate responsive container dimensions</li>
            <li>• Determine video player sizes</li>
            <li>• Design consistent UI elements</li>
            <li>• Plan print layouts and poster sizes</li>
          </ul>
        </div>
      </div>

      <TipJar />
    </div>
  )
}

