'use client'
import imageCompression from 'browser-image-compression'
import { Download, Upload, X } from 'lucide-react'
import { useState } from 'react'
import TipJar from '../TipJar'

export default function ImageCompressor() {
  const [originalImage, setOriginalImage] = useState<File | null>(null)
  const [compressedImage, setCompressedImage] = useState<Blob | null>(null)
  const [originalPreview, setOriginalPreview] = useState<string>('')
  const [compressedPreview, setCompressedPreview] = useState<string>('')
  const [isCompressing, setIsCompressing] = useState(false)
  const [options, setOptions] = useState({
    maxSizeMB: 1,
    maxWidthOrHeight: 1920,
    quality: 0.8,
    format: 'original' as 'original' | 'jpeg' | 'png' | 'webp'
  })

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setOriginalImage(file)
      const reader = new FileReader()
      reader.onloadend = () => {
        setOriginalPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
      setCompressedImage(null)
      setCompressedPreview('')
    }
  }

  const compressImage = async () => {
    if (!originalImage) return

    setIsCompressing(true)
    try {
      const compressionOptions = {
        maxSizeMB: options.maxSizeMB,
        maxWidthOrHeight: options.maxWidthOrHeight,
        useWebWorker: true,
        initialQuality: options.quality
      }

      let compressed = await imageCompression(originalImage, compressionOptions)

      if (options.format !== 'original') {
        compressed = await imageCompression(originalImage, {
          ...compressionOptions,
          fileType: `image/${options.format}`
        })
      }

      setCompressedImage(compressed)
      
      const reader = new FileReader()
      reader.onloadend = () => {
        setCompressedPreview(reader.result as string)
      }
      reader.readAsDataURL(compressed)
    } catch (error) {
      console.error('Compression error:', error)
    } finally {
      setIsCompressing(false)
    }
  }

  const downloadCompressed = () => {
    if (compressedImage && originalImage) {
      const url = URL.createObjectURL(compressedImage)
      const link = document.createElement('a')
      const extension = options.format === 'original' 
        ? originalImage.name.split('.').pop() 
        : options.format
      link.download = `compressed-${Date.now()}.${extension}`
      link.href = url
      link.click()
      URL.revokeObjectURL(url)
    }
  }

  const clearImage = () => {
    setOriginalImage(null)
    setCompressedImage(null)
    setOriginalPreview('')
    setCompressedPreview('')
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
  }

  const getSavingsPercentage = () => {
    if (originalImage && compressedImage) {
      const savings = ((originalImage.size - compressedImage.size) / originalImage.size) * 100
      return Math.round(savings)
    }
    return 0
  }

  return (
    <div className="space-y-6">
      {!originalImage ? (
        <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
          <div className="card-body">
            <h3 className="text-xl font-bold mb-4">Upload Image</h3>
            
            <label className="flex flex-col items-center justify-center h-64 border-2 border-dashed border-base-content/20 rounded-lg cursor-pointer hover:border-primary transition-colors">
              <Upload className="w-12 h-12 text-base-content/40 mb-4" />
              <p className="text-base-content/60 mb-2">Click to upload or drag and drop</p>
              <p className="text-sm text-base-content/40">PNG, JPG, WEBP up to 50MB</p>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>
      ) : (
        <>
          <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
            <div className="card-body">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold">Compression Settings</h3>
                <button onClick={clearImage} className="btn btn-ghost btn-sm gap-2">
                  <X className="w-4 h-4" />
                  Clear
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Max File Size</span>
                  </label>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="0.1"
                      max="10"
                      step="0.1"
                      value={options.maxSizeMB}
                      onChange={(e) => setOptions({ ...options, maxSizeMB: parseFloat(e.target.value) })}
                      className="range range-primary flex-1"
                    />
                    <div className="badge badge-lg badge-primary font-bold">{options.maxSizeMB} MB</div>
                  </div>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Max Width/Height</span>
                  </label>
                  <select
                    value={options.maxWidthOrHeight}
                    onChange={(e) => setOptions({ ...options, maxWidthOrHeight: parseInt(e.target.value) })}
                    className="select select-bordered"
                  >
                    <option value="640">640px (Mobile)</option>
                    <option value="1280">1280px (HD)</option>
                    <option value="1920">1920px (Full HD)</option>
                    <option value="3840">3840px (4K)</option>
                    <option value="99999">Original Size</option>
                  </select>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Quality</span>
                  </label>
                  <div className="flex items-center gap-4">
                    <input
                      type="range"
                      min="0.1"
                      max="1"
                      step="0.1"
                      value={options.quality}
                      onChange={(e) => setOptions({ ...options, quality: parseFloat(e.target.value) })}
                      className="range range-primary flex-1"
                    />
                    <div className="badge badge-lg badge-primary font-bold">{Math.round(options.quality * 100)}%</div>
                  </div>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Output Format</span>
                  </label>
                  <select
                    value={options.format}
                    onChange={(e) => setOptions({ ...options, format: e.target.value as 'original' | 'jpeg' | 'png' | 'webp' })}
                    className="select select-bordered"
                  >
                    <option value="original">Keep Original</option>
                    <option value="jpeg">JPEG</option>
                    <option value="png">PNG</option>
                    <option value="webp">WebP</option>
                  </select>
                </div>
              </div>

              <button
                onClick={compressImage}
                className="btn btn-primary btn-block mt-4"
                disabled={isCompressing}
              >
                {isCompressing ? (
                  <>
                    <span className="loading loading-spinner loading-sm"></span>
                    Compressing...
                  </>
                ) : (
                  'Compress Image'
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
              <div className="card-body">
                <h3 className="text-xl font-bold mb-4">Original</h3>
                <img src={originalPreview} alt="Original" className="w-full rounded-lg shadow-lg mb-4" />
                <div className="stats shadow">
                  <div className="stat">
                    <div className="stat-title">File Size</div>
                    <div className="stat-value text-2xl">{formatFileSize(originalImage.size)}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card bg-base-200 dark:bg-base-300 shadow-lg">
              <div className="card-body">
                <h3 className="text-xl font-bold mb-4">Compressed</h3>
                {compressedPreview ? (
                  <>
                    <img src={compressedPreview} alt="Compressed" className="w-full rounded-lg shadow-lg mb-4" />
                    <div className="stats shadow mb-4">
                      <div className="stat">
                        <div className="stat-title">File Size</div>
                        <div className="stat-value text-2xl text-success">
                          {formatFileSize(compressedImage!.size)}
                        </div>
                        <div className="stat-desc text-success">
                          {getSavingsPercentage()}% smaller
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={downloadCompressed}
                      className="btn btn-primary btn-block gap-2"
                    >
                      <Download className="w-5 h-5" />
                      Download Compressed Image
                    </button>
                  </>
                ) : (
                  <div className="text-center py-16">
                    <div className="text-6xl mb-4">📸</div>
                    <p className="text-base-content/60">
                      Configure settings and click Compress
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="card bg-gradient-to-br from-primary to-secondary text-primary-content shadow-lg">
            <div className="card-body">
              <h3 className="text-lg font-bold mb-2">Privacy Notice</h3>
              <p className="text-sm opacity-90">
                All image processing happens in your browser. Your images are never uploaded to any server. 
                They stay completely private and are automatically cleared when you leave this page.
              </p>
            </div>
          </div>
        </>
      )}

      <div className="mt-8">
        <TipJar />
      </div>
    </div>
  )
}

